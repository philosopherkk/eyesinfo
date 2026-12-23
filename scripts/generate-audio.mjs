#!/usr/bin/env node
/**
 * Deterministic topic-audio synthesis for the d1–d10 pilot only.
 *
 * Reads src/data/audio-scripts/{yue,cmn,en,ja}/{topicId}.json, runs the
 * compliance gate first, then writes public/audio/{lang}/{topicId}.m4a and
 * updates src/data/audio-manifest.json.
 *
 * Usage:
 *   node scripts/generate-audio.mjs [--only=d1,d2] [--dry-run] [--force] [--root <dir>]
 *
 * Default selection is the d1–d10 pilot. --all selects every canonical topic.
 * --only accepts any canonical topic id and rejects unknown ids such as d11.
 */
import { execFile, spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { homedir, tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { promisify } from "node:util";
import { runComplianceCheck } from "./check-mchk-compliance.mjs";
import { loadCanonical999 } from "./check-999-parity.mjs";

const execFileAsync = promisify(execFile);

const __dirname = dirname(fileURLToPath(import.meta.url));
const DEFAULT_ROOT = join(__dirname, "..");

export const PILOT_TOPIC_IDS = [
  "d1",
  "d2",
  "d3",
  "d4",
  "d5",
  "d6",
  "d7",
  "d8",
  "d9",
  "d10",
];
export const AUDIO_LANGS = ["yue", "cmn", "en", "ja"];
export const MIN_AUDIO_BYTES = 5 * 1024;
export const DEFAULT_CONCURRENCY = 5;
export const MAX_CONCURRENCY = 12;

export const EDGE_VOICES = {
  yue: "zh-HK-HiuGaaiNeural",
  cmn: "zh-CN-XiaoxiaoNeural",
  en: "en-GB-LibbyNeural",
  ja: "ja-JP-NanamiNeural",
};

export const SAY_VOICES = {
  yue: "Sinji",
  cmn: "Tingting",
  en: "Daniel",
  ja: "Kyoko",
};

const AFCONVERT = "/usr/bin/afconvert";
const AFCONVERT_ARGS = ["-f", "m4af", "-d", "aac", "-b", "24000", "-c", "1"];

/**
 * @param {string} text
 */
export function hashScriptText(text) {
  return createHash("sha256").update(text, "utf8").digest("hex");
}

/**
 * @param {string} [root]
 * @returns {string[]}
 */
export function loadCanonicalTopicIds(root = DEFAULT_ROOT) {
  return [...loadCanonical999(root).keys()];
}

/**
 * @param {string} raw
 * @returns {{ concurrency?: number, error?: string }}
 */
function parseConcurrency(raw) {
  const s = String(raw ?? "").trim();
  if (!/^\d+$/.test(s)) {
    return { error: `invalid --concurrency value: ${raw} (expected integer 1..${MAX_CONCURRENCY})` };
  }
  const n = Number(s);
  if (!Number.isInteger(n) || n < 1 || n > MAX_CONCURRENCY) {
    return { error: `--concurrency out of range: ${n} (expected 1..${MAX_CONCURRENCY})` };
  }
  return { concurrency: n };
}

/**
 * @param {string[]} argv
 */
export function parseGenerateAudioArgs(argv) {
  /** @type {{ only: string[], dryRun: boolean, force: boolean, all: boolean, concurrency: number, root: string | null, error?: string }} */
  const out = {
    only: [...PILOT_TOPIC_IDS],
    dryRun: false,
    force: false,
    all: false,
    concurrency: DEFAULT_CONCURRENCY,
    root: null,
  };
  /** @type {string | null} */
  let onlySpec = null;
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--dry-run") {
      out.dryRun = true;
      continue;
    }
    if (arg === "--force") {
      out.force = true;
      continue;
    }
    if (arg === "--all") {
      out.all = true;
      continue;
    }
    if (arg === "--root") {
      const next = argv[++i];
      if (!next) return { ...out, error: "--root requires a directory" };
      out.root = next;
      continue;
    }
    if (arg.startsWith("--concurrency=")) {
      const parsed = parseConcurrency(arg.slice("--concurrency=".length));
      if (parsed.error) return { ...out, error: parsed.error };
      out.concurrency = parsed.concurrency ?? DEFAULT_CONCURRENCY;
      continue;
    }
    if (arg === "--concurrency") {
      const next = argv[++i];
      if (!next) return { ...out, error: `--concurrency requires an integer 1..${MAX_CONCURRENCY}` };
      const parsed = parseConcurrency(next);
      if (parsed.error) return { ...out, error: parsed.error };
      out.concurrency = parsed.concurrency ?? DEFAULT_CONCURRENCY;
      continue;
    }
    if (arg.startsWith("--only=")) {
      onlySpec = arg.slice("--only=".length);
      continue;
    }
    if (arg === "--only") {
      const next = argv[++i];
      if (!next) return { ...out, error: "--only requires a comma-separated topic list" };
      onlySpec = next;
      continue;
    }
    return { ...out, error: `unexpected argument: ${arg}` };
  }
  const allowed = loadCanonicalTopicIds(out.root || DEFAULT_ROOT);
  if (out.all) {
    out.only = allowed;
    return out;
  }
  if (onlySpec != null) {
    const parsed = parseOnlyList(onlySpec, allowed);
    if (parsed.error) return { ...out, error: parsed.error };
    out.only = parsed.only;
  }
  return out;
}

/**
 * @param {string} raw
 */
export function parseOnlyList(raw, allowedIds = loadCanonicalTopicIds()) {
  const only = raw
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  if (only.length === 0) return { only: [], error: "--only list is empty" };
  const unknown = only.filter((id) => !allowedIds.includes(id));
  if (unknown.length > 0) {
    return {
      only,
      error: `unknown topic id(s): ${unknown.join(", ")}`,
    };
  }
  return { only: [...new Set(only)] };
}

/**
 * @param {string} root
 */
export function manifestPath(root) {
  return join(root, "src/data/audio-manifest.json");
}

/**
 * @param {string} root
 */
export function readManifest(root) {
  const path = manifestPath(root);
  if (!existsSync(path)) return { version: 1, tracks: {} };
  try {
    const parsed = JSON.parse(readFileSync(path, "utf8"));
    if (!parsed || typeof parsed !== "object") return { version: 1, tracks: {} };
    if (!parsed.tracks || typeof parsed.tracks !== "object") parsed.tracks = {};
    if (!parsed.version) parsed.version = 1;
    return parsed;
  } catch {
    return { version: 1, tracks: {} };
  }
}

/**
 * @param {string} root
 * @param {object} manifest
 */
export function writeManifest(root, manifest) {
  const path = manifestPath(root);
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, `${JSON.stringify(manifest, null, 2)}\n`, "utf8");
}

/**
 * @param {string} root
 * @param {string} lang
 * @param {string} topicId
 */
export function scriptPath(root, lang, topicId) {
  return join(root, "src/data/audio-scripts", lang, `${topicId}.json`);
}

/**
 * @param {string} root
 * @param {string} lang
 * @param {string} topicId
 */
export function outputPath(root, lang, topicId) {
  return join(root, "public/audio", lang, `${topicId}.m4a`);
}

/**
 * @param {string} abs
 */
export function readScriptRecord(abs) {
  const raw = readFileSync(abs, "utf8");
  const parsed = JSON.parse(raw);
  const text = typeof parsed?.text === "string" ? parsed.text : "";
  if (!text.trim()) {
    throw new Error(`audio script missing text: ${abs}`);
  }
  return { raw, text, record: parsed, hash: hashScriptText(raw) };
}

/**
 * Skip synthesis when the script hash is unchanged and the existing m4a is > 5 KB.
 * @param {{ hash: string, force?: boolean, manifestEntry?: { hash?: string }, outputFile: string }} opts
 */
export function shouldSkipUnchanged(opts) {
  if (opts.force) return false;
  if (!opts.manifestEntry || opts.manifestEntry.hash !== opts.hash) return false;
  try {
    return statSync(opts.outputFile).size > MIN_AUDIO_BYTES;
  } catch {
    return false;
  }
}

/**
 * @param {string} file
 */
export function assertOutputSize(file) {
  const bytes = statSync(file).size;
  if (bytes <= MIN_AUDIO_BYTES) {
    throw new Error(`audio output too small (${bytes} B ≤ ${MIN_AUDIO_BYTES} B): ${file}`);
  }
  return bytes;
}

/** @type {{ cmd: string, prefixArgs: string[] } | null} */
let cachedEdgeTts = null;

/**
 * Prefer a direct pre-installed edge-tts binary (~/.local/bin/edge-tts or PATH)
 * to avoid uvx startup overhead on every track.
 * @returns {{ cmd: string, prefixArgs: string[] }}
 */
export function resolveEdgeTtsBinary() {
  if (cachedEdgeTts) return cachedEdgeTts;
  const localBin = join(homedir(), ".local/bin/edge-tts");
  if (existsSync(localBin)) {
    cachedEdgeTts = { cmd: localBin, prefixArgs: [] };
    return cachedEdgeTts;
  }
  const which = spawnSync("which", ["edge-tts"], { encoding: "utf8" });
  const found = (which.stdout || "").trim();
  if (which.status === 0 && found) {
    cachedEdgeTts = { cmd: found, prefixArgs: [] };
    return cachedEdgeTts;
  }
  cachedEdgeTts = { cmd: "uvx", prefixArgs: ["--quiet", "edge-tts"] };
  return cachedEdgeTts;
}

/**
 * @param {string} file
 */
export function probeDurationSec(file) {
  const result = spawnSync("afinfo", [file], { encoding: "utf8" });
  if (result.status !== 0) return null;
  const m = String(result.stdout || "").match(/estimated duration:\s*([0-9.]+)/i);
  return m ? Number(m[1]) : null;
}

/**
 * @param {string} file
 */
export async function probeDurationSecAsync(file) {
  try {
    const { stdout } = await execFileAsync("afinfo", [file], { encoding: "utf8" });
    const m = String(stdout || "").match(/estimated duration:\s*([0-9.]+)/i);
    return m ? Number(m[1]) : null;
  } catch {
    return null;
  }
}

function run(cmd, args, opts = {}) {
  const result = spawnSync(cmd, args, { encoding: "utf8", ...opts });
  if (result.status !== 0) {
    const err = (result.stderr || result.stdout || "").trim() || `${cmd} exited ${result.status}`;
    throw new Error(err);
  }
  return result;
}

async function runAsync(cmd, args, opts = {}) {
  try {
    return await execFileAsync(cmd, args, {
      encoding: "utf8",
      maxBuffer: 10 * 1024 * 1024,
      ...opts,
    });
  } catch (err) {
    const stderr = err && typeof err === "object" && "stderr" in err ? String(err.stderr || "") : "";
    const stdout = err && typeof err === "object" && "stdout" in err ? String(err.stdout || "") : "";
    const detail = (stderr || stdout || "").trim() || (err instanceof Error ? err.message : String(err));
    throw new Error(detail);
  }
}

/**
 * @param {{ text: string, lang: string, workDir: string }} opts
 * @returns {{ mediaPath: string, engine: "edge-tts" | "say" }}
 */
export function synthesizeToMedia(opts) {
  const { text, lang, workDir } = opts;
  const edgeVoice = EDGE_VOICES[lang];
  const sayVoice = SAY_VOICES[lang];
  if (!edgeVoice || !sayVoice) throw new Error(`unsupported language: ${lang}`);

  const textFile = join(workDir, "script.txt");
  writeFileSync(textFile, text, "utf8");
  const mp3Path = join(workDir, "speech.mp3");
  const bin = resolveEdgeTtsBinary();

  try {
    run(bin.cmd, [
      ...bin.prefixArgs,
      "--voice",
      edgeVoice,
      "--file",
      textFile,
      "--write-media",
      mp3Path,
    ]);
    if (existsSync(mp3Path) && statSync(mp3Path).size > 0) {
      return { mediaPath: mp3Path, engine: "edge-tts" };
    }
  } catch {
    // Offline or edge-tts unavailable — fall through to macOS say.
  }

  const aiffPath = join(workDir, "speech.aiff");
  run("say", ["-v", sayVoice, "-o", aiffPath, "-f", textFile]);
  return { mediaPath: aiffPath, engine: "say" };
}

/**
 * @param {{ text: string, lang: string, workDir: string }} opts
 * @returns {Promise<{ mediaPath: string, engine: "edge-tts" | "say" }>}
 */
export async function synthesizeToMediaAsync(opts) {
  const { text, lang, workDir } = opts;
  const edgeVoice = EDGE_VOICES[lang];
  const sayVoice = SAY_VOICES[lang];
  if (!edgeVoice || !sayVoice) throw new Error(`unsupported language: ${lang}`);

  const textFile = join(workDir, "script.txt");
  writeFileSync(textFile, text, "utf8");
  const mp3Path = join(workDir, "speech.mp3");
  const bin = resolveEdgeTtsBinary();

  try {
    await runAsync(bin.cmd, [
      ...bin.prefixArgs,
      "--voice",
      edgeVoice,
      "--file",
      textFile,
      "--write-media",
      mp3Path,
    ]);
    if (existsSync(mp3Path) && statSync(mp3Path).size > 0) {
      return { mediaPath: mp3Path, engine: "edge-tts" };
    }
  } catch {
    // Offline or edge-tts unavailable — fall through to macOS say.
  }

  const aiffPath = join(workDir, "speech.aiff");
  await runAsync("say", ["-v", sayVoice, "-o", aiffPath, "-f", textFile]);
  return { mediaPath: aiffPath, engine: "say" };
}

/**
 * @param {string} mediaPath
 * @param {string} destM4a
 */
export function convertToM4a(mediaPath, destM4a) {
  mkdirSync(dirname(destM4a), { recursive: true });
  run(AFCONVERT, [...AFCONVERT_ARGS, mediaPath, destM4a]);
}

/**
 * @param {string} mediaPath
 * @param {string} destM4a
 */
export async function convertToM4aAsync(mediaPath, destM4a) {
  mkdirSync(dirname(destM4a), { recursive: true });
  await runAsync(AFCONVERT, [...AFCONVERT_ARGS, mediaPath, destM4a]);
}

/**
 * @param {string} root
 * @param {{ only: string[], dryRun?: boolean, force?: boolean }} opts
 */
export function generateAudio(root, opts) {
  const compliance = runComplianceCheck(root);
  if (compliance.violations.length > 0) {
    const first = compliance.violations[0];
    throw new Error(
      `compliance check failed (${compliance.violations.length}): ${first.file}:${first.line} ${first.phrase}`,
    );
  }

  const manifest = readManifest(root);
  /** @type {{ topicId: string, lang: string, status: string, hash?: string, bytes?: number }[]} */
  const results = [];

  for (const topicId of opts.only) {
    if (!manifest.tracks[topicId]) manifest.tracks[topicId] = {};
    for (const lang of AUDIO_LANGS) {
      const src = scriptPath(root, lang, topicId);
      if (!existsSync(src)) {
        throw new Error(`missing audio script: ${src}`);
      }
      const script = readScriptRecord(src);
      const dest = outputPath(root, lang, topicId);
      const prev = manifest.tracks[topicId][lang];
      if (
        shouldSkipUnchanged({
          hash: script.hash,
          force: opts.force,
          manifestEntry: prev,
          outputFile: dest,
        })
      ) {
        results.push({ topicId, lang, status: "skipped", hash: script.hash, bytes: prev?.bytes });
        continue;
      }
      if (opts.dryRun) {
        results.push({ topicId, lang, status: "would-synthesize", hash: script.hash });
        continue;
      }

      const workDir = mkdtempSync(join(tmpdir(), "eyesinfo-audio-"));
      try {
        const { mediaPath, engine } = synthesizeToMedia({
          text: script.text,
          lang,
          workDir,
        });
        convertToM4a(mediaPath, dest);
        const bytes = assertOutputSize(dest);
        const durationSec = probeDurationSec(dest);
        manifest.tracks[topicId][lang] = {
          src: `/audio/${lang}/${topicId}.m4a`,
          hash: script.hash,
          bytes,
          durationSec,
          engine,
        };
        results.push({ topicId, lang, status: "wrote", hash: script.hash, bytes });
      } finally {
        rmSync(workDir, { recursive: true, force: true });
      }
    }
  }

  if (!opts.dryRun) {
    manifest.generatedAt = new Date().toISOString();
    writeManifest(root, manifest);
  }

  return { results, manifest };
}

/**
 * Parallel async audio synthesis with bounded concurrency and deterministic result/manifest order.
 * @param {string} root
 * @param {{ only: string[], dryRun?: boolean, force?: boolean, concurrency?: number }} opts
 */
export async function generateAudioAsync(root, opts) {
  const compliance = runComplianceCheck(root);
  if (compliance.violations.length > 0) {
    const first = compliance.violations[0];
    throw new Error(
      `compliance check failed (${compliance.violations.length}): ${first.file}:${first.line} ${first.phrase}`,
    );
  }

  const manifest = readManifest(root);
  /** @type {{ index: number, topicId: string, lang: string, script: { text: string, hash: string }, dest: string }[]} */
  const toSynthesize = [];
  /** @type {{ topicId: string, lang: string, status: string, hash?: string, bytes?: number }[]} */
  const results = [];

  let index = 0;
  for (const topicId of opts.only) {
    if (!manifest.tracks[topicId]) manifest.tracks[topicId] = {};
    for (const lang of AUDIO_LANGS) {
      const src = scriptPath(root, lang, topicId);
      if (!existsSync(src)) {
        throw new Error(`missing audio script: ${src}`);
      }
      const script = readScriptRecord(src);
      const dest = outputPath(root, lang, topicId);
      const prev = manifest.tracks[topicId][lang];
      if (
        shouldSkipUnchanged({
          hash: script.hash,
          force: opts.force,
          manifestEntry: prev,
          outputFile: dest,
        })
      ) {
        results.push({ topicId, lang, status: "skipped", hash: script.hash, bytes: prev?.bytes });
        index++;
        continue;
      }
      if (opts.dryRun) {
        results.push({ topicId, lang, status: "would-synthesize", hash: script.hash });
        index++;
        continue;
      }
      results.push({ topicId, lang, status: "pending", hash: script.hash });
      toSynthesize.push({ index, topicId, lang, script, dest });
      index++;
    }
  }

  if (toSynthesize.length > 0) {
    const requested = Number(opts.concurrency ?? DEFAULT_CONCURRENCY);
    const workers = Math.max(
      1,
      Math.min(MAX_CONCURRENCY, Number.isFinite(requested) ? Math.floor(requested) : DEFAULT_CONCURRENCY, toSynthesize.length),
    );
    let cursor = 0;
    /** @type {unknown} */
    let firstError = null;
    let hasError = false;

    const runWorker = async () => {
      while (!hasError) {
        const myIdx = cursor++;
        if (myIdx >= toSynthesize.length) break;
        const job = toSynthesize[myIdx];
        const workDir = mkdtempSync(join(tmpdir(), "eyesinfo-audio-"));
        try {
          const { mediaPath, engine } = await synthesizeToMediaAsync({
            text: job.script.text,
            lang: job.lang,
            workDir,
          });
          await convertToM4aAsync(mediaPath, job.dest);
          const bytes = assertOutputSize(job.dest);
          const durationSec = await probeDurationSecAsync(job.dest);
          manifest.tracks[job.topicId][job.lang] = {
            src: `/audio/${job.lang}/${job.topicId}.m4a`,
            hash: job.script.hash,
            bytes,
            durationSec,
            engine,
          };
          results[job.index] = {
            topicId: job.topicId,
            lang: job.lang,
            status: "wrote",
            hash: job.script.hash,
            bytes,
          };
        } catch (err) {
          if (!hasError) {
            hasError = true;
            firstError = err;
          }
        } finally {
          rmSync(workDir, { recursive: true, force: true });
        }
      }
    };

    await Promise.all(Array.from({ length: workers }, () => runWorker()));
    if (hasError) throw firstError;
  }

  if (!opts.dryRun) {
    manifest.generatedAt = new Date().toISOString();
    writeManifest(root, manifest);
  }

  return { results, manifest };
}

async function main(argv = process.argv.slice(2)) {
  const parsed = parseGenerateAudioArgs(argv);
  if (parsed.error) {
    console.error(`[generate-audio] ${parsed.error}`);
    process.exitCode = 1;
    return;
  }
  const root = parsed.root || DEFAULT_ROOT;
  try {
    const { results } = await generateAudioAsync(root, parsed);
    for (const row of results) {
      console.log(
        `[generate-audio] ${row.status} ${row.lang}/${row.topicId}` +
          (row.bytes ? ` ${row.bytes} B` : ""),
      );
    }
    const wrote = results.filter((r) => r.status === "wrote").length;
    const skipped = results.filter((r) => r.status === "skipped").length;
    console.log(
      `[generate-audio] done — ${wrote} wrote, ${skipped} skipped, ${results.length} track(s) (concurrency=${parsed.concurrency})` +
        (parsed.dryRun ? " (dry-run)" : ""),
    );
  } catch (err) {
    console.error(`[generate-audio] ${err instanceof Error ? err.message : err}`);
    process.exitCode = 1;
  }
}

const isMain = process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url;
if (isMain) await main();

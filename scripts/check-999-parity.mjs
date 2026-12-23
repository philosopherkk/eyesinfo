#!/usr/bin/env node
/**
 * Canonical 999 parity for teaching pages.
 *
 * Locale body packs are compared with literal 999 digits in the canonical
 * zh-Hant topic object only. isAcuteEmergency pages such as d8, t-early and
 * t-rd already show 999 through EmergencyShell, so a body pack that omits
 * those digits is not drift.
 *
 * Spoken audio has no visual banner, so an audio script must carry 999 when
 * the canonical body contains the digits or sets isAcuteEmergency: true.
 * d8 is the exception KK approved: spoken scripts may omit 999 and keep the
 * A&E instruction. d4 and d9 still require spoken 999.
 * Homepage /urgent copy is not a topic.
 *
 * Audio scripts fail closed in check-mchk-compliance when they inject 999 on
 * a non-999 topic or drop 999 on a spoken-999 topic.
 *
 * This script also reports the same drift in locale packs. It is not part of
 * `npm run check:compliance`, so known i18n drift stays visible here without
 * failing the site build while that cleanup is still queued.
 *
 *   node scripts/check-999-parity.mjs [--root <dir>]
 */
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
export const DEFAULT_ROOT = join(__dirname, "..");

export const CANONICAL_REL_PATHS = [
  "src/data/topics.ts",
  "src/data/extra-topics.ts",
  "src/data/procedure-day-topics.ts",
];

export const I18N_REL_PATHS = [
  "src/i18n/topics-en.ts",
  "src/i18n/topics-ja.ts",
  "src/i18n/topics-zh-hans.ts",
  "src/i18n/procedure-day-en.ts",
  "src/i18n/procedure-day-ja.ts",
];

/** 999 as an emergency token, not a longer number. */
export const NINE_RE = /(?<!\d)999(?!\d)/;

const ACUTE_RE = /isAcuteEmergency\s*:\s*true/;

/**
 * Whitespace and comments only. Quoted keys must stay visible to the pack parser.
 * @param {string} source
 * @param {number} index
 */
function skipSpaceAndComments(source, index) {
  let i = index;
  while (i < source.length) {
    if (source[i] === " " || source[i] === "\n" || source[i] === "\r" || source[i] === "\t") {
      i += 1;
      continue;
    }
    const two = source.slice(i, i + 2);
    if (two === "//") {
      const nl = source.indexOf("\n", i + 2);
      i = nl === -1 ? source.length : nl + 1;
      continue;
    }
    if (two === "/*") {
      const end = source.indexOf("*/", i + 2);
      i = end === -1 ? source.length : end + 2;
      continue;
    }
    break;
  }
  return i;
}

/**
 * @param {string} source
 * @param {number} index
 */
function skipTrivia(source, index) {
  let i = index;
  while (i < source.length) {
    const two = source.slice(i, i + 2);
    if (two === "//") {
      const nl = source.indexOf("\n", i + 2);
      i = nl === -1 ? source.length : nl + 1;
      continue;
    }
    if (two === "/*") {
      const end = source.indexOf("*/", i + 2);
      i = end === -1 ? source.length : end + 2;
      continue;
    }
    const q = source[i];
    if (q === '"' || q === "'" || q === "`") {
      i += 1;
      while (i < source.length) {
        if (source[i] === "\\") {
          i += 2;
          continue;
        }
        if (source[i] === q) {
          i += 1;
          break;
        }
        i += 1;
      }
      continue;
    }
    break;
  }
  return i;
}

/**
 * Slice the `{...}` object whose opening brace is at `open`.
 * @param {string} source
 * @param {number} open
 */
export function sliceObject(source, open) {
  if (source[open] !== "{") return null;
  let depth = 0;
  let i = open;
  while (i < source.length) {
    i = skipTrivia(source, i);
    if (i >= source.length) break;
    const ch = source[i];
    if (ch === "{") depth += 1;
    else if (ch === "}") {
      depth -= 1;
      if (depth === 0) return source.slice(open, i + 1);
    }
    i += 1;
  }
  return null;
}

/**
 * Walk back to the `{` that opens the object containing `index`.
 * @param {string} source
 * @param {number} index
 */
function openingBraceBefore(source, index) {
  let depth = 0;
  for (let i = index; i >= 0; i -= 1) {
    const ch = source[i];
    if (ch === "}") depth += 1;
    else if (ch === "{") {
      if (depth === 0) return i;
      depth -= 1;
    }
  }
  return -1;
}

/**
 * Literal 999 digits in the canonical zh-Hant body. Used for locale packs.
 * @param {string} body
 */
export function topicBodyHas999(body) {
  return NINE_RE.test(body);
}

/**
 * Spoken tracks have no EmergencyShell banner, so acute pages still need 999.
 * d8 may omit spoken 999; the visible page still shows EmergencyShell.
 * @param {string} body
 * @param {string} [topicId]
 */
export function topicAudioRequires999(body, topicId) {
  if (topicId === "d8") return NINE_RE.test(body);
  return NINE_RE.test(body) || ACUTE_RE.test(body);
}

/**
 * @param {string} body
 * @param {string} [topicId]
 * @deprecated Use topicAudioRequires999. Kept for older callers.
 */
export function topicRequires999(body, topicId) {
  return topicAudioRequires999(body, topicId);
}

/**
 * Topic objects keyed by `id: "..."`, limited to objects that ship `blocks`.
 * @param {string} source
 * @returns {Map<string, { bodyHas999: boolean, audioRequires999: boolean, requires999: boolean, body: string }>}
 */
export function parseCanonicalTopics(source) {
  /** @type {Map<string, { bodyHas999: boolean, audioRequires999: boolean, requires999: boolean, body: string }>} */
  const topics = new Map();
  const idRe = /\bid\s*:\s*"([^"]+)"/g;
  let match;
  while ((match = idRe.exec(source)) !== null) {
    const open = openingBraceBefore(source, match.index);
    if (open < 0) continue;
    const body = sliceObject(source, open);
    if (!body || !/\bblocks\s*:/.test(body)) continue;
    const id = match[1];
    if (!id || topics.has(id)) continue;
    const bodyHas999 = topicBodyHas999(body);
    const audioRequires999 = topicAudioRequires999(body, id);
    topics.set(id, {
      bodyHas999,
      audioRequires999,
      requires999: audioRequires999,
      body,
    });
  }
  return topics;
}

/**
 * Top-level keys of the first `export const NAME = { ... }` record.
 * @param {string} source
 * @returns {Map<string, { has999: boolean, body: string }>}
 */
export function parseLocalePack(source) {
  /** @type {Map<string, { has999: boolean, body: string }>} */
  const topics = new Map();
  const exportAt = source.search(/export\s+const\s+[A-Za-z0-9_]+\s*(?::[^=]+)?=\s*\{/);
  if (exportAt < 0) return topics;
  const open = source.indexOf("{", exportAt);
  if (open < 0) return topics;

  let i = open + 1;
  let depth = 1;
  while (i < source.length && depth > 0) {
    i = skipSpaceAndComments(source, i);
    if (i >= source.length) break;
    if (depth === 1) {
      const keyMatch = source.slice(i).match(/^(?:"([^"]+)"|'([^']+)'|([A-Za-z0-9_-]+))\s*:\s*\{/);
      if (keyMatch) {
        const id = keyMatch[1] || keyMatch[2] || keyMatch[3];
        const brace = i + keyMatch[0].length - 1;
        const body = sliceObject(source, brace);
        if (id && body) {
          topics.set(id, { has999: NINE_RE.test(body), body });
          i = brace + body.length;
          continue;
        }
      }
      const quote = source[i];
      if (quote === '"' || quote === "'" || quote === "`") {
        i = skipTrivia(source, i);
        continue;
      }
    }
    const ch = source[i];
    if (ch === "{") depth += 1;
    else if (ch === "}") depth -= 1;
    i += 1;
  }
  return topics;
}

/**
 * @param {string} root
 */
export function loadCanonical999(root = DEFAULT_ROOT) {
  /** @type {Map<string, { bodyHas999: boolean, audioRequires999: boolean, requires999: boolean, file: string }>} */
  const topics = new Map();
  for (const rel of CANONICAL_REL_PATHS) {
    const abs = join(root, rel);
    if (!existsSync(abs)) continue;
    for (const [id, rec] of parseCanonicalTopics(readFileSync(abs, "utf8"))) {
      topics.set(id, {
        bodyHas999: rec.bodyHas999,
        audioRequires999: rec.audioRequires999,
        requires999: rec.audioRequires999,
        file: rel,
      });
    }
  }
  return topics;
}

/**
 * @param {string} relPath
 */
export function topicIdFromAudioPath(relPath) {
  const norm = relPath.replace(/\\/g, "/");
  const m = norm.match(/audio-scripts\/(?:yue|cmn|en|ja)\/([^/]+)\.json$/);
  return m ? m[1] : null;
}

/**
 * @param {string} filePath
 * @param {string} text
 * @param {Map<string, { requires999?: boolean, audioRequires999?: boolean }>} canonical
 */
export function findAudio999Violations(filePath, text, canonical) {
  /** @type {{ file: string, line: number, phrase: string, snippet: string }[]} */
  const hits = [];
  if (!canonical || canonical.size === 0) return hits;
  const topicId = topicIdFromAudioPath(filePath);
  if (!topicId) return hits;
  const topic = canonical.get(topicId);
  const has999 = NINE_RE.test(text);
  const needs999 = topic ? Boolean(topic.audioRequires999 ?? topic.requires999) : false;
  if (!topic) {
    hits.push({
      file: filePath,
      line: 1,
      phrase: "999 parity unknown topic",
      snippet: `audio script topic "${topicId}" is not in the canonical zh-Hant topic set`,
    });
    return hits;
  }
  if (needs999 && !has999) {
    hits.push({
      file: filePath,
      line: 1,
      phrase: "999 parity dropped",
      snippet: `audio script "${topicId}" omits 999 required for a spoken acute or visible-999 page`,
    });
  }
  if (!needs999 && has999) {
    hits.push({
      file: filePath,
      line: 1,
      phrase: "999 parity injected",
      snippet: `audio script "${topicId}" adds 999; the visible zh-Hant page does not state 999`,
    });
  }
  return hits;
}

/**
 * @param {string} root
 * @param {Map<string, { requires999: boolean, file: string }>} [canonical]
 */
export function auditI18n999(root = DEFAULT_ROOT, canonical = loadCanonical999(root)) {
  /** @type {{ file: string, topicId: string, kind: "injected" | "dropped", canonicalRequires999: boolean }[]} */
  const drifts = [];
  /** @type {string[]} */
  const absent = [];
  for (const rel of I18N_REL_PATHS) {
    const abs = join(root, rel);
    if (!existsSync(abs)) {
      absent.push(rel);
      continue;
    }
    const pack = parseLocalePack(readFileSync(abs, "utf8"));
    for (const [topicId, rec] of pack) {
      const canon = canonical.get(topicId);
      if (!canon) continue;
      const bodyHas999 = Boolean(canon.bodyHas999 ?? canon.requires999);
      if (bodyHas999 && !rec.has999) {
        drifts.push({
          file: rel,
          topicId,
          kind: "dropped",
          canonicalRequires999: true,
        });
      } else if (!bodyHas999 && rec.has999) {
        drifts.push({
          file: rel,
          topicId,
          kind: "injected",
          canonicalRequires999: false,
        });
      }
    }
  }
  drifts.sort((a, b) => a.file.localeCompare(b.file) || a.topicId.localeCompare(b.topicId));
  return { drifts, absent };
}

/**
 * @param {string} root
 * @param {Map<string, { requires999: boolean }>} canonical
 */
export function listAudio999Violations(root, canonical) {
  /** @type {{ file: string, line: number, phrase: string, snippet: string }[]} */
  const hits = [];
  const base = join(root, "src/data/audio-scripts");
  if (!existsSync(base)) return hits;
  let langs;
  try {
    langs = readdirSync(base, { withFileTypes: true });
  } catch {
    return hits;
  }
  for (const lang of langs) {
    if (!lang.isDirectory()) continue;
    const dir = join(base, lang.name);
    for (const name of readdirSync(dir)) {
      if (!name.endsWith(".json")) continue;
      const abs = join(dir, name);
      const rel = relative(root, abs);
      hits.push(...findAudio999Violations(rel, readFileSync(abs, "utf8"), canonical));
    }
  }
  return hits;
}

/**
 * @param {string} root
 */
export function run999Parity(root = DEFAULT_ROOT) {
  const canonical = loadCanonical999(root);
  const i18n = auditI18n999(root, canonical);
  const audio = listAudio999Violations(root, canonical);
  const visible = [...canonical.entries()]
    .filter(([, rec]) => rec.bodyHas999 ?? rec.requires999)
    .map(([id]) => id)
    .sort();
  return { canonical, visible, ...i18n, audio };
}

function main(argv = process.argv.slice(2)) {
  let root = DEFAULT_ROOT;
  for (let i = 0; i < argv.length; i += 1) {
    if (argv[i] === "--root" && argv[i + 1]) root = argv[++i];
  }
  const report = run999Parity(root);
  console.log(
    `[check-999-parity] body packs with literal 999: ${report.visible.length} (isAcuteEmergency alone is audio-only)`,
  );
  for (const rel of report.absent) {
    console.log(`NOTE  ${rel}: not in this worktree`);
  }
  for (const row of report.drifts) {
    const verb = row.kind === "injected" ? "injects 999" : "drops 999";
    console.error(`DRIFT ${row.file} ${row.topicId}: ${verb}`);
  }
  for (const hit of report.audio) {
    console.error(`FAIL  ${hit.file}: ${hit.phrase} — ${hit.snippet}`);
  }
  const problems = report.drifts.length + report.audio.length;
  if (problems > 0) {
    console.error(`[check-999-parity] ${problems} drift(s).`);
    process.exitCode = 1;
    return;
  }
  console.log("[check-999-parity] OK — no 999 drift in present locale packs or audio scripts");
}

const isMain = process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url;
if (isMain) main();

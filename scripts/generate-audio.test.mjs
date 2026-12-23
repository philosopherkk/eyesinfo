#!/usr/bin/env node
import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, it } from "node:test";
import {
  DEFAULT_CONCURRENCY,
  generateAudio,
  generateAudioAsync,
  hashScriptText,
  loadCanonicalTopicIds,
  parseGenerateAudioArgs,
  parseOnlyList,
  shouldSkipUnchanged,
  MIN_AUDIO_BYTES,
} from "./generate-audio.mjs";

describe("generate-audio CLI", () => {
  it("defaults --only to the d1–d10 pilot", () => {
    const parsed = parseGenerateAudioArgs([]);
    assert.equal(parsed.error, undefined);
    assert.deepEqual(parsed.only, [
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
    ]);
    assert.equal(parsed.dryRun, false);
  });

  it("parses --only=d1,d2 and --dry-run", () => {
    const parsed = parseGenerateAudioArgs(["--only=d1,d2", "--dry-run"]);
    assert.equal(parsed.error, undefined);
    assert.deepEqual(parsed.only, ["d1", "d2"]);
    assert.equal(parsed.dryRun, true);
  });

  it("parses --only d1,d2 as a separate argument", () => {
    const parsed = parseGenerateAudioArgs(["--only", "d1,d2"]);
    assert.deepEqual(parsed.only, ["d1", "d2"]);
  });

  it("allows canonical topic ids and still rejects unknown ids", () => {
    const parsed = parseOnlyList("d1,t-cataract");
    assert.equal(parsed.error, undefined);
    assert.deepEqual(parsed.only, ["d1", "t-cataract"]);
    const cli = parseGenerateAudioArgs(["--only=d11"]);
    assert.match(cli.error ?? "", /d11/);
  });

  it("parses --all as every canonical topic id", () => {
    const ids = loadCanonicalTopicIds();
    assert.equal(ids.length, 71);
    const parsed = parseGenerateAudioArgs(["--all"]);
    assert.equal(parsed.error, undefined);
    assert.equal(parsed.all, true);
    assert.deepEqual(parsed.only, ids);
  });

  it("parses --root before validating --only", () => {
    const root = process.cwd();
    const before = parseGenerateAudioArgs(["--only=t-cataract", "--root", root]);
    const after = parseGenerateAudioArgs(["--root", root, "--only=t-cataract"]);
    assert.equal(before.error, undefined);
    assert.equal(after.error, undefined);
    assert.deepEqual(before.only, ["t-cataract"]);
    assert.deepEqual(after.only, ["t-cataract"]);
  });

  it("rejects unknown flags", () => {
    const parsed = parseGenerateAudioArgs(["--everything"]);
    assert.match(parsed.error ?? "", /unexpected argument/);
  });

  it("supports --concurrency and rejects invalid values", () => {
    assert.equal(parseGenerateAudioArgs([]).concurrency, DEFAULT_CONCURRENCY);
    assert.equal(DEFAULT_CONCURRENCY, 5);
    assert.equal(parseGenerateAudioArgs(["--concurrency=4"]).concurrency, 4);
    assert.equal(parseGenerateAudioArgs(["--concurrency", "6"]).concurrency, 6);
    assert.match(parseGenerateAudioArgs(["--concurrency=0"]).error ?? "", /concurrency/i);
    assert.match(parseGenerateAudioArgs(["--concurrency=99"]).error ?? "", /concurrency/i);
    assert.match(parseGenerateAudioArgs(["--concurrency=abc"]).error ?? "", /concurrency/i);
  });
});

describe("generate-audio hash skip", () => {
  it("hashes script bytes stably", () => {
    assert.equal(hashScriptText("abc"), hashScriptText("abc"));
    assert.notEqual(hashScriptText("abc"), hashScriptText("abd"));
  });

  it("skips when hash matches and output is larger than 5 KB", () => {
    const root = mkdtempSync(join(tmpdir(), "eyesinfo-audio-skip-"));
    try {
      const out = join(root, "d1.m4a");
      writeFileSync(out, Buffer.alloc(MIN_AUDIO_BYTES + 1, 1));
      const hash = hashScriptText("script-v1");
      assert.equal(
        shouldSkipUnchanged({
          hash,
          manifestEntry: { hash },
          outputFile: out,
        }),
        true,
      );
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });

  it("does not skip when the hash changed, the file is tiny, or --force is set", () => {
    const root = mkdtempSync(join(tmpdir(), "eyesinfo-audio-noskip-"));
    try {
      const out = join(root, "d1.m4a");
      writeFileSync(out, Buffer.alloc(MIN_AUDIO_BYTES + 8, 1));
      const hash = hashScriptText("script-v1");
      assert.equal(
        shouldSkipUnchanged({
          hash: hashScriptText("script-v2"),
          manifestEntry: { hash },
          outputFile: out,
        }),
        false,
      );
      writeFileSync(out, Buffer.alloc(100, 1));
      assert.equal(
        shouldSkipUnchanged({
          hash,
          manifestEntry: { hash },
          outputFile: out,
        }),
        false,
      );
      writeFileSync(out, Buffer.alloc(MIN_AUDIO_BYTES + 8, 1));
      assert.equal(
        shouldSkipUnchanged({
          hash,
          force: true,
          manifestEntry: { hash },
          outputFile: out,
        }),
        false,
      );
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });

  it("dry-run skips unchanged hashes and reports would-synthesize otherwise", async () => {
    const root = mkdtempSync(join(tmpdir(), "eyesinfo-audio-dry-"));
    try {
      mkdirSync(join(root, "src/data/audio-scripts/yue"), { recursive: true });
      mkdirSync(join(root, "src/data/audio-scripts/cmn"), { recursive: true });
      mkdirSync(join(root, "src/data/audio-scripts/en"), { recursive: true });
      mkdirSync(join(root, "src/data/audio-scripts/ja"), { recursive: true });
      mkdirSync(join(root, "public/audio/yue"), { recursive: true });

      const notices = {
        yue: "不能代替註冊醫生。以繁體中文為準。",
        cmn: "不能代替注册医生。以繁体中文为准。",
        en: "This cannot replace a registered doctor. Traditional Chinese text on this site prevails.",
        ja: "登録医の代わりにはなりません。繁体字中国語を基準とします。",
      };
      for (const lang of ["yue", "cmn", "en", "ja"]) {
        writeFileSync(
          join(root, "src/data/audio-scripts", lang, "d1.json"),
          `${JSON.stringify({ topicId: "d1", lang, text: notices[lang] }, null, 2)}\n`,
        );
      }

      const yueRaw = `${JSON.stringify({ topicId: "d1", lang: "yue", text: notices.yue }, null, 2)}\n`;
      const yueHash = hashScriptText(yueRaw);
      writeFileSync(join(root, "public/audio/yue/d1.m4a"), Buffer.alloc(MIN_AUDIO_BYTES + 32, 2));
      writeFileSync(
        join(root, "src/data/audio-manifest.json"),
        `${JSON.stringify(
          {
            version: 1,
            tracks: { d1: { yue: { hash: yueHash, bytes: MIN_AUDIO_BYTES + 32 } } },
          },
          null,
          2,
        )}\n`,
      );

      const { results } = generateAudio(root, { only: ["d1"], dryRun: true });
      const yue = results.find((r) => r.lang === "yue");
      const en = results.find((r) => r.lang === "en");
      assert.equal(yue?.status, "skipped");
      assert.equal(en?.status, "would-synthesize");

      const asyncRes = await generateAudioAsync(root, {
        only: ["d1"],
        dryRun: true,
        concurrency: 3,
      });
      assert.deepEqual(
        asyncRes.results.map((r) => r.lang),
        ["yue", "cmn", "en", "ja"],
      );
      assert.deepEqual(
        asyncRes.results.map((r) => r.status),
        ["skipped", "would-synthesize", "would-synthesize", "would-synthesize"],
      );
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });
});

#!/usr/bin/env node
import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, it } from "node:test";
import {
  auditI18n999,
  findAudio999Violations,
  loadCanonical999,
  parseCanonicalTopics,
  parseLocalePack,
  run999Parity,
} from "./check-999-parity.mjs";

const CANON = `
export const TOPICS = [
  {
    id: "d1",
    title: "屈光",
    blocks: [{ type: "p", text: "簾幕或突然視力下降：立即急症室。" }],
  },
  {
    id: "d4",
    isAcuteEmergency: true,
    blocks: [{ type: "p", text: "無法前往：致電 999。" }],
  },
  {
    id: "d8",
    isAcuteEmergency: true,
    blocks: [{ type: "p", text: "視野簾幕或突然失明：立即急症室。" }],
  },
  {
    id: "d9",
    title: "眼瞼",
    blocks: [{ type: "p", text: "嚴重或無法前往：999／急症室。" }],
  },
  {
    id: "d10",
    title: "翼狀胬肉",
    blocks: [{ type: "p", text: "突然視力下降：立即急症室。" }],
  },
  {
    id: "t-year",
    title: "年份",
    blocks: [{ type: "p", text: "研究年份 1999 不是緊急電話。" }],
  },
];
`;

describe("check-999-parity", () => {
  it("splits literal body 999 from spoken acute 999", () => {
    const topics = parseCanonicalTopics(CANON);
    assert.equal(topics.get("d1")?.bodyHas999, false);
    assert.equal(topics.get("d1")?.audioRequires999, false);
    assert.equal(topics.get("d4")?.bodyHas999, true);
    assert.equal(topics.get("d4")?.audioRequires999, true);
    assert.equal(topics.get("d8")?.bodyHas999, false);
    assert.equal(topics.get("d8")?.audioRequires999, false);
    assert.equal(topics.get("d9")?.bodyHas999, true);
    assert.equal(topics.get("d10")?.bodyHas999, false);
    assert.equal(topics.get("t-year")?.bodyHas999, false);
  });

  it("reads locale-pack keys and ignores a longer number", () => {
    const pack = parseLocalePack(`
      export const EN_PACKS: Record<string, TopicPack> = {
        d1: { title: "A", blocks: [{ type: "p", text: "A&E now." }] },
        d4: { title: "B", blocks: [{ type: "p", text: "call 999 if you cannot travel." }] },
        "t-year": { title: "C", blocks: [{ type: "p", text: "published in 1999." }] },
      };
    `);
    assert.equal(pack.get("d1")?.has999, false);
    assert.equal(pack.get("d4")?.has999, true);
    assert.equal(pack.get("t-year")?.has999, false);
  });

  it("fails audio scripts that inject or drop 999", () => {
    const canonical = parseCanonicalTopics(CANON);
    const map = new Map(
      [...canonical.entries()].map(([id, rec]) => [
        id,
        { audioRequires999: rec.audioRequires999, requires999: rec.audioRequires999 },
      ]),
    );
    const injected = findAudio999Violations(
      "src/data/audio-scripts/en/d1.json",
      "Go to A&E. Call 999 if you cannot travel.",
      map,
    );
    assert.ok(injected.some((hit) => hit.phrase === "999 parity injected"));
    const dropped = findAudio999Violations(
      "src/data/audio-scripts/yue/d4.json",
      "立即急症室。不能代替註冊醫生。",
      map,
    );
    assert.ok(dropped.some((hit) => hit.phrase === "999 parity dropped"));
    const d8Omitted = findAudio999Violations(
      "src/data/audio-scripts/yue/d8.json",
      "立即急症室。不能代替註冊醫生。",
      map,
    );
    assert.equal(d8Omitted.length, 0);
    const d8Injected = findAudio999Violations(
      "src/data/audio-scripts/yue/d8.json",
      "立即急症室，無法前往就致電 999。不能代替註冊醫生。",
      map,
    );
    assert.ok(d8Injected.some((hit) => hit.phrase === "999 parity injected"));
    const kept = findAudio999Violations(
      "src/data/audio-scripts/ja/d9.json",
      "999。登録医の代わりにはなりません。",
      map,
    );
    assert.equal(kept.length, 0);
  });

  it("reports per-topic i18n drift and leaves audio empty when scripts are absent", () => {
    const root = mkdtempSync(join(tmpdir(), "eyesinfo-999-"));
    try {
      mkdirSync(join(root, "src/data"), { recursive: true });
      mkdirSync(join(root, "src/i18n"), { recursive: true });
      writeFileSync(join(root, "src/data/topics.ts"), CANON);
      writeFileSync(
        join(root, "src/i18n/topics-en.ts"),
        `export const EN_PACKS = {
          d1: { blocks: [{ type: "p", text: "call 999" }] },
          d4: { blocks: [{ type: "p", text: "A&E now" }] },
          d8: { blocks: [{ type: "p", text: "A&E now" }] },
          d10: { blocks: [{ type: "p", text: "A&E now" }] },
        };\n`,
      );
      const report = run999Parity(root);
      assert.deepEqual(
        report.drifts.map((row) => `${row.topicId}:${row.kind}`).sort(),
        ["d1:injected", "d4:dropped"],
      );
      assert.equal(report.audio.length, 0);
      assert.ok(report.absent.includes("src/i18n/topics-zh-hans.ts"));
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });

  it("locks live d1–d10 body digits to d4 and d9, and spoken 999 to d4 and d9", () => {
    const canonical = loadCanonical999();
    for (const id of ["d4", "d9"]) {
      assert.equal(canonical.get(id)?.bodyHas999, true, id);
    }
    for (const id of ["d1", "d2", "d3", "d5", "d6", "d7", "d8", "d10"]) {
      assert.equal(canonical.get(id)?.bodyHas999, false, id);
    }
    for (const id of ["d4", "d9"]) {
      assert.equal(canonical.get(id)?.audioRequires999, true, id);
    }
    for (const id of ["d1", "d2", "d3", "d5", "d6", "d7", "d8", "d10"]) {
      assert.equal(canonical.get(id)?.audioRequires999, false, id);
    }
    assert.equal(canonical.get("t-early")?.bodyHas999, false);
    assert.equal(canonical.get("t-rd")?.bodyHas999, false);
    assert.equal(canonical.get("t-early")?.audioRequires999, true);
    assert.equal(canonical.get("t-rd")?.audioRequires999, true);
  });

  it("auditI18n999 does not invent drift for a pack that matches", () => {
    const canonical = parseCanonicalTopics(CANON);
    const map = new Map(
      [...canonical.entries()].map(([id, rec]) => [
        id,
        { bodyHas999: rec.bodyHas999, requires999: rec.bodyHas999, file: "x" },
      ]),
    );
    const root = mkdtempSync(join(tmpdir(), "eyesinfo-999-ok-"));
    try {
      mkdirSync(join(root, "src/i18n"), { recursive: true });
      writeFileSync(
        join(root, "src/i18n/topics-en.ts"),
        `export const EN_PACKS = {
          d4: { blocks: [{ type: "p", text: "999" }] },
          d1: { blocks: [{ type: "p", text: "A&E" }] },
        };\n`,
      );
      const { drifts } = auditI18n999(root, map);
      assert.equal(drifts.length, 0);
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });
});

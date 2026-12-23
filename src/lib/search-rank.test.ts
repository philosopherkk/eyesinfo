import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { describe, it } from "node:test";
import { fileURLToPath } from "node:url";
import { SEARCH_SYNONYMS } from "../data/search-index.ts";
import {
  collectTopicIndexTexts,
  hasAcuteSearchRedFlag,
  normalizeSearchText,
  scoreContentRank,
  scoreFieldRank,
  scoreSynonymRank,
  scoreTitleRank,
  SEARCH_RANK,
} from "./search-rank.ts";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "../..");

describe("search-rank TC/SC cross-script normalization", () => {
  it("normalizes Traditional and Simplified Chinese queries to the same canonical key", () => {
    assert.equal(normalizeSearchText("飛蚊"), normalizeSearchText("飞蚊"));
    assert.equal(normalizeSearchText("眼乾"), normalizeSearchText("眼干"));
    assert.equal(normalizeSearchText("白內障"), normalizeSearchText("白内障"));
    assert.equal(normalizeSearchText("視網膜脫離"), normalizeSearchText("视网膜脱离"));
    assert.equal(normalizeSearchText("漸進鏡"), normalizeSearchText("渐进镜"));
    assert.equal(normalizeSearchText("滴眼藥水"), normalizeSearchText("滴眼药水"));
    assert.equal(normalizeSearchText("  相對高於單焦 "), normalizeSearchText("相对高于单焦"));
  });

  it("matches Traditional titles and SEARCH_SYNONYMS from Simplified queries (and vice versa)", () => {
    assert.equal(
      scoreTitleRank("視網膜脫離手術與風險", "视网膜脱离"),
      SEARCH_RANK.TITLE_STARTS,
    );
    assert.equal(
      scoreTitleRank("飞蚊症与视网膜脱离风险", "飛蚊"),
      SEARCH_RANK.TITLE_STARTS,
    );

    const floatersEntry = SEARCH_SYNONYMS.find((e) => e.id === "d8");
    assert.ok(floatersEntry, "d8 entry exists in SEARCH_SYNONYMS");
    assert.equal(
      scoreSynonymRank(floatersEntry.keywords, "飞蚊"),
      SEARCH_RANK.SYNONYM_EXACT,
    );
    assert.equal(
      scoreSynonymRank(floatersEntry.keywords, "视网膜裂孔"),
      SEARCH_RANK.SYNONYM_EXACT,
    );

    const dropsEntry = SEARCH_SYNONYMS.find((e) => e.id === "t-drops");
    assert.ok(dropsEntry, "t-drops entry exists in SEARCH_SYNONYMS");
    assert.equal(
      scoreSynonymRank(dropsEntry.keywords, "滴眼药水"),
      SEARCH_RANK.SYNONYM_EXACT,
    );
    assert.equal(
      scoreSynonymRank(dropsEntry.keywords, "eye drops"),
      SEARCH_RANK.SYNONYM_EXACT,
    );
    assert.equal(
      scoreSynonymRank(dropsEntry.keywords, "点眼薬"),
      SEARCH_RANK.SYNONYM_EXACT,
    );

    const palEntry = SEARCH_SYNONYMS.find((e) => e.id === "t-pal-stairs");
    assert.ok(palEntry, "t-pal-stairs entry exists in SEARCH_SYNONYMS");
    assert.equal(
      scoreSynonymRank(palEntry.keywords, "渐进镜"),
      SEARCH_RANK.SYNONYM_EXACT,
    );
    assert.equal(
      scoreSynonymRank(palEntry.keywords, "累進レンズ"),
      SEARCH_RANK.SYNONYM_EXACT,
    );
  });
});

describe("search-rank keyPoints and h heading indexing", () => {
  const sampleTopic = {
    title: "乾眼症",
    tag: "淚膜不穩",
    meta: "乾澀沙礫、間歇模糊",
    keyPoints: [
      "乾眼常見原因是淚液蒸發過快（瞼板腺功能障礙）或分泌不足。",
      "不含防腐劑潤眼液可減少頻繁滴藥時的眼表刺激。",
    ],
    blocks: [
      { type: "h", text: "為什麼「點了又點」仍不舒服？" },
      { type: "p", text: "正文段落不計入此索引。" },
      { type: "h", text: "蒸發過快與瞼板腺" },
    ],
  };

  it("extracts keyPoints and h headings without indexing plain body paragraphs", () => {
    const texts = collectTopicIndexTexts(sampleTopic);
    assert.equal(texts.length, 4);
    assert.ok(texts.some((t) => t.includes("瞼板腺功能障礙")));
    assert.ok(texts.some((t) => t.includes("點了又點")));
    assert.equal(texts.some((t) => t.includes("正文段落")), false);
  });

  it("matches TC keyPoints and h headings using Simplified queries", () => {
    const texts = collectTopicIndexTexts(sampleTopic);
    assert.equal(
      scoreContentRank(texts, "睑板腺功能障碍"),
      SEARCH_RANK.CONTENT_INCLUDES,
    );
    assert.equal(
      scoreContentRank(texts, "不含防腐剂润眼液"),
      SEARCH_RANK.CONTENT_STARTS,
    );
    assert.equal(
      scoreContentRank(texts, "点了又点"),
      SEARCH_RANK.CONTENT_INCLUDES,
    );
    assert.equal(
      scoreContentRank(texts, "蒸发过快与睑板腺"),
      SEARCH_RANK.CONTENT_EXACT,
    );
  });

  it("ranks exact title > title includes > SEARCH_SYNONYMS > tag/meta > keyPoints/headings", () => {
    const exactTitle = scoreTitleRank("乾眼症", "干眼症");
    const includesTitle = scoreTitleRank("乾眼症", "干眼");
    const exactSynonym = scoreSynonymRank(["眼乾", "乾眼"], "眼干");
    const partialSynonym = scoreSynonymRank(["乾眼症討論"], "干眼");
    const fieldScore = scoreFieldRank(["淚膜不穩"], "泪膜");
    const contentExact = scoreContentRank(["蒸發過快與瞼板腺"], "蒸发过快与睑板腺");
    const contentIncludes = scoreContentRank(
      ["乾眼常見原因是瞼板腺功能障礙。"],
      "睑板腺",
    );

    assert.ok(exactTitle > includesTitle);
    assert.ok(includesTitle > exactSynonym);
    assert.ok(exactSynonym > partialSynonym);
    assert.ok(partialSynonym > fieldScore);
    assert.ok(fieldScore > contentExact);
    assert.ok(contentExact > contentIncludes);
    assert.ok(contentIncludes > 0);
  });

  it("wires keyPoints/h indexing and toHans normalization in site-search.ts", () => {
    const src = readFileSync(join(ROOT, "src/lib/site-search.ts"), "utf8");
    assert.match(src, /collectTopicIndexTexts/);
    assert.match(src, /scoreContentRank/);
    assert.match(src, /normalizeSearchText/);
  });
});

describe("hasAcuteSearchRedFlag", () => {
  it("flags TC, SC, EN, and JA acute emergency queries", () => {
    for (const q of [
      "突然盲",
      "突然失明",
      "化學",
      "化学",
      "化學濺入",
      "眼痛",
      "閃光",
      "闪光",
      "簾幕",
      "帘幕",
      "999",
      "sudden vision loss",
      "Sudden Vision Loss",
      "chemical burn",
      "カーテン",
    ]) {
      assert.equal(hasAcuteSearchRedFlag(q), true, `expected red flag for "${q}"`);
    }
  });

  it("does not trigger on routine education queries", () => {
    for (const q of [
      "",
      "   ",
      "眼乾",
      "飞蚊",
      "睇近矇",
      "白內障",
      "青光眼",
      "眼紅",
      "滴眼藥水",
      "漸進鏡",
      "cataract",
    ]) {
      assert.equal(hasAcuteSearchRedFlag(q), false, `unexpected red flag for "${q}"`);
    }
  });
});

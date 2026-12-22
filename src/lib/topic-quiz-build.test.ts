import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { buildTopicQuizQuestions } from "./topic-quiz-build.ts";

const KEY_POINTS = [
  "乾眼多為淚膜不穩或不足；本港常見蒸發型（瞼板腺功能障礙可並存）。",
  "乾澀、灼熱、視力間歇模糊可以是乾眼；流淚有時仍屬「乾眼」。",
  "突然視力下降或突然失明、劇痛兼頭痛嘔吐：立即急症室。",
  "劇痛畏光、單眼明顯紅腫大量分泌，或合併口乾／關節痛／皮疹：勿當普通乾眼，盡快（最好當日）檢查。",
];

const BLOCKS = [
  {
    type: "p" as const,
    text: "淚膜無法穩定覆蓋眼表。香港都市極常見。蒸發型乾眼多因瞼板腺功能障礙（MGD）。",
  },
  {
    type: "ul" as const,
    items: [
      "乾澀、灼熱、沙礫感；有時反而反射性流眼水",
      "視力間歇模糊，眨眼後短暫改善",
    ],
  },
  {
    type: "warn" as const,
    text: "突然視力下降或突然失明：立即急症室。眼球劇痛兼頭痛嘔吐：立即急症室。劇痛畏光、單眼明顯紅腫兼大量分泌物，或同時有口乾、關節痛、皮疹——不要當「普通乾眼」，須盡快（最好當日）由醫生檢查。",
  },
];

describe("same-topic quiz builder", () => {
  it("uses only sentences from this page and never another topic", () => {
    const questions = buildTopicQuizQuestions({
      topicId: "d2",
      locale: "zh-Hant",
      keyPoints: KEY_POINTS,
      blocks: BLOCKS,
    });
    assert.ok(questions.length >= 1);
    const allowed = new Set([
      ...KEY_POINTS,
      ...BLOCKS.flatMap((block) =>
        block.type === "ul" ? block.items : [block.text],
      ),
    ]);
    for (const question of questions) {
      assert.equal(allowed.has(question.correct), true);
      for (const option of question.options) {
        assert.equal(allowed.has(option), true);
      }
      assert.equal(question.options.includes(question.correct), true);
      assert.equal(question.options.length, 3);
    }
  });

  it("does not invent a correct sentence that is absent from the page", () => {
    const questions = buildTopicQuizQuestions({
      topicId: "d2",
      locale: "zh-Hant",
      keyPoints: KEY_POINTS,
      blocks: BLOCKS,
    });
    for (const question of questions) {
      assert.notEqual(question.correct.includes("保證"), true);
    }
  });
});

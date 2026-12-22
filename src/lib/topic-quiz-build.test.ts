import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  buildTopicQuizQuestions,
  isEmergencyInstruction,
  isPageKeyPoint,
} from "./topic-quiz-build.ts";

const D2_KEY_POINTS = [
  "乾眼多為淚膜不穩或不足；本港常見蒸發型（瞼板腺功能障礙可並存）。",
  "乾澀、灼熱、視力間歇模糊可以是乾眼；流淚有時仍屬「乾眼」。",
  "突然視力下降或突然失明、劇痛兼頭痛嘔吐：立即急症室。",
  "劇痛畏光、單眼明顯紅腫大量分泌，或合併口乾／關節痛／皮疹：勿當普通乾眼，盡快（最好當日）檢查。",
];

const D8_KEY_POINTS = [
  "飛蚊多為玻璃體混濁；新出現或突然增多不要自行判斷「只是飛蚊」。",
  "新閃光或飛蚊明顯增多：應盡快（最好當日）散瞳眼底檢查。",
  "視野簾幕或突然失明：立即急症室。",
  "裂孔是否激光由散瞳檢查決定；已脫離不是回家等激光。",
];

describe("same-topic quiz builder", () => {
  it("offers only non-emergency verbatim key points on d2 and d8", () => {
    for (const [topicId, keyPoints] of [
      ["d2", D2_KEY_POINTS],
      ["d8", D8_KEY_POINTS],
    ] as const) {
      const questions = buildTopicQuizQuestions({
        topicId,
        locale: "zh-Hant",
        keyPoints: [...keyPoints],
      });
      assert.equal(questions.length, 1);
      const options = questions[0]?.options ?? [];
      assert.ok(options.length >= 1);
      for (const option of options) {
        assert.equal(keyPoints.includes(option), true);
        assert.equal(isEmergencyInstruction(option), false);
        assert.equal(isPageKeyPoint(option, [...keyPoints]), true);
      }
      assert.equal(
        options.some((option) => option.includes("立即急症室") || option.includes("999")),
        false,
      );
    }
  });

  it("treats every listed key point as matching the page, including one that was not the old designated answer", () => {
    assert.equal(
      isPageKeyPoint(
        "乾澀、灼熱、視力間歇模糊可以是乾眼；流淚有時仍屬「乾眼」。",
        D2_KEY_POINTS,
      ),
      true,
    );
    assert.equal(
      isPageKeyPoint(
        "裂孔是否激光由散瞳檢查決定；已脫離不是回家等激光。",
        D8_KEY_POINTS,
      ),
      true,
    );
    assert.equal(isPageKeyPoint("仍可當作「普通乾眼」", D2_KEY_POINTS), false);
  });

  it("hides the quiz when the page has no non-emergency key points", () => {
    const questions = buildTopicQuizQuestions({
      topicId: "d2",
      locale: "zh-Hant",
      keyPoints: ["突然視力下降或突然失明、劇痛兼頭痛嘔吐：立即急症室。"],
    });
    assert.equal(questions.length, 0);
  });
});

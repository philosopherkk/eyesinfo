import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  buildTopicQuizQuestions,
  isEmergencyInstruction,
} from "./topic-quiz-build.ts";

const D2_KEY_POINTS = [
  "乾眼多為淚膜不穩或不足；本港常見蒸發型（瞼板腺功能障礙可並存）。",
  "乾澀、灼熱、視力間歇模糊可以是乾眼；流淚有時仍屬「乾眼」。",
  "突然視力下降或突然失明、劇痛兼頭痛嘔吐：立即急症室。",
  "劇痛畏光、單眼明顯紅腫大量分泌，或合併口乾／關節痛／皮疹：勿當普通乾眼，盡快（最好當日）檢查。",
];

const D2_BODY_WARN =
  "突然視力下降或突然失明：立即急症室。眼球劇痛兼頭痛嘔吐：立即急症室。劇痛畏光、單眼明顯紅腫兼大量分泌物，或同時有口乾、關節痛、皮疹——不要當「普通乾眼」，須盡快（最好當日）由醫生檢查。";

const D2_MYTH = "劇痛畏光、單眼明顯紅腫兼大量分泌物，或同時有口乾、關節痛、皮疹，仍可當作「普通乾眼」";

const D8_KEY_POINTS = [
  "飛蚊多為玻璃體混濁；新出現或突然增多不要自行判斷「只是飛蚊」。",
  "新閃光或飛蚊明顯增多：應盡快（最好當日）散瞳眼底檢查。",
  "視野簾幕或突然失明：立即急症室。",
  "裂孔是否激光由散瞳檢查決定；已脫離不是回家等激光。",
];

describe("same-topic quiz builder", () => {
  it("uses only verbatim key points on d2 and ignores body or myth wording", () => {
    const questions = buildTopicQuizQuestions({
      topicId: "d2",
      locale: "zh-Hant",
      keyPoints: D2_KEY_POINTS,
    });
    assert.ok(questions.length >= 1);
    const allowed = new Set(D2_KEY_POINTS);
    for (const question of questions) {
      assert.equal(allowed.has(question.correct), true);
      assert.equal(question.correct.includes(D2_MYTH), false);
      assert.equal(question.options.includes(D2_BODY_WARN), false);
      for (const option of question.options) {
        assert.equal(allowed.has(option), true);
        assert.notEqual(option, D2_BODY_WARN);
        assert.equal(option.includes("仍可當作"), false);
      }
      assert.equal(question.options.includes(question.correct), true);
      assert.equal(question.options.length, 3);
    }
  });

  it("keeps the d8 key-point 「不要」 and never offers an emergency line as a wrong choice", () => {
    for (const [topicId, keyPoints] of [
      ["d2", D2_KEY_POINTS],
      ["d8", D8_KEY_POINTS],
    ] as const) {
      const questions = buildTopicQuizQuestions({
        topicId,
        locale: "zh-Hant",
        keyPoints: [...keyPoints],
      });
      assert.ok(questions.length >= 1);
      for (const question of questions) {
        for (const option of question.options) {
          if (option === question.correct) continue;
          assert.equal(isEmergencyInstruction(option), false);
        }
      }
    }
    const d8 = buildTopicQuizQuestions({
      topicId: "d8",
      locale: "zh-Hant",
      keyPoints: D8_KEY_POINTS,
    });
    const quoted = d8.flatMap((question) => [question.correct, ...question.options]);
    assert.equal(
      quoted.some((sentence) => sentence.includes("不要自行判斷「只是飛蚊」")),
      true,
    );
  });

  it("hides the quiz when key points cannot form a question without other sentences", () => {
    const questions = buildTopicQuizQuestions({
      topicId: "d2",
      locale: "zh-Hant",
      keyPoints: [
        "乾眼多為淚膜不穩或不足；本港常見蒸發型（瞼板腺功能障礙可並存）。",
        "突然視力下降或突然失明、劇痛兼頭痛嘔吐：立即急症室。",
      ],
    });
    assert.equal(questions.length, 0);
  });
});

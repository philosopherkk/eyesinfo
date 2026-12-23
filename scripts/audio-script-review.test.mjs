import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";

const root = join(process.cwd(), "src/data/audio-scripts");
const drop999 = new Set(["d1", "d2", "d3", "d5", "d6", "d7", "d8", "d10"]);
const keep999 = new Set(["d4", "d9"]);
const reminders = ["再提醒一次：", "再次提醒：", "To repeat:", "繰り返しますが、"];
const removedTears = [
  "人工淚液、眼瞼護理同其他處理須由註冊醫生按個案決定",
  "人工泪液、眼睑护理和其他处理须由注册医生按个案决定",
  "Artificial tears, eyelid care and other treatments should be chosen by a registered doctor",
  "人工涙液、眼瞼のケア、その他の治療は登録医師が個別に判断します",
];
const keptCare = [
  "無防腐劑人工淚液係減輕症狀嘅潤滑劑",
  "无防腐剂人工泪液是减轻症状的润滑剂",
  "Preservative-free artificial tears are a lubricant that eases symptoms",
  "防腐剤を含まない人工涙液は、症状を和らげる潤滑剤です",
];

function load() {
  const rows = [];
  for (const lang of readdirSync(root)) {
    for (const file of readdirSync(join(root, lang))) {
      if (!file.endsWith(".json")) continue;
      const record = JSON.parse(readFileSync(join(root, lang, file), "utf8"));
      rows.push({ lang, file, record });
    }
  }
  return rows;
}

test("pilot audio scripts keep one authority notice and no extra 999", () => {
  const rows = load();
  assert.ok(rows.length >= 40);
  for (const { lang, file, record } of rows) {
    const text = record.text;
    for (const marker of reminders) {
      assert.equal(text.includes(marker), false, `${lang}/${file} still repeats ${marker}`);
    }
    assert.match(
      text,
      /不能代替註冊醫生|不能代替注册医生|cannot replace a registered doctor|Traditional Chinese|繁体字中国語版/,
    );
    const nines = (text.match(/999/g) ?? []).length;
    if (drop999.has(record.topicId)) {
      assert.equal(nines, 0, `${lang}/${file} still says 999`);
      assert.match(text, /急症室|急诊室|A&E|救急/);
    }
    if (keep999.has(record.topicId)) {
      assert.ok(nines > 0, `${lang}/${file} dropped a 999 the page already states`);
    }
  }
});

test("d2 scripts match the reviewed dry-eye page", () => {
  const rows = load().filter((row) => row.record.topicId === "d2");
  assert.equal(rows.length, 4);
  for (const { record } of rows) {
    for (const gone of removedTears) {
      assert.equal(record.text.includes(gone), false);
    }
    assert.ok(keptCare.some((phrase) => record.text.includes(phrase)));
    assert.match(record.text, /淚點塞|泪点塞|punctal plugs|涙点プラグ/);
  }
});

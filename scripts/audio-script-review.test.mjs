#!/usr/bin/env node
/**
 * Locks the PR #140 transcript rules once the 40 pilot scripts are in the tree.
 * This worktree may not have src/data/audio-scripts yet; then the tests skip.
 */
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";

const root = join(process.cwd(), "src/data/audio-scripts");
const drop999 = new Set(["d1", "d2", "d3", "d5", "d6", "d7", "d10"]);
const keep999 = new Set(["d4", "d8", "d9"]);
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
  /** @type {{ lang: string, file: string, record: { topicId?: string, text?: string } }[]} */
  const rows = [];
  if (!existsSync(root)) return rows;
  for (const lang of readdirSync(root)) {
    const dir = join(root, lang);
    let names;
    try {
      names = readdirSync(dir);
    } catch {
      continue;
    }
    for (const file of names) {
      if (!file.endsWith(".json")) continue;
      const record = JSON.parse(readFileSync(join(dir, file), "utf8"));
      rows.push({ lang, file, record });
    }
  }
  return rows;
}

const rows = load();
const skip = rows.length === 0 ? "no audio scripts in this worktree yet" : false;

test("pilot audio scripts keep one authority notice and no extra 999", { skip }, () => {
  assert.ok(rows.length >= 40);
  const yueClose =
    "呢個只係公開衛生教育，不能代替註冊醫生；所有資料以本站繁體中文版為準（eyesinfo.org），即以繁體中文為準。";
  for (const { lang, file, record } of rows) {
    const text = record.text ?? "";
    const topicId = record.topicId ?? file.replace(/\.json$/, "");
    for (const marker of reminders) {
      assert.equal(text.includes(marker), false, `${lang}/${file} still repeats ${marker}`);
    }
    assert.match(
      text,
      /不能代替註冊醫生|不能代替注册医生|cannot replace a registered doctor|登録医の代わりにはなりません|登録医師に代わるものではありません/i,
    );
    const head = text.slice(0, 80);
    assert.equal(
      /不能代替註冊醫生|不能代替注册医生|以繁體中文為準|以繁体中文为准|cannot replace a registered doctor|Traditional Chinese|登録医の代わりにはなりません|登録医師に代わるものではありません|繁体字中国語/.test(
        head,
      ),
      false,
      `${lang}/${file} puts the notice at the start`,
    );
    if (lang === "yue") {
      assert.equal(text.trim().endsWith(yueClose), true, `${lang}/${file} missing KK closing sentence`);
    }
    const nines = (text.match(/(?<!\d)999(?!\d)/g) ?? []).length;
    if (drop999.has(topicId)) {
      assert.equal(nines, 0, `${lang}/${file} still says 999`);
      assert.match(text, /急症室|急诊室|A&E|救急/);
    }
    if (keep999.has(topicId)) {
      assert.ok(nines > 0, `${lang}/${file} dropped a 999 the page already states`);
    }
  }
});

test("d2 scripts match the reviewed dry-eye page", { skip }, () => {
  const d2 = rows.filter((row) => (row.record.topicId ?? row.file.replace(/\.json$/, "")) === "d2");
  if (d2.length === 0) return;
  if (rows.length >= 40) assert.ok(d2.length >= 4);
  for (const { record } of d2) {
    const text = record.text ?? "";
    for (const gone of removedTears) {
      assert.equal(text.includes(gone), false);
    }
    assert.ok(keptCare.some((phrase) => text.includes(phrase)));
    assert.match(text, /淚點塞|泪点塞|punctal plugs|涙点プラグ/);
  }
});

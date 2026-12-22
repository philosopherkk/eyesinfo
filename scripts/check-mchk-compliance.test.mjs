#!/usr/bin/env node
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import {
  findAudioScriptNoticeViolations,
  findAudioTtsHygieneViolations,
  findTrailingAuthorityReminders,
  findViolationsInText,
  isExactAllowlisted,
  isNegatedAt,
  normalizeForMatch,
  runComplianceCheck,
} from "./check-mchk-compliance.mjs";

describe("check-mchk-compliance", () => {
  it("flags promotional English and TC phrases", () => {
    const hits = findViolationsInText(
      "x.ts",
      'const s = "best doctor guaranteed cure 最好醫生 保證痊癒";\n',
    );
    const phrases = hits.map((h) => h.phrase);
    assert.ok(phrases.some((p) => p.includes("best doctor")));
    assert.ok(phrases.some((p) => p.includes("guaranteed cure")));
    assert.ok(phrases.some((p) => p.includes("最好醫生")));
    assert.ok(phrases.some((p) => p.includes("保證痊癒")));
  });

  it("allows clearly negated educational wording", () => {
    const line =
      'text: "潤滑劑減輕症狀，不是根治。不能保證視力。There are no patient testimonials.";';
    assert.equal(isNegatedAt(normalizeForMatch(line), normalizeForMatch(line).indexOf("保證")), true);
    assert.equal(
      isNegatedAt(
        normalizeForMatch(line),
        normalizeForMatch(line).toLowerCase().indexOf("testimonial"),
      ),
      true,
    );
    const hits = findViolationsInText("x.ts", `${line}\n`);
    assert.equal(hits.length, 0);
  });

  it("allows 不能保證痊癒 (negated multi-word guarantee)", () => {
    const hits = findViolationsInText("x.ts", 'p("不能保證痊癒");\n');
    assert.equal(hits.length, 0);
  });

  it("allows 本站沒有 WhatsApp", () => {
    const hits = findViolationsInText("x.ts", 'p("本站沒有 WhatsApp");\n');
    assert.equal(hits.length, 0);
  });

  it("fails when negation does not cover later publicity", () => {
    const hits = findViolationsInText(
      "x.ts",
      'p("不能保證，但本院最好醫生");\n',
    );
    assert.ok(hits.some((h) => h.phrase === "最好醫生"));
  });

  it("honours exact compliance-allow comments", () => {
    const text = `// compliance-allow: 包靚\nconst s = "包靚";\n`;
    assert.equal(findViolationsInText("x.ts", text).length, 0);
  });

  it("compliance-allow: 保證 does not exempt 保證痊癒", () => {
    assert.equal(isExactAllowlisted("保證痊癒", ["保證"]), false);
    assert.equal(isExactAllowlisted("保證", ["保證"]), true);
    const text = `// compliance-allow: 保證\nconst s = "保證痊癒";\n`;
    const hits = findViolationsInText("x.ts", text);
    assert.ok(hits.some((h) => h.phrase === "保證痊癒"));
  });

  it("flags WhatsApp, wa.me, tel:, and raw HK mobiles", () => {
    const hits = findViolationsInText(
      "x.ts",
      [
        'p("WhatsApp 預約");',
        'a.href = "https://wa.me/85266102363";',
        'a.href = "tel:+85266102363";',
        'p("致電 66102363");',
        "",
      ].join("\n"),
    );
    assert.ok(hits.some((h) => h.phrase === "WhatsApp"));
    assert.ok(hits.some((h) => h.phrase.includes("wa.me")));
    assert.ok(hits.some((h) => h.phrase === "tel: href"));
    assert.ok(hits.some((h) => h.phrase === "HK mobile number"));
  });

  it("normalises zero-width and NFKC before match", () => {
    const hits = findViolationsInText(
      "x.ts",
      'const s = "最\u200B好醫\u200B生";\n',
    );
    assert.ok(hits.some((h) => h.phrase === "最好醫生"));
  });

  it("flags Simplified Chinese, Cantonese, and Japanese publicity phrases", () => {
    const hits = findViolationsInText(
      "x.ts",
      [
        'p("最好的医生 包治 马上预约");',
        'p("包醫好 即刻預約 最勁醫生 平靚正");',
        'p("最高の医師 完治保証 今すぐ予約 保証します");',
        "",
      ].join("\n"),
    );
    const phrases = hits.map((h) => h.phrase);
    assert.ok(phrases.some((p) => p.includes("最好的医生")));
    assert.ok(phrases.some((p) => p.includes("包治")));
    assert.ok(phrases.some((p) => p.includes("马上预约")));
    assert.ok(phrases.some((p) => p.includes("包你好／包醫好")));
    assert.ok(phrases.some((p) => p.includes("即刻預約")));
    assert.ok(phrases.some((p) => p.includes("最勁醫生")));
    assert.ok(phrases.some((p) => p.includes("平靚正")));
    assert.ok(phrases.some((p) => p.includes("最高の医師")));
    assert.ok(phrases.some((p) => p.includes("完治保証")));
    assert.ok(phrases.some((p) => p.includes("今すぐ予約")));
    assert.ok(phrases.some((p) => p.includes("保証します")));
  });

  it("allows negated Japanese 保証 and 体験談 disclaimers", () => {
    const line =
      'p("視力の回復は保証されません。脱眼鏡は保証されない。保証は書かない。治癒保証なし。効果を保証するものではなく、保証でもありません。保証は唱えません。患者の体験談、「根治／最も有効」などの表現は用いません。");';
    const hits = findViolationsInText("x.ts", `${line}\n`);
    assert.equal(hits.length, 0);
    assert.equal(
      isNegatedAt(normalizeForMatch(line), normalizeForMatch(line).indexOf("保証"), 2),
      true,
    );
  });

  it("allows JA 保証すること…行いません disclaimers", () => {
    const line =
      'w("治癒を保証すること、成功率を比較すること、予約を受け付けること、診療所を宣伝することは行いません。");';
    const hits = findViolationsInText("x.ts", `${line}\n`);
    assert.equal(hits.length, 0);
    assert.equal(
      isNegatedAt(normalizeForMatch(line), normalizeForMatch(line).indexOf("保証"), 2),
      true,
    );
  });

  it("flags drug, drop, IOL, and device brand names", () => {
    const hits = findViolationsInText(
      "x.ts",
      'p("Ask for Lucentis, Systane, PanOptix, or Restasis by brand.");\n',
    );
    const phrases = hits.map((h) => h.phrase);
    assert.ok(phrases.some((p) => p.includes("Lucentis")));
    assert.ok(phrases.some((p) => p.includes("Systane")));
    assert.ok(phrases.some((p) => p.includes("PanOptix")));
    assert.ok(phrases.some((p) => p.includes("Restasis")));
  });

  it("allows INN names and the legacy t-protopic slug", () => {
    const hits = findViolationsInText(
      "x.ts",
      'alias: "t-protopic"; inn: "ranibizumab aflibercept cyclosporine latanoprost";\n',
    );
    assert.equal(hits.length, 0);
  });

  it("fails closed when an audio script omits required notices", () => {
    const missing = findAudioScriptNoticeViolations(
      "src/data/audio-scripts/yue/d1.json",
      '{"text":"歡迎收聽本站教育內容。"}',
    );
    assert.ok(missing.some((h) => h.phrase.includes("disclaimer")));
    assert.ok(missing.some((h) => h.phrase.includes("以繁體中文為準")));
  });

  it("accepts audio scripts that carry language-appropriate notices", () => {
    assert.equal(
      findAudioScriptNoticeViolations(
        "src/data/audio-scripts/yue/d1.json",
        '{"text":"屈光不正包括近視。呢個只係公開衛生教育，不能代替註冊醫生；所有資料以本站繁體中文版為準（eyesinfo.org），即以繁體中文為準。"}',
      ).length,
      0,
    );
    assert.equal(
      findAudioScriptNoticeViolations(
        "src/data/audio-scripts/cmn/d1.json",
        '{"text":"屈光不正包括近视。这只是公共卫生教育，不能代替注册医生；所有资料以本站繁体中文版为准（eyesinfo.org），即以繁体中文为准。"}',
      ).length,
      0,
    );
    assert.equal(
      findAudioScriptNoticeViolations(
        "src/data/audio-scripts/en/d1.json",
        '{"text":"Refractive error blurs distance. This cannot replace a registered doctor. Traditional Chinese text on this site prevails."}',
      ).length,
      0,
    );
    assert.equal(
      findAudioScriptNoticeViolations(
        "src/data/audio-scripts/ja/d1.json",
        '{"text":"屈折異常では遠くがぼやけます。登録医の代わりにはなりません。繁体字中国語を基準とします。"}',
      ).length,
      0,
    );
    assert.equal(
      findAudioScriptNoticeViolations(
        "src/data/audio-scripts/en/d1.json",
        '{"text":"This page is education only. This cannot replace a registered doctor. All materials are governed by the Traditional Chinese version on eyesinfo.org."}',
      ).length,
      0,
    );
    assert.equal(
      findAudioScriptNoticeViolations(
        "src/data/audio-scripts/ja/d1.json",
        '{"text":"この頁は教育です。登録医師に代わるものではありません。繁体字中国語版に準拠します。"}',
      ).length,
      0,
    );
  });

  it("rejects an opening notice and a repeated closing notice", () => {
    const opening = findAudioScriptNoticeViolations(
      "src/data/audio-scripts/yue/d1.json",
      `{"text":"不能代替註冊醫生。以繁體中文為準。${"屈光不正。".repeat(80)}"}`,
    );
    assert.ok(opening.some((hit) => hit.snippet.includes("notice must appear at end")));

    const repeated = findAudioScriptNoticeViolations(
      "src/data/audio-scripts/yue/d1.json",
      '{"text":"不能代替註冊醫生。以繁體中文為準。屈光不正。呢個只係公開衛生教育，不能代替註冊醫生；所有資料以本站繁體中文版為準（eyesinfo.org），即以繁體中文為準。"}',
    );
    assert.ok(repeated.some((hit) => hit.phrase === "opening or repeated authority notice"));
  });

  it("rejects a second trailing authority reminder", () => {
    for (const marker of ["再提醒一次：", "再次提醒：", "To repeat:", "繰り返しますが、"]) {
      const hits = findTrailingAuthorityReminders(
        "src/data/audio-scripts/yue/d1.json",
        `不能代替註冊醫生。以繁體中文為準。${marker}不能代替註冊醫生。`,
      );
      assert.equal(hits.length, 1, marker);
      assert.equal(hits[0]?.phrase, "repeated authority reminder");
    }
    const opening = findAudioScriptNoticeViolations(
      "src/data/audio-scripts/yue/d1.json",
      '{"text":"屈光不正。呢個只係公開衛生教育，不能代替註冊醫生；所有資料以本站繁體中文版為準（eyesinfo.org），即以繁體中文為準。"}',
    );
    assert.equal(opening.length, 0);
  });

  it("rejects English CJK, Japanese Chinese parentheticals, and authority stutter", () => {
    const cjk = findAudioTtsHygieneViolations(
      "src/data/audio-scripts/en/d1.json",
      '{"text":"This cannot replace a registered doctor (不能代替註冊醫生)."}',
      "en",
    );
    assert.ok(cjk.some((hit) => hit.phrase === "English audio contains CJK"));

    const cleanEn = findAudioTtsHygieneViolations(
      "src/data/audio-scripts/en/d1.json",
      '{"text":"This cannot replace a registered doctor. Traditional Chinese prevails."}',
      "en",
    );
    assert.equal(cleanEn.length, 0);

    const closing = findAudioTtsHygieneViolations(
      "src/data/audio-scripts/yue/d1.json",
      '{"text":"呢個只係公開衛生教育，不能代替註冊醫生；所有資料以本站繁體中文版為準（eyesinfo.org），即以繁體中文為準。"}',
      "yue",
    );
    assert.equal(closing.length, 0);

    const jaParen = findAudioTtsHygieneViolations(
      "src/data/audio-scripts/ja/d1.json",
      '{"text":"登録医の代わりにはなりません（不能代替註冊醫生）。繁体字中国語を基準とします（以本站繁體中文版為準）。"}',
      "ja",
    );
    assert.ok(jaParen.some((hit) => hit.phrase === "Japanese audio raw Chinese parenthetical"));

    const stutter = findAudioTtsHygieneViolations(
      "src/data/audio-scripts/cmn/d1.json",
      '{"text":"以繁體中文為準。稍後再以繁體中文為準。"}',
      "cmn",
    );
    assert.ok(stutter.some((hit) => hit.phrase === "authority notice stutter"));

    const simplified = findAudioTtsHygieneViolations(
      "src/data/audio-scripts/cmn/d1.json",
      '{"text":"以繁体中文为准。稍后再以繁体中文为准。"}',
      "cmn",
    );
    assert.ok(simplified.some((hit) => hit.phrase === "authority notice stutter"));

  });

  it("runComplianceCheck fails closed on audio scripts missing notices", () => {
    const root = mkdtempSync(join(tmpdir(), "eyesinfo-compliance-"));
    try {
      mkdirSync(join(root, "src/data/audio-scripts/en"), { recursive: true });
      writeFileSync(
        join(root, "src/data/audio-scripts/en/d1.json"),
        '{"text":"Hello from the education site."}\n',
      );
      const { violations } = runComplianceCheck(root);
      assert.ok(violations.some((v) => v.phrase.includes("disclaimer")));
      assert.ok(violations.some((v) => v.phrase.includes("以繁體中文為準")));
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });
});

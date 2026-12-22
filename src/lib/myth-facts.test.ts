import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { extractMythFacts } from "./myth-facts.ts";

function myths(sentences: string[]): string[] {
  return extractMythFacts(sentences).map((card) => card.myth);
}

describe("myth cards", () => {
  it("rewrites the dry-eye warning as the full rejected claim", () => {
    const fact =
      "突然視力下降或突然失明：立即急症室。眼球劇痛兼頭痛嘔吐：立即急症室。劇痛畏光、單眼明顯紅腫兼大量分泌物，或同時有口乾、關節痛、皮疹——不要當「普通乾眼」，須盡快（最好當日）由醫生檢查。";
    const cards = extractMythFacts([fact]);
    assert.equal(cards.length, 1);
    assert.match(cards[0]!.myth, /劇痛畏光/);
    assert.match(cards[0]!.myth, /仍可當作「普通乾眼」/);
    assert.equal(cards[0]!.fact, fact);
    assert.notEqual(cards[0]!.myth, "普通乾眼");
  });

  it("drops a disease name, mnemonic, exam label and emergency fragment that the page does not reject", () => {
    const none = [
      "中山眼科中心相關公開研究可幫助理解「窄房角」在華人群的約數，不是你的個人風險，亦不是診所效果保證。",
      "潤眼液用來減輕乾澀。乾眼總論見專題「乾眼症」。",
      "青光眼五類藥水見專題「青光眼眼藥水」。",
      "方法是「植入旁路」而不是「激光造口」。",
      "教育上有時提及「T 徵」——屬影像室發現，不是病人自備儀器可做的檢查。",
      "中風徵狀不論是否『先兆』：立即急症室。",
      "只有列於專科名冊者可稱「眼科專科醫生」。",
      "角膜塑型停戴後度數「回彈」屬預期，不是永久縮短眼軸",
      "定時望遠休息（「20-20-20」屬記憶口訣，不是處方）",
      "戶外宜遮陽——與「手機藍光濾片」不是同一議題。",
      "Drops described as “white-of-eye” drops may still be prescription medicines in Hong Kong. They are not lubricants.",
      "後天型は原因検索が必要なシグナルになり得る。「生まれつきの色弱」だけではない",
    ];
    assert.deepEqual(myths(none), []);
  });

  it("keeps one cataract card for the full ripe-lens claim", () => {
    const cards = extractMythFacts([
      "「要熟透才做」並非現代超聲波乳化年代的常規準則；合適時機看功能影響，不是等「全熟」。",
      "「要熟透才做手術」並非現代超聲波乳化年代的常規準則。晶體愈硬，所需超聲波能量往往愈高。合適時機是視力或眩光已影響日常生活，而不是等「全熟」。",
    ]);
    assert.equal(cards.length, 1);
    assert.match(cards[0]!.myth, /要熟透才做手術/);
    assert.doesNotMatch(cards[0]!.myth, /^「?全熟」?$/);
  });

  it("states the congenital-nystagmus claim instead of labelling 立即急症室 as the myth", () => {
    const fact =
      "新出現的眼球震顫兼不對稱、複視、劇烈眩暈或神經症狀：急症室／999。已知穩定、長期不變的先天性／嬰幼兒型震顫單獨出現，不是自動「立即急症室」。";
    const cards = extractMythFacts([fact]);
    assert.equal(cards.length, 1);
    assert.match(cards[0]!.myth, /先天性/);
    assert.match(cards[0]!.myth, /立即急症室/);
    assert.notEqual(cards[0]!.myth, "立即急症室");
  });

  it("keeps a quoted proposition and the screen-toxin belief", () => {
    const cards = extractMythFacts([
      "青光眼可損視神經；開角型常無痛、視野慢慢丟——不是「眼壓高才有病」。",
      "AAO：不適來自使用方式，並非屏幕「射出毒素」。",
      "兒童近視管理目標是減慢進展，不是縮短眼軸或「治癒度數」。",
    ]);
    assert.deepEqual(
      cards.map((card) => card.myth),
      ["「眼壓高才有病」", "屏幕「射出毒素」", "縮短眼軸或「治癒度數」"],
    );
  });

  it("rewrites the English dry-eye sentence and drops the white-of-eye label", () => {
    const fact =
      "A sudden drop in vision, severe pain with light sensitivity, one-sided red swelling with heavy discharge, or dry mouth, joint pain or rash is not “ordinary dry eye”.";
    const cards = extractMythFacts([
      fact,
      "Drops described as “white-of-eye” drops may still be prescription medicines. They are not lubricants.",
    ]);
    assert.equal(cards.length, 1);
    assert.match(cards[0]!.myth, /is “ordinary dry eye”/);
    assert.match(cards[0]!.myth, /sudden drop in vision/);
    assert.equal(cards[0]!.fact, fact);
  });

  it("collapses the English ripe-cataract wording to one card", () => {
    const cards = extractMythFacts([
      "“Wait until it is ripe” is not the usual rule with modern ultrasound cataract surgery. Timing depends on how the cataract affects you, not on waiting for a “fully ripe” lens.",
      "Waiting until the cataract is “ripe” is not the usual rule in the modern phacoemulsification era.",
    ]);
    assert.equal(cards.length, 1);
    assert.match(cards[0]!.myth, /ripe/i);
  });

  it("keeps the Japanese equation, not the bare membrane fragment", () => {
    const cards = extractMythFacts([
      "「前膜がある」＝「全層円孔がある」ではありません。",
      "「生まれつきの色弱」だけではない",
      "緑内障は視神経を損ない得ます。「眼圧が高い＝病」ではありません。",
    ]);
    assert.equal(cards.length, 2);
    assert.match(cards[0]!.myth, /前膜がある/);
    assert.match(cards[0]!.myth, /全層円孔がある/);
    assert.equal(cards[1]!.myth, "「眼圧が高い＝病」");
  });

  it("keeps the subject when English says a short quote is not the rule", () => {
    const cards = extractMythFacts([
      "Preventive laser is not “everyone must” or “everyone must not”.",
    ]);
    assert.equal(cards.length, 1);
    assert.equal(cards[0]!.myth, "Preventive laser is “everyone must”");
  });

  it("keeps the Japanese symptom list in front of ordinary dry eye", () => {
    const fact =
      "突然の視力低下、激しい痛みと羞明、片側の強い充血腫脹と多量の分泌物、口渇・関節痛・皮疹の合併——「普通のドライアイ」ではない。";
    const cards = extractMythFacts([
      fact,
      "激痛・羞明、片眼の明らかな充血腫脹と多量の分泌、または口渇・関節痛・皮疹の合併——「普通のドライアイ」とせず、できるだけ当日に医師の診察を。",
    ]);
    assert.equal(cards.length, 1);
    assert.match(cards[0]!.myth, /突然の視力低下/);
    assert.match(cards[0]!.myth, /「普通のドライアイ」/);
    assert.equal(cards[0]!.myth.includes("ではない"), false);
  });

  it("does not turn a page disclaimer into a myth", () => {
    const cards = extractMythFacts([
      "本頁はクリニックの「成功率」比較ではない。",
      "This page does not say “everyone must operate now”.",
    ]);
    assert.equal(cards.length, 0);
  });

  it("does not fold a true であり clause into the rejected claim", () => {
    const cards = extractMythFacts([
      "OCTで明らかな菲薄化があり視野がまだ比較的保たれているときは、降圧強化を医師と話し合う時期であり、「視力保存の保証」ではありません。",
      "潤滑剤の方向は医師が型と眼表面で議論し、「高いほど良い」ではありません。",
      "検査が敏感になった反映であり、病気が突然「爆発」した／個人の高リスクラベルではありません。",
      "方法は「インプラントバイパス」であり「レーザー造口」ではありません。",
    ]);
    const lines = cards.map((card) => card.myth);
    assert.equal(lines.some((line) => line.includes("OCT")), false);
    assert.equal(lines.some((line) => line.includes("医師が型")), false);
    assert.equal(lines.some((line) => line.includes("敏感")), false);
    assert.equal(lines.some((line) => line.includes("インプラント")), false);
    assert.ok(lines.some((line) => line.includes("視力保存の保証")));
    assert.ok(lines.some((line) => line.includes("高いほど良い")));
    assert.ok(lines.some((line) => line.includes("爆発")));
  });

  it("keeps the false self-judgement without the page’s emergency instruction", () => {
    const cards = extractMythFacts([
      "術後突然劇痛、視力急降或眼紅明顯惡化：同樣按急症處理，不要自行判斷「正常刺激」。",
    ]);
    assert.equal(cards.length, 1);
    assert.match(cards[0]!.myth, /自行判斷「正常刺激」/);
    assert.equal(cards[0]!.myth.includes("急症"), false);
  });

  it("does not treat a Japanese は continuation as a rejected myth", () => {
    const cards = extractMythFacts([
      "クリニック、ブランドフィルタ、サプリ、「矯正講座」は推介しません。",
      "進行とは、角膜曲率がさらに急になること——「まだ進行しているか」は連続した検査が必要で、感覚だけでは決められない。",
      "「全層孔はしばしば静かに止まらない」という教育方向を支えつつ、なお個人の時間割ではありません。",
      "要点：先天型の多くは薬で「治る」ものではない。",
    ]);
    assert.equal(cards.length, 1);
    assert.equal(cards[0]!.myth.startsWith("要点"), false);
    assert.match(cards[0]!.myth, /薬で「治る」/);
  });

  it("caps a page at four cards", () => {
    const sentences = [
      "不是「眼壓高才有病」。",
      "不是「一做完手術，睇野就一百分」。",
      "不是「白內障復發」。",
      "不是人人「少光暈」。",
      "不是「永久唔使戴眼鏡」。",
    ];
    assert.equal(extractMythFacts(sentences).length, 4);
  });
});

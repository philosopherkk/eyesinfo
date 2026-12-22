/**
 * Myth cards restate a belief the same page already rejects.
 * The quoted span alone is not the card: a disease name, mnemonic,
 * exam finding or emergency instruction stays off the card unless the
 * sentence already supplies the rest of the false claim.
 * Nothing here adds a medical fact that is not in that sentence.
 */

export type MythFact = { myth: string; fact: string };

const QUOTE_RE = /[「『]([^」』]{2,80})[」』]|[“"]([^”"]{2,80})[”"]/g;

/**
 * Markers that make the quoted words a belief on their own.
 * A disease name, mnemonic or emergency instruction has none of these.
 */
const CLAIM_VERB =
  /要|才|一定|必須|必须|等於|等于|＝|=|治愈|治癒|治す|治る|保證|保证|保証|人人|永久|失敗|失败|復發|复发|再生|再発|熟|ripe|cure|never|must|always|wait|hundred|grow|return|leave|follow-up|follow up|infection|bruise|reshape|pollen|everyone|一律|固定|診斷|诊断|毒素|替代|代替|比較|比较|最好|最重要|最有效|最も|明年|百日|睇唔到|自己好|溶|標準|标准|成功|眼壓高|眼压高|完熟|全熟|全矇|全盲|必ず|必ずしも|一百分|一百|百点|愈貴|越贵|愈好|越好|高いほど|ほど良い|愈早|越早|爆発|熟す/;

const EMERGENCY_LABEL =
  /^(?:自動|自动|automatically)?(?:立即)?(?:前往)?(?:急症室|急诊室|急症|救急)(?:室|外来)?$|^(?:直ちに)?救急(?:室|外来)?$|^A&E(?:\s*now)?$|^999$|^call\s*999$/i;

type AfterNeg = {
  bridge: string;
  complement: string;
  kind: "plain" | "not-necessarily" | "dewa";
};

function stripQuotes(s: string): string {
  return s.replace(/[「」『』“”"]/g, "").replace(/\s+/g, " ").trim();
}

function hasClaimVerb(text: string): boolean {
  return CLAIM_VERB.test(text);
}

function isBareLabel(quote: string): boolean {
  const bare = stripQuotes(quote).replace(/\s/g, "");
  if (!bare) return true;
  if (EMERGENCY_LABEL.test(bare)) return true;
  if (/^20-20-20$/.test(bare)) return true;
  if (/^T\s*徵$|^T征$|^Tsign$/i.test(bare)) return true;
  return !hasClaimVerb(quote);
}

function clausesOf(sentence: string): string[] {
  const parts: string[] = [];
  let buf = "";
  for (let i = 0; i < sentence.length; i++) {
    const ch = sentence[i] ?? "";
    buf += ch;
    const cjk = "。！？；\n".includes(ch);
    const bang = ch === "!" || ch === "?" || ch === ";";
    const prev = sentence[i - 1] ?? "";
    const next = sentence[i + 1];
    const enStop =
      ch === "." &&
      /[A-Za-z0-9"”'’]/.test(prev) &&
      (next === " " || next === undefined);
    if (cjk || bang || enStop) {
      const trimmed = buf.trim();
      if (trimmed) parts.push(trimmed);
      buf = "";
    }
  }
  const rest = buf.trim();
  if (rest) parts.push(rest);
  return parts;
}

function cleanSubject(raw: string): string {
  let t = raw.replace(/[—–\-：:\s]+$/g, "").replace(/^[，,、\s]+/g, "").replace(/^要点[：:]\s*/, "").trim();
  t = t.replace(/[，,、]+$/g, "").trim();
  if (!t) return "";
  if (t.length > 200) {
    const tail = t.slice(-200);
    const cut = tail.search(/[；;]/);
    t = (cut >= 0 ? tail.slice(cut + 1) : tail).trim();
  }
  if (/見專題|见专题|詳見|详见|本頁不|本页不|this page does not/i.test(t)) return "";
  return t;
}

/** Text after であり is the rejected half; the clause before it is the page’s true statement. */
function rejectedSide(before: string): string {
  const markers = ["であり", "先に扱い"];
  let cut = -1;
  let len = 0;
  for (const marker of markers) {
    const idx = before.lastIndexOf(marker);
    if (idx > cut) {
      cut = idx;
      len = marker.length;
    }
  }
  if (cut < 0) return before;
  return before.slice(cut + len).replace(/^[、，,\s]+/, "");
}

function claimPrefix(before: string, quote: string): string {
  const side = rejectedSide(before);
  if (
    hasClaimVerb(quote) &&
    (side.length > 40 || side !== before || /——|—/.test(side))
  ) {
    return "";
  }
  const seg = side.split(/[，,、；;]/).pop() ?? side;
  return seg
    .replace(/^であり/, "")
    .replace(/(?:——|—)+\s*$/, "")
    .replace(/^[（(]\s*/, "")
    .trim();
}

function matchAfter(afterRaw: string): AfterNeg | null {
  const after = afterRaw.replace(/^\s+/, "");
  if (/^(?:だけ|のみ)ではない/.test(after)) return null;
  if (/^不只|^不單|^不僅|^不仅|^不单/.test(after)) return null;
  if (/^not only\b/i.test(after)) return null;

  let m = after.match(
    /^(?:本身|自体)?(?:並|并|也|亦|就)?(並非|并非|並不是|并不是|不是|(?:is|are|was|were) not|isn't|isn’t|aren't|aren’t)\s*([^。！？；;\n]{0,48})/i,
  );
  if (m && !m[2]?.startsWith("同一") && !/^the same\b/i.test(m[2] ?? "")) {
    return { bridge: "", complement: (m[2] ?? "").trim(), kind: "plain" };
  }

  m = after.match(/^([^，。！？；、,：:\n]{1,8}?)(並不是|并不是|不是|并非|並非)([^，。！？；\n]{0,24})/);
  if (m && !/[屬属是為为在的並并]$/.test(m[1] ?? "") && !/^同一/.test(m[3] ?? "")) {
    return { bridge: m[1] ?? "", complement: (m[3] ?? "").trim(), kind: "plain" };
  }

  m = after.match(/^(?:並|并)?不一定([^，。！？；\n]{1,24})/);
  if (m) return { bridge: "", complement: (m[1] ?? "").trim(), kind: "not-necessarily" };

  if (/^こと(?:ではありません|ではない)/.test(after)) {
    return { bridge: "", complement: "", kind: "dewa" };
  }
  if (/^は/.test(after) && /(?:ではありません|ではない)/.test(after.slice(0, 24))) {
    return { bridge: "", complement: "", kind: "dewa" };
  }
  const held = after.match(
    /^(と(?!して)|が)?([^は。\n、，]{0,18}?)(?:もの|こと)?(?:ではありません|ではない)/,
  );
  if (held && !/であり/.test(held[2] ?? "")) {
    const bridge = `${held[1] ?? ""}${held[2] ?? ""}`.replace(/^[の]+|[の]+$/g, "").trim();
    return { bridge, complement: "", kind: "dewa" };
  }
  if (/(?:ではありません|ではない)/.test(after.slice(0, 12))) {
    return { bridge: "", complement: "", kind: "dewa" };
  }
  return null;
}

function tailAfter(after: string): string {
  const m = after.match(/^(的[^，。！？；\n]{1,8}|才[^，。！？；\n]{1,8}| for [^.]{1,32})/);
  return m ? (m[1] ?? "").trim() : "";
}

function joiner(subject: string): string {
  return /[\u3400-\u9fff]/.test(subject) ? "是" : " is ";
}

function glue(text: string): string {
  return text
    .replace(/([A-Za-z0-9])([“"「『])/g, "$1 $2")
    .replace(/([”"」』])([A-Za-z0-9])/g, "$1 $2")
    .replace(/\s+/g, " ")
    .trim();
}

function stillNegated(text: string): boolean {
  return /不是|並非|并非|并不是|並不是|\bis not\b|\bare not\b|\bdo not\b|\bdon't\b|\bdon’t\b|ではない|ではありません|不能等|不要|勿當|勿当|唔好當|唔好当/.test(
    text,
  );
}

function accept(myth: string, quote: string): string | null {
  const text = glue(myth).replace(/^要点[：:]\s*/, "");
  if (!text || stillNegated(text)) return null;
  const bare = stripQuotes(text).replace(/\s/g, "");
  if (!bare) return null;
  if (EMERGENCY_LABEL.test(bare) || /^20-20-20$/.test(bare)) return null;
  if (/^(?:cure|治す|治る)$/i.test(bare)) return null;
  if (isBareLabel(quote) && normLoose(text) === normLoose(quote)) return null;
  if (bare.length < 8 && !(hasClaimVerb(text) && bare.length >= 4)) return null;
  return text;
}

function normLoose(s: string): string {
  return stripQuotes(s).replace(/\s/g, "");
}

function fromDoNot(word: string, gap: string, quote: string, raw: string): string | null {
  if (!/^do not|^don't|^don’t/i.test(word)) return null;
  const as = gap.match(/^(?:dismiss|treat|assume|call)\s+(.+?)\s+as\s*$/i);
  if (as?.[1]) {
    const object = as[1];
    const verb = /^(?:it|this|that|them)$/i.test(object) ? "is" : "are";
    return accept(`${object} ${verb} ${raw}`, quote);
  }
  if (!isBareLabel(quote)) return accept(raw, quote);
  return null;
}

function fromTreatAs(subject: string, raw: string, quote: string, clause: string): string | null {
  const who = cleanSubject(subject);
  if (!who || stillNegated(who)) return null;
  const flip = /當/.test(clause) ? "，仍可當作" : "，仍可当作";
  return accept(`${who}${flip}${raw}`, quote);
}

function lastNegation(before: string): { word: string; gap: string; subject: string } | null {
  const wordRe =
    /(不要自行判斷|不要自行判断|不要當|不要当|唔好當|唔好当|勿當|勿当|不能等|(?:is|are|was|were) not|isn't|isn’t|aren't|aren’t|do not|don't|don’t|並不是|并不是|並非|并非|不是)/gi;
  let found: { word: string; index: number } | null = null;
  for (const match of before.matchAll(wordRe)) {
    if (match.index === undefined) continue;
    const gap = before.slice(match.index + match[0].length);
    if (gap.length > 24 || /[「『“"，。；;、！!？?\n]/.test(gap)) continue;
    found = { word: match[0], index: match.index };
  }
  if (!found) return null;
  return {
    word: found.word,
    gap: before.slice(found.index + found.word.length).trim(),
    subject: before.slice(0, found.index),
  };
}

function considerQuote(clause: string, quote: string, raw: string, index: number): string | null {
  const before = clause.slice(0, index);
  const after = clause.slice(index + raw.length);

  if (/(?:見|见)(?:專題|专题)?\s*$/.test(before)) return null;
  if (/(?:專題|专题|詳見|详见)\s*$/.test(before)) return null;
  if (/(?:called|described as)\s*$/i.test(before)) return null;
  if (/[＝=]\s*$/.test(before)) return null;
  if (/^而不是|^而非|^ではなく|^であり/.test(after.replace(/^\s+/, ""))) return null;
  if (/(?:言う|と呼|称为|稱為)\s*$/.test(before)) return null;
  if (/本頁|本页|この頁|このページ|this page/i.test(before)) return null;

  const eq = after.match(
    /^[＝=]\s*([「『“"][^」』”"]+[」』”"])(?:ではありません|ではない|不是|并非|並非)/,
  );
  if (eq) {
    const equation = `${raw}＝${eq[1]}`;
    return accept(equation, quote);
  }

  const afterNeg = matchAfter(after);
  if (afterNeg && EMERGENCY_LABEL.test(normLoose(quote))) {
    const who = cleanSubject(before);
    if (who && !stillNegated(who)) {
      const link =
        /[、，]\s*$/.test(before) || /(?:に|automatically)$/i.test(who) ? "" : joiner(who);
      return accept(`${who}${link}${raw}`, quote);
    }
  }

  if (/^と(?:せず|しない)/.test(after.replace(/^\s+/, ""))) {
    const who = cleanSubject(before);
    if (!who || stillNegated(who)) return null;
    return accept(`${who}${raw}`, quote);
  }

  if (afterNeg && !/[與与和跟]$/.test(before.trim())) {
    const side = rejectedSide(before);
    const prefix = isBareLabel(quote) ? cleanSubject(side) : claimPrefix(before, quote);
    if (isBareLabel(quote) && (!prefix || stillNegated(prefix))) return null;
    if (afterNeg.kind === "not-necessarily") {
      return accept(`${prefix}${raw}一定${afterNeg.complement}`, quote);
    }
    if (afterNeg.kind === "dewa") {
      return accept(`${prefix}${raw}${afterNeg.bridge}`, quote);
    }
    if (afterNeg.bridge) {
      const complement = afterNeg.complement.replace(/[。！？；].*$/, "").trim();
      return accept(`${prefix}${raw}${afterNeg.bridge}是${complement}`, quote);
    }
    const tail = tailAfter(after);
    return accept(`${prefix}${raw}${tail}`, quote);
  }

  const found = lastNegation(before);
  if (!found) return null;
  const word = found.word;
  const gap = found.gap;
  const subject = found.subject;
  if (/而$/.test(subject.trim()) && isBareLabel(quote)) return null;
  if (/見|见|專題|专题/.test(gap)) return null;

  const treated = fromDoNot(word, gap, quote, raw);
  if (treated) return treated;
  if (/^do not|^don't|^don’t/i.test(word)) return null;

  if (/當$|当$/.test(word)) {
    return fromTreatAs(subject, raw, quote, clause);
  }
  if (word === "不要自行判斷" || word === "不要自行判断") {
    const who = cleanSubject(subject)
      .replace(/同樣按急症處理[，,]?\s*$/, "")
      .replace(/同样按急症处理[，,]?\s*$/, "");
    if (stillNegated(who)) return null;
    const head = who ? `${who}，` : "";
    const judge = clause.includes("判断") && !clause.includes("判斷") ? "自行判断" : "自行判斷";
    return accept(`${head}${judge}${gap}${raw}`, quote);
  }
  if (word === "不能等") {
    return accept(`等${gap}${raw}${tailAfter(after)}`, quote);
  }

  if (/^(?:is|are|was|were) not$|^isn['’]t$|^aren['’]t$/i.test(word)) {
    const who = cleanSubject(subject);
    if (who && !stillNegated(who)) {
      const verb = /^(?:are|were) not$|^aren['’]t$/i.test(word) ? "are" : "is";
      const mid = gap ? `${gap} ` : "";
      return accept(`${who} ${verb} ${mid}${raw}`, quote);
    }
  }

  const core = `${gap}${raw}${tailAfter(after)}`;
  if (EMERGENCY_LABEL.test(normLoose(quote))) {
    const who = cleanSubject(subject);
    if (!who || stillNegated(who)) return null;
    return accept(`${who}${joiner(who)}${core}`, quote);
  }
  if (!isBareLabel(quote) || hasClaimVerb(core) || (gap.length > 0 && normLoose(core).length >= 4)) {
    return accept(core, quote);
  }
  const who = cleanSubject(subject);
  if (!who || stillNegated(who)) return null;
  return accept(`${who}${joiner(who)}${core}`, quote);
}

function mythsInSentence(sentence: string): string[] {
  const out: string[] = [];
  for (const clause of clausesOf(sentence)) {
    QUOTE_RE.lastIndex = 0;
    for (const match of clause.matchAll(QUOTE_RE)) {
      const quote = (match[1] ?? match[2] ?? "").trim();
      const raw = match[0];
      if (!quote || match.index === undefined) continue;
      const myth = considerQuote(clause, quote, raw, match.index);
      if (myth) out.push(myth);
    }
  }
  return out;
}

function norm(s: string): string {
  return stripQuotes(s).replace(/[，,。．.、；;：:「」『』“”"\s]/g, "");
}

function shareStem(a: string, b: string): boolean {
  const short = a.length <= b.length ? a : b;
  const long = a.length <= b.length ? b : a;
  if (short.length < 4) return short.length >= 2 && long.includes(short);
  for (let i = 0; i + 4 <= short.length; i++) {
    if (long.includes(short.slice(i, i + 4))) return true;
  }
  return false;
}

function factsOverlap(a: string, b: string): boolean {
  if (a === b) return true;
  const short = a.length < b.length ? a : b;
  const long = a.length < b.length ? b : a;
  const n = 18;
  if (short.length < n) return false;
  for (let i = 0; i + n <= short.length; i++) {
    if (long.includes(short.slice(i, i + n))) return true;
  }
  return false;
}

function dedupe(cards: MythFact[]): MythFact[] {
  const kept: MythFact[] = [];
  for (const card of cards) {
    const key = norm(card.myth);
    if (!key) continue;
    const dup = kept.findIndex((prev) => {
      const prevKey = norm(prev.myth);
      if (!prevKey) return false;
      const loose = (s: string) => s.replace(/[個个]/g, "");
      if (
        prevKey === key ||
        prevKey.includes(key) ||
        key.includes(prevKey) ||
        loose(prevKey).includes(loose(key)) ||
        loose(key).includes(loose(prevKey))
      ) {
        return true;
      }
      if (prev.fact === card.fact) return true;
      return factsOverlap(prev.fact, card.fact) && shareStem(prevKey, key);
    });
    if (dup === -1) {
      kept.push(card);
      continue;
    }
    const prev = kept[dup];
    if (!prev) continue;
    if (norm(card.myth).length > norm(prev.myth).length) kept[dup] = card;
  }
  return kept;
}

/** At most four cards, in reading order, after duplicate claims collapse. */
export function extractMythFacts(sentences: string[]): MythFact[] {
  const cards: MythFact[] = [];
  for (const fact of sentences) {
    const trimmed = fact.trim();
    if (!trimmed) continue;
    for (const myth of mythsInSentence(trimmed)) {
      cards.push({ myth, fact: trimmed });
    }
  }
  return dedupe(cards).slice(0, 4);
}

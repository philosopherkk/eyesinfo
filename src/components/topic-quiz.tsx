import { useMemo, useState } from "react";
import { CheckCircle2, Info } from "lucide-react";
import { getTopic, type Block } from "@/data/topics";
import { hasTopicLocalePack, localizeTopic, useI18n } from "@/i18n";
import { toHans } from "@/i18n/hans";
import type { Locale } from "@/i18n/locale";
import { extractMythFacts } from "@/lib/myth-facts";

/** Everyday hub topics that carry the optional comprehension quiz. */
const QUIZ_TOPIC_IDS = [
  "d1",
  "d2",
  "d3",
  "d4",
  "d5",
  "d6",
  "d7",
  "d8",
  "d9",
  "d10",
] as const;

type QuizTopicId = (typeof QUIZ_TOPIC_IDS)[number];

type QuizChrome = {
  kicker: string;
  notice: string;
  fallbackNotice: string;
  fromKeyPoints: string;
  start: string;
  questionOf: string;
  mythPrompt: string;
  sectionPrompt: string;
  optMatches: string;
  optRejected: string;
  next: string;
  seeResult: string;
  retry: string;
  feedbackCorrect: string;
  feedbackIncorrect: string;
  feedbackSectionHint: string;
  correct: string;
  incorrect: string;
  score: string;
  explanation: string;
};

const CHROME_HANT: QuizChrome = {
  kicker: "學習小測驗",
  notice: "學習小測驗，並非醫療診斷",
  fallbackNotice:
    "本專題暫無完整英／日譯文，小測驗題目以繁體中文顯示（本站以繁體為準）。",
  fromKeyPoints: "題目只取材自本頁已覆核重點、段落與迷思澄清，不是新的醫學主張。",
  start: "開始小測驗",
  questionOf: "第 {n} 題，共 {total} 題",
  mythPrompt: "以下說法是否符合本頁重點？",
  sectionPrompt: "本頁以下這句內容，最切合哪一個部分？",
  optMatches: "與本頁重點相符",
  optRejected: "本頁已指出並非如此",
  next: "下一題",
  seeResult: "查看結果",
  retry: "再做一次",
  feedbackCorrect: "答對了——與本頁內容相符。",
  feedbackIncorrect: "沒關係，一起對照本頁已覆核原文：",
  feedbackSectionHint: "所屬部分：{section}",
  correct: "與本頁重點相符",
  incorrect: "請對照本頁重點",
  score: "答對 {score}／{total}",
  explanation: "本頁已覆核原文",
};

const CHROME: Record<Locale, QuizChrome> = {
  "zh-Hant": CHROME_HANT,
  "zh-Hans": {
    kicker: toHans(CHROME_HANT.kicker),
    notice: toHans(CHROME_HANT.notice),
    fallbackNotice: toHans(CHROME_HANT.fallbackNotice),
    fromKeyPoints: toHans(CHROME_HANT.fromKeyPoints),
    start: toHans(CHROME_HANT.start),
    questionOf: toHans(CHROME_HANT.questionOf),
    mythPrompt: toHans(CHROME_HANT.mythPrompt),
    sectionPrompt: toHans(CHROME_HANT.sectionPrompt),
    optMatches: toHans(CHROME_HANT.optMatches),
    optRejected: toHans(CHROME_HANT.optRejected),
    next: toHans(CHROME_HANT.next),
    seeResult: toHans(CHROME_HANT.seeResult),
    retry: toHans(CHROME_HANT.retry),
    feedbackCorrect: toHans(CHROME_HANT.feedbackCorrect),
    feedbackIncorrect: toHans(CHROME_HANT.feedbackIncorrect),
    feedbackSectionHint: toHans(CHROME_HANT.feedbackSectionHint),
    correct: toHans(CHROME_HANT.correct),
    incorrect: toHans(CHROME_HANT.incorrect),
    score: toHans(CHROME_HANT.score),
    explanation: toHans(CHROME_HANT.explanation),
  },
  en: {
    kicker: "Learning check",
    notice: "學習小測驗，並非醫療診斷 — a learning check, not a medical diagnosis",
    fallbackNotice:
      "This topic has no full English pack yet. Quiz lines stay in Traditional Chinese, the source language.",
    fromKeyPoints:
      "Every check comes strictly from this page’s own reviewed key points, sections, and myth notes — not a new medical claim.",
    start: "Start the learning check",
    questionOf: "Question {n} of {total}",
    mythPrompt: "Does this statement match what this page says?",
    sectionPrompt: "Which section of this page covers this reviewed point?",
    optMatches: "Matches this page",
    optRejected: "This page points out this is not true",
    next: "Next question",
    seeResult: "See result",
    retry: "Try again",
    feedbackCorrect: "Good match — this aligns with the page.",
    feedbackIncorrect: "No worries — compare with the reviewed line on this page:",
    feedbackSectionHint: "Section on this page: {section}",
    correct: "Matches this page",
    incorrect: "Compare with this page",
    score: "{score} of {total} match the page",
    explanation: "Reviewed sentence on this page",
  },
  ja: {
    kicker: "学習ミニテスト",
    notice: "學習小測驗，並非醫療診斷 — 学習用の確認であり、医療診断ではありません",
    fallbackNotice:
      "この解説にはまだ完全な日本語訳がありません。設問は正本の繁体字中国語で表示します。",
    fromKeyPoints:
      "設問はこの頁の確認済み要点・本文・誤解の整理のみから作られており、新しい医学的主張ではありません。",
    start: "ミニテストを始める",
    questionOf: "第 {n} 問／全 {total} 問",
    mythPrompt: "次の考え方は、この頁の内容と一致しますか？",
    sectionPrompt: "この頁の次の内容は、どの節にあたりますか？",
    optMatches: "この頁の内容と一致する",
    optRejected: "この頁ではそうではないと説明している",
    next: "次の問題",
    seeResult: "結果を見る",
    retry: "もう一度",
    feedbackCorrect: "正解です——この頁の内容と一致しています。",
    feedbackIncorrect: "大丈夫です。この頁の確認済み原文と照らし合わせてみましょう：",
    feedbackSectionHint: "該当する節：{section}",
    correct: "この頁の内容と一致します",
    incorrect: "この頁の内容と照らし合わせてください",
    score: "{total} 問中 {score} 問が一致",
    explanation: "この頁の確認済み原文",
  },
};

function chromeFor(locale: Locale): QuizChrome {
  switch (locale) {
    case "zh-Hant":
    case "zh-Hans":
    case "en":
    case "ja":
      return CHROME[locale];
    default: {
      const _never: never = locale;
      return _never;
    }
  }
}

function fill(template: string, vars: Record<string, string | number>): string {
  let out = template;
  for (const [key, value] of Object.entries(vars)) {
    out = out.replaceAll(`{${key}}`, String(value));
  }
  return out;
}

function isQuizTopicId(id: string): id is QuizTopicId {
  return (QUIZ_TOPIC_IDS as readonly string[]).includes(id);
}

function hashSeed(text: string): number {
  let h = 2166136261;
  for (let i = 0; i < text.length; i += 1) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function shuffleStable<T>(items: T[], seed: string): T[] {
  const next = items.slice();
  let state = hashSeed(seed) || 1;
  for (let i = next.length - 1; i > 0; i -= 1) {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    const j = state % (i + 1);
    const tmp = next[i];
    next[i] = next[j] as T;
    next[j] = tmp as T;
  }
  return next;
}

function splitSentences(text: string): string[] {
  const out: string[] = [];
  let buf = "";
  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i] ?? "";
    buf += ch;
    const cjkStop = "。！？\n".includes(ch);
    const prev = text[i - 1] ?? "";
    const next = text[i + 1];
    const enStop =
      (ch === "." || ch === "!" || ch === "?") &&
      /[A-Za-z0-9)"”'’]/.test(prev) &&
      (next === " " || next === undefined);
    if (cjkStop || enStop) {
      const trimmed = buf.trim();
      if (trimmed) out.push(trimmed);
      buf = "";
    }
  }
  const tail = buf.trim();
  if (tail) out.push(tail);
  return out;
}

function collectApprovedSentences(blocks: Block[], keyPoints: string[]): string[] {
  const sentences = [...keyPoints];
  for (const block of blocks) {
    if (block.type === "p" || block.type === "warn" || block.type === "note") {
      sentences.push(block.text);
    } else if (block.type === "ul" || block.type === "ol") {
      sentences.push(...block.items);
    }
  }
  return sentences;
}

type TopicSection = {
  heading: string;
  items: string[];
};

function isUsableQuizLine(line: string): boolean {
  const trimmed = line.trim();
  if (trimmed.length < 12) return false;
  if (/^(?:詳見|详见|見專題|见专题|See\s)/i.test(trimmed)) return false;
  return true;
}

function extractSections(blocks: Block[]): TopicSection[] {
  const sections: TopicSection[] = [];
  let current: TopicSection | null = null;
  for (const block of blocks) {
    if (block.type === "h") {
      current = { heading: block.text.trim(), items: [] };
      sections.push(current);
      continue;
    }
    if (!current) continue;
    if (block.type === "ul" || block.type === "ol") {
      for (const item of block.items) {
        const trimmed = item.trim();
        if (isUsableQuizLine(trimmed)) current.items.push(trimmed);
      }
    } else if (block.type === "warn" || block.type === "note") {
      const trimmed = block.text.trim();
      if (isUsableQuizLine(trimmed)) current.items.push(trimmed);
    } else if (block.type === "p") {
      for (const sent of splitSentences(block.text)) {
        if (isUsableQuizLine(sent)) current.items.push(sent);
      }
    }
  }
  return sections.filter((s) => s.heading.length > 0 && s.items.length > 0);
}

function pickReadableLine(items: string[], used: Set<string>): string | null {
  const candidates = items.filter((item) => !used.has(item));
  if (candidates.length === 0) return null;
  const concise = candidates.find((item) => item.length >= 16 && item.length <= 130);
  return concise ?? candidates[0] ?? null;
}

type QuizQuestion = {
  promptKey: string;
  kind: "myth" | "fact" | "section";
  prompt: string;
  statement: string;
  correct: string;
  options: string[];
  approvedSentence: string;
  sectionHint?: string;
};

function buildQuestions(topicId: string, locale: Locale, chrome: QuizChrome): QuizQuestion[] {
  const raw = getTopic(topicId);
  if (!raw) return [];
  const localized = localizeTopic(raw, locale);
  const keyPoints = localized.keyPoints ?? [];
  const allSentences = collectApprovedSentences(localized.blocks, keyPoints);
  const myths = extractMythFacts(allSentences);
  const sections = extractSections(localized.blocks);

  const questions: QuizQuestion[] = [];
  const usedSentences = new Set<string>();

  // 1) Myth vs. page fact (only from beliefs this page itself already rejects).
  const firstMyth = myths[0];
  if (firstMyth) {
    usedSentences.add(firstMyth.fact);
    questions.push({
      promptKey: `${topicId}-myth-0`,
      kind: "myth",
      prompt: chrome.mythPrompt,
      statement: firstMyth.myth,
      correct: chrome.optRejected,
      options: [chrome.optMatches, chrome.optRejected],
      approvedSentence: firstMyth.fact,
    });

    // Pair a rejected myth with an approved key point from the SAME topic so
    // the reader genuinely distinguishes true page statements from myths.
    const matchingKeyPoint =
      keyPoints.find((kp) => !usedSentences.has(kp) && !/999/.test(kp)) ??
      keyPoints.find((kp) => !usedSentences.has(kp));
    if (matchingKeyPoint) {
      usedSentences.add(matchingKeyPoint);
      questions.push({
        promptKey: `${topicId}-fact-0`,
        kind: "fact",
        prompt: chrome.mythPrompt,
        statement: matchingKeyPoint,
        correct: chrome.optMatches,
        options: [chrome.optMatches, chrome.optRejected],
        approvedSentence: matchingKeyPoint,
      });
    }
  }

  // 2) Same-topic section comprehension from this topic's own headings & blocks.
  if (sections.length >= 2) {
    const allHeadings = sections.map((s) => s.heading);
    let cursor = 0;
    let attempts = 0;
    while (questions.length < 3 && attempts < sections.length * 3) {
      const section = sections[cursor % sections.length]!;
      cursor += 1;
      attempts += 1;

      const line = pickReadableLine(section.items, usedSentences);
      if (!line) continue;
      usedSentences.add(line);

      const otherHeadings = allHeadings.filter((h) => h !== section.heading);
      const pickedOthers = shuffleStable(
        otherHeadings,
        `${topicId}:${locale}:sec:${questions.length}:${section.heading}`,
      ).slice(0, 2);
      const options = shuffleStable(
        [section.heading, ...pickedOthers],
        `${topicId}:${locale}:opt:${questions.length}`,
      );

      questions.push({
        promptKey: `${topicId}-sec-${questions.length}`,
        kind: "section",
        prompt: chrome.sectionPrompt,
        statement: line,
        correct: section.heading,
        options,
        approvedSentence: line,
        sectionHint: section.heading,
      });
    }
  }

  return shuffleStable(questions.slice(0, 3), `${topicId}:${locale}:order`);
}

export function TopicQuiz({ topicId }: { topicId: string }) {
  const { locale, legal } = useI18n();
  const chrome = chromeFor(locale);
  const packMissing = !hasTopicLocalePack(topicId, locale);
  const questions = useMemo(
    () => (isQuizTopicId(topicId) ? buildQuestions(topicId, locale, chrome) : []),
    [topicId, locale, chrome],
  );

  const [started, setStarted] = useState(false);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<(string | null)[]>([]);
  const [done, setDone] = useState(false);

  if (!isQuizTopicId(topicId) || questions.length < 2) return null;

  const total = questions.length;
  const question = questions[index];
  const currentAnswer = answers[index] ?? null;
  const answered = currentAnswer !== null;
  const isCurrentCorrect = Boolean(question && currentAnswer === question.correct);
  const score = questions.filter((q, i) => answers[i] === q.correct).length;

  function reset() {
    setStarted(false);
    setIndex(0);
    setAnswers([]);
    setDone(false);
  }

  function pickOption(option: string) {
    if (answered || !question) return;
    setAnswers((prev) => {
      const next = prev.slice();
      next[index] = option;
      return next;
    });
  }

  function goNext() {
    if (!answered) return;
    if (index >= total - 1) {
      setDone(true);
      return;
    }
    setIndex(index + 1);
  }

  return (
    <section
      className="topic-quiz no-print mt-5 rounded-lg border border-line bg-card px-3.5 py-3.5"
      aria-labelledby="topic-quiz-title"
    >
      <p className="text-[0.72rem] font-semibold tracking-[0.12em] text-steel">
        {chrome.kicker}
      </p>
      <h2
        id="topic-quiz-title"
        className="mt-1 text-[0.95rem] font-semibold tracking-tight text-navy"
      >
        {chrome.notice}
      </h2>
      {packMissing && (locale === "en" || locale === "ja") ? (
        <p className="mt-2 text-[0.8rem] leading-snug text-muted" role="status">
          {CHROME_HANT.fallbackNotice}
        </p>
      ) : null}
      {packMissing && (locale === "en" || locale === "ja") ? (
        <p className="mt-1 text-[0.78rem] leading-snug text-faint">{chrome.fallbackNotice}</p>
      ) : null}
      <p className="mt-2 text-[0.8rem] leading-relaxed text-muted">{chrome.fromKeyPoints}</p>
      <p className="mt-1 text-[0.72rem] leading-snug text-faint">{legal.notSubstitute}</p>

      {!started ? (
        <button
          type="button"
          className="mt-3 inline-flex min-h-11 items-center rounded-full bg-navy px-3.5 text-[0.8rem] font-semibold text-paper"
          onClick={() => setStarted(true)}
        >
          {chrome.start}
        </button>
      ) : null}

      {started && !done && question ? (
        <div className="mt-3">
          <p className="text-[0.75rem] font-semibold text-steel">
            {fill(chrome.questionOf, { n: index + 1, total })}
          </p>
          <p className="mt-1 text-[0.88rem] font-medium leading-relaxed text-ink">
            {question.prompt}
          </p>
          <blockquote className="mt-2 rounded-lg border border-line bg-paper/75 px-3 py-2.5 text-[0.88rem] leading-relaxed text-navy">
            {question.statement}
          </blockquote>

          <div className="mt-2.5 grid gap-2" role="radiogroup" aria-label={question.prompt}>
            {question.options.map((option) => {
              const selected = currentAnswer === option;
              const isCorrectOption = option === question.correct;
              let btnClass =
                "min-h-11 rounded-lg border px-3 py-2 text-left text-[0.84rem] leading-relaxed text-ink transition-colors";
              if (answered) {
                if (isCorrectOption) {
                  btnClass += " border-navy bg-iris/70 font-semibold text-navy";
                } else if (selected) {
                  btnClass += " border-steel bg-paper/80 text-muted";
                } else {
                  btnClass += " border-line/70 bg-paper/40 text-muted opacity-80";
                }
              } else {
                btnClass += " border-line bg-paper/70 hover:border-navy";
              }
              return (
                <button
                  key={option}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  disabled={answered}
                  className={btnClass}
                  onClick={() => pickOption(option)}
                >
                  {option}
                </button>
              );
            })}
          </div>

          {answered ? (
            <div
              role="status"
              aria-live="polite"
              className="mt-3 rounded-lg border border-line bg-iris/35 px-3 py-2.5 text-[0.84rem] leading-relaxed"
            >
              <p className="flex items-start gap-2 font-semibold text-navy">
                {isCurrentCorrect ? (
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-navy" aria-hidden />
                ) : (
                  <Info className="mt-0.5 size-4 shrink-0 text-steel" aria-hidden />
                )}
                <span>
                  {isCurrentCorrect ? chrome.feedbackCorrect : chrome.feedbackIncorrect}
                </span>
              </p>
              {question.sectionHint && !isCurrentCorrect ? (
                <p className="mt-1 text-[0.8rem] font-medium text-steel">
                  {fill(chrome.feedbackSectionHint, { section: question.sectionHint })}
                </p>
              ) : null}
              <p className="mt-1.5 text-[0.75rem] font-semibold text-steel">
                {chrome.explanation}
              </p>
              <p className="mt-0.5 text-ink">{question.approvedSentence}</p>
            </div>
          ) : null}

          <button
            type="button"
            className="mt-3 inline-flex min-h-11 items-center rounded-full bg-navy px-3.5 text-[0.8rem] font-semibold text-paper disabled:opacity-50"
            disabled={!answered}
            onClick={goNext}
          >
            {index >= total - 1 ? chrome.seeResult : chrome.next}
          </button>
        </div>
      ) : null}

      {done ? (
        <div className="mt-3 space-y-3">
          <p className="text-[0.9rem] font-semibold text-navy">
            {fill(chrome.score, { score, total })}
          </p>
          <ol className="space-y-2.5 pl-5 text-[0.84rem] leading-relaxed">
            {questions.map((item, i) => {
              const ok = answers[i] === item.correct;
              return (
                <li key={item.promptKey}>
                  <p className={ok ? "font-semibold text-navy" : "font-semibold text-steel"}>
                    {ok ? chrome.correct : chrome.incorrect}
                    {item.sectionHint ? `（${item.sectionHint}）` : ""}
                  </p>
                  <p className="mt-0.5 text-muted">
                    {chrome.explanation}：{item.approvedSentence}
                  </p>
                </li>
              );
            })}
          </ol>
          <button
            type="button"
            className="inline-flex min-h-11 items-center rounded-full border border-line bg-paper px-3.5 text-[0.8rem] font-semibold text-navy"
            onClick={reset}
          >
            {chrome.retry}
          </button>
        </div>
      ) : null}
    </section>
  );
}

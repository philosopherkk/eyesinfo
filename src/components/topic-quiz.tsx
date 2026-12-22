import { useMemo, useState } from "react";
import { getTopic } from "@/data/topics";
import { hasTopicLocalePack, localizeTopic, useI18n } from "@/i18n";
import { toHans } from "@/i18n/hans";
import type { Locale } from "@/i18n/locale";
import { buildTopicQuizQuestions } from "@/lib/topic-quiz-build";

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
  pickKey: string;
  pickMyth: string;
  mythLead: string;
  next: string;
  seeResult: string;
  retry: string;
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
  fromKeyPoints: "題目只重述本頁已覆核重點與原文，不是新的醫學主張。",
  start: "開始小測驗",
  questionOf: "第 {n} 題，共 {total} 題",
  pickKey: "請選出列於本頁重點的一句",
  pickMyth: "請選出本頁用來說明的原文",
  mythLead: "本頁提到的說法",
  next: "下一題",
  seeResult: "查看結果",
  retry: "再做一次",
  correct: "與本頁重點相符",
  incorrect: "請對照本頁重點",
  score: "答對 {score}／{total}",
  explanation: "本頁原文",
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
    pickKey: toHans(CHROME_HANT.pickKey),
    pickMyth: toHans(CHROME_HANT.pickMyth),
    mythLead: toHans(CHROME_HANT.mythLead),
    next: toHans(CHROME_HANT.next),
    seeResult: toHans(CHROME_HANT.seeResult),
    retry: toHans(CHROME_HANT.retry),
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
      "Questions only restate reviewed sentences on this page — not a new medical claim.",
    start: "Start the learning check",
    questionOf: "Question {n} of {total}",
    pickKey: "Choose the sentence that is listed in this page’s key points",
    pickMyth: "Choose this page’s own sentence for that point",
    mythLead: "A wording this page names",
    next: "Next question",
    seeResult: "See result",
    retry: "Try again",
    correct: "Matches this page’s key points",
    incorrect: "Please compare with this page’s key points",
    score: "{score} of {total} match the page",
    explanation: "Sentence on this page",
  },
  ja: {
    kicker: "学習ミニテスト",
    notice: "學習小測驗，並非醫療診斷 — 学習用の確認であり、医療診断ではありません",
    fallbackNotice:
      "この解説にはまだ完全な日本語訳がありません。設問は正本の繁体字中国語で表示します。",
    fromKeyPoints: "設問はこの頁の確認済み原文の確認であり、新しい医学的主張ではありません。",
    start: "ミニテストを始める",
    questionOf: "第 {n} 問／全 {total} 問",
    pickKey: "この頁の要点に挙がっている文を選んでください",
    pickMyth: "この頁がその点を説明する原文を選んでください",
    mythLead: "この頁が挙げた言い方",
    next: "次の問題",
    seeResult: "結果を見る",
    retry: "もう一度",
    correct: "この頁の要点と一致します",
    incorrect: "この頁の要点と照らし合わせてください",
    score: "{total} 問中 {score} 問が一致",
    explanation: "この頁の原文",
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

export function TopicQuiz({ topicId }: { topicId: string }) {
  const { locale, legal } = useI18n();
  const chrome = chromeFor(locale);
  const packMissing = !hasTopicLocalePack(topicId, locale);
  const questions = useMemo(() => {
    if (!isQuizTopicId(topicId)) return [];
    const raw = getTopic(topicId);
    if (!raw) return [];
    const loc = localizeTopic(raw, locale);
    return buildTopicQuizQuestions({
      topicId,
      locale,
      keyPoints: loc.keyPoints ?? [],
      blocks: loc.blocks,
    });
  }, [topicId, locale]);

  const [started, setStarted] = useState(false);
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [answers, setAnswers] = useState<(string | null)[]>([]);
  const [done, setDone] = useState(false);

  if (!isQuizTopicId(topicId) || questions.length === 0) return null;

  const total = questions.length;
  const question = questions[index];
  const score = answers.filter((answer, i) => answer === questions[i]?.correct).length;
  const revealed = Boolean(picked && question);

  function reset() {
    setStarted(false);
    setIndex(0);
    setPicked(null);
    setAnswers([]);
    setDone(false);
  }

  function choose(option: string) {
    if (picked || !question) return;
    setPicked(option);
    setAnswers((current) => {
      const next = current.slice();
      next[index] = option;
      return next;
    });
  }

  function goNext() {
    if (!picked) return;
    if (index >= questions.length - 1) {
      setDone(true);
      return;
    }
    setIndex(index + 1);
    setPicked(null);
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
          className="mt-3 inline-flex min-h-11 items-center rounded-full bg-brand px-3.5 text-[0.8rem] font-semibold text-paper"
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
          {question.myth ? (
            <p className="mt-1 text-[0.88rem] leading-relaxed text-ink">
              {chrome.mythLead}：{question.myth}
            </p>
          ) : null}
          <p className="mt-1 text-[0.88rem] leading-relaxed text-ink">
            {question.myth ? chrome.pickMyth : chrome.pickKey}
          </p>
          <div
            className="mt-2 grid gap-2"
            role="radiogroup"
            aria-label={question.myth ? chrome.pickMyth : chrome.pickKey}
          >
            {question.options.map((option) => {
              const selected = picked === option;
              return (
                <button
                  key={option}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  disabled={Boolean(picked)}
                  className={
                    selected
                      ? "min-h-11 rounded-lg border border-navy bg-iris/60 px-3 py-2 text-left text-[0.84rem] leading-relaxed text-ink"
                      : "min-h-11 rounded-lg border border-line bg-paper/70 px-3 py-2 text-left text-[0.84rem] leading-relaxed text-ink"
                  }
                  onClick={() => choose(option)}
                >
                  {option}
                </button>
              );
            })}
          </div>
          {revealed ? (
            <div className="mt-3 rounded-lg border border-line bg-paper/80 px-3 py-2" role="status">
              <p className="text-[0.84rem] font-semibold text-navy">
                {picked === question.correct ? chrome.correct : chrome.incorrect}
              </p>
              <p className="mt-1 text-[0.82rem] leading-relaxed text-ink">
                {chrome.explanation}：{question.correct}
              </p>
            </div>
          ) : null}
          <button
            type="button"
            className="mt-3 inline-flex min-h-11 items-center rounded-full bg-brand px-3.5 text-[0.8rem] font-semibold text-paper disabled:opacity-50"
            disabled={!picked}
            onClick={goNext}
          >
            {index >= questions.length - 1 ? chrome.seeResult : chrome.next}
          </button>
        </div>
      ) : null}

      {done ? (
        <div className="mt-3 space-y-3">
          <p className="text-[0.9rem] font-semibold text-navy">
            {fill(chrome.score, { score, total })}
          </p>
          <ol className="space-y-2 pl-5 text-[0.84rem] leading-relaxed">
            {questions.map((item, i) => {
              const ok = answers[i] === item.correct;
              return (
                <li key={item.promptKey}>
                  <p className="font-semibold text-navy">
                    {ok ? chrome.correct : chrome.incorrect}
                  </p>
                  <p className="mt-0.5 text-muted">
                    {chrome.explanation}：{item.correct}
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

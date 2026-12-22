import { useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { getTopic, topicCardTitle } from "@/data/topics";
import { TopicLogo } from "@/components/topic-logo";
import { LocaleHrefLink } from "@/components/locale-href";
import { localizeTopic, useI18n } from "@/i18n";
import { toHans } from "@/i18n/hans";
import type { Locale } from "@/i18n/locale";

/**
 * Daily facts are pointers into already-approved topic.keyPoints.
 * Never invent a medical sentence here — if a pack omits the bullet, skip it.
 */
const FACT_SOURCES: { topicId: string; pointIndex: number }[] = [
  { topicId: "d1", pointIndex: 0 },
  { topicId: "d2", pointIndex: 0 },
  { topicId: "d3", pointIndex: 0 },
  { topicId: "d4", pointIndex: 0 },
  { topicId: "d5", pointIndex: 0 },
  { topicId: "d6", pointIndex: 0 },
  { topicId: "d7", pointIndex: 0 },
  { topicId: "d8", pointIndex: 0 },
  { topicId: "d9", pointIndex: 0 },
  { topicId: "d10", pointIndex: 0 },
  { topicId: "t-presbyopia", pointIndex: 0 },
  { topicId: "t-myopia", pointIndex: 0 },
  { topicId: "t-bluelight", pointIndex: 0 },
  { topicId: "t-dry", pointIndex: 0 },
  { topicId: "d2", pointIndex: 1 },
  { topicId: "d5", pointIndex: 1 },
  { topicId: "d10", pointIndex: 2 },
];

type FactChrome = {
  kicker: string;
  fromKeyPoints: string;
  prev: string;
  next: string;
  counter: string;
  readTopic: string;
};

const CHROME_HANT: FactChrome = {
  kicker: "每日護眼一點",
  fromKeyPoints: "摘自已覆核專題重點，不是新的醫學主張。",
  prev: "上一則",
  next: "下一則",
  counter: "第 {n} / {total} 則",
  readTopic: "閱讀專題",
};

const CHROME: Record<Locale, FactChrome> = {
  "zh-Hant": CHROME_HANT,
  "zh-Hans": {
    kicker: toHans(CHROME_HANT.kicker),
    fromKeyPoints: toHans(CHROME_HANT.fromKeyPoints),
    prev: toHans(CHROME_HANT.prev),
    next: toHans(CHROME_HANT.next),
    counter: toHans(CHROME_HANT.counter),
    readTopic: toHans(CHROME_HANT.readTopic),
  },
  en: {
    kicker: "Daily eye fact",
    fromKeyPoints: "Taken from reviewed topic key points — not a new medical claim.",
    prev: "Previous fact",
    next: "Next fact",
    counter: "{n} / {total}",
    readTopic: "Read the topic",
  },
  ja: {
    kicker: "今日の目のポイント",
    fromKeyPoints: "確認済みの解説の要点から。新しい医学的主張ではありません。",
    prev: "前のポイント",
    next: "次のポイント",
    counter: "{n} / {total}",
    readTopic: "解説を読む",
  },
};

function chromeFor(locale: Locale): FactChrome {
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

function localDayNumber(date = new Date()): number {
  const start = Date.UTC(date.getFullYear(), 0, 0);
  const today = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
  return Math.floor((today - start) / 86_400_000);
}

type ResolvedFact = {
  topicId: string;
  categoryId: string;
  title: string;
  point: string;
};

function resolveFacts(locale: Locale): ResolvedFact[] {
  return FACT_SOURCES.flatMap((src) => {
    const topic = getTopic(src.topicId);
    if (!topic) return [];
    const loc = localizeTopic(topic, locale);
    const point = loc.keyPoints?.[src.pointIndex];
    if (!point) return [];
    return [
      {
        topicId: topic.id,
        categoryId: topic.category,
        title: topicCardTitle(loc.title, topic.id),
        point,
      },
    ];
  });
}

export function DailyEyeFact() {
  const { locale, legal, t } = useI18n();
  const chrome = chromeFor(locale);
  const facts = useMemo(() => resolveFacts(locale), [locale]);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (facts.length === 0) return;
    setIndex(localDayNumber() % facts.length);
  }, [facts.length]);

  if (facts.length === 0) return null;

  const total = facts.length;
  const current = ((index % total) + total) % total;
  const fact = facts[current];
  if (!fact) return null;

  return (
    <section
      className="home-fact-card mx-4 mb-3 sm:mb-4 layout-lg:mx-6"
      aria-labelledby="daily-eye-fact-title"
    >
      <div className="flex items-start gap-3">
        <TopicLogo
          topicId={fact.topicId}
          categoryId={fact.categoryId}
          size={48}
          className="mt-0.5 shrink-0"
        />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p
              id="daily-eye-fact-title"
              className="text-[0.72rem] font-semibold tracking-[0.12em] text-steel"
            >
              {chrome.kicker}
            </p>
            <p className="text-[0.72rem] font-semibold text-muted" aria-live="polite">
              {fill(chrome.counter, { n: current + 1, total })}
            </p>
          </div>
          <p className="mt-1 text-[0.95rem] font-semibold leading-snug text-navy">
            {fact.title}
          </p>
          <p
            className="mt-1.5 text-[0.88rem] leading-relaxed text-ink"
            aria-live="polite"
          >
            {fact.point}
          </p>
          <p className="mt-2 text-[0.72rem] leading-snug text-muted">
            {t("keyPointsTitle")} · {chrome.fromKeyPoints}
          </p>
          <p className="mt-1 text-[0.7rem] leading-snug text-faint">
            {legal.notSubstitute}
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <LocaleHrefLink
              path={`/t/${fact.topicId}`}
              className="inline-flex min-h-11 items-center gap-1 rounded-full bg-brand px-3.5 text-[0.8rem] font-semibold text-paper no-underline"
            >
              {chrome.readTopic}
              <ChevronRight className="size-4" aria-hidden />
            </LocaleHrefLink>
            {total > 1 ? (
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  className="no-print inline-flex min-h-11 items-center gap-1 rounded-full border border-line bg-card px-3.5 text-[0.8rem] font-semibold text-navy"
                  onClick={() =>
                    setIndex((value) => (value - 1 + total) % total)
                  }
                >
                  <ChevronLeft className="size-4" aria-hidden />
                  {chrome.prev}
                </button>
                <button
                  type="button"
                  className="no-print inline-flex min-h-11 items-center gap-1 rounded-full border border-line bg-card px-3.5 text-[0.8rem] font-semibold text-navy"
                  onClick={() => setIndex((value) => (value + 1) % total)}
                >
                  {chrome.next}
                  <ChevronRight className="size-4" aria-hidden />
                </button>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}

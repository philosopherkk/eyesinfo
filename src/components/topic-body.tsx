import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import type { Block } from "@/data/topics";
import { getTopic, TOPICS } from "@/data/topics";
import { TOOLS } from "@/data/tools";
import { EduLink } from "@/components/edu-link";
import { PalStairsSim } from "@/components/pal-stairs-sim";
import { ProcedureFrames } from "@/components/procedure-frames";
import { TopicQuiz } from "@/components/topic-quiz";
import { useI18n, localizeTopic } from "@/i18n";
import { toHans } from "@/i18n/hans";
import type { Locale } from "@/i18n/locale";
import { TOOL_TEXT } from "@/i18n/catalog";
import { resolveHeadingId } from "@/lib/topic-anchors";
import {
  buildMentionCatalog,
  linkifyFirstMentions,
  type MentionLink,
  type TextPart,
} from "@/lib/topic-mentions";

/** Heading `id` that mounts the progressive-lens stair simulator on `t-pal-stairs`. */
const PAL_STAIRS_SIM_HEADING_ID = "pal-stairs-sim";

function renderParts(parts: TextPart[]): ReactNode {
  return parts.map((part, i) =>
    part.type === "link" && part.href ? (
      <EduLink
        key={i}
        href={part.href}
        className="font-medium text-navy underline underline-offset-2"
      >
        {part.text}
      </EduLink>
    ) : (
      <span key={i}>{part.text}</span>
    ),
  );
}

/**
 * These five pages share TopicBody with every other topic. The desktop shell
 * is the wide article column; `max-w-prose` (65ch) stops the text early and
 * leaves the rest of that column empty, so each line looks left-bunched.
 * They use the full article width instead. Alignment stays `start` —
 * justifying Chinese opens gaps or shoves the last line left.
 */
const ARTICLE_MEASURE_TOPICS = new Set([
  "t-ivt-day",
  "t-chalazion-day",
  "t-barrier-laser",
  "t-yag-cap",
  "t-cataract-day",
  "t-pal-stairs",
]);

function linkText(
  text: string,
  mentions: MentionLink[],
  usedHrefs: Set<string>,
  selfHref?: string,
): ReactNode {
  return renderParts(linkifyFirstMentions(text, mentions, usedHrefs, selfHref));
}

type BodyChrome = {
  progress: string;
  warnKicker: string;
  noteKicker: string;
  mythTitle: string;
  mythLabel: string;
  factLabel: string;
  mythSource: string;
};

const BODY_CHROME_HANT: BodyChrome = {
  progress: "閱讀進度",
  warnKicker: "注意",
  noteKicker: "說明",
  mythTitle: "迷思與事實",
  mythLabel: "迷思（頁內已點名）",
  factLabel: "事實（本頁已覆核原文）",
  mythSource: "只摘錄本頁已出現的引號說法與對應原文，不是新的醫學主張。",
};

const BODY_CHROME: Record<Locale, BodyChrome> = {
  "zh-Hant": BODY_CHROME_HANT,
  "zh-Hans": {
    progress: toHans(BODY_CHROME_HANT.progress),
    warnKicker: toHans(BODY_CHROME_HANT.warnKicker),
    noteKicker: toHans(BODY_CHROME_HANT.noteKicker),
    mythTitle: toHans("迷思與事實"),
    mythLabel: toHans("迷思（頁內已點名）"),
    factLabel: toHans("事實（本頁已覆核原文）"),
    mythSource: toHans(BODY_CHROME_HANT.mythSource),
  },
  en: {
    progress: "Reading progress",
    warnKicker: "Caution",
    noteKicker: "Note",
    mythTitle: "Myth and fact",
    mythLabel: "Myth (phrase named on this page)",
    factLabel: "Fact (reviewed sentence on this page)",
    mythSource:
      "Quoted phrases and matching sentences are taken only from this page — not a new medical claim.",
  },
  ja: {
    progress: "読了の進み",
    warnKicker: "注意",
    noteKicker: "説明",
    mythTitle: "誤解と事実",
    mythLabel: "誤解（この頁が挙げた言い方）",
    factLabel: "事実（この頁の確認済み原文）",
    mythSource: "引用と対応する原文はこの頁からのみ取り、新しい医学的主張ではありません。",
  },
};

function bodyChromeFor(locale: Locale): BodyChrome {
  switch (locale) {
    case "zh-Hant":
    case "zh-Hans":
    case "en":
    case "ja":
      return BODY_CHROME[locale];
    default: {
      const _never: never = locale;
      return _never;
    }
  }
}

type MythFact = { myth: string; fact: string };

/**
 * Only quotes that sit next to a correction already written on the page.
 * Loose “any quote in a negated sentence” would pick up labels such as 「正常」.
 */
const MYTH_PATTERNS: RegExp[] = [
  /(?:不是|並非|並不是|不能等|不要當|勿當|不要自行判斷|唔好當|并非)[^「『“"]{0,20}[「『“"]([^」』”"]{2,48})[」』”"]/g,
  /[「『“"]([^」』”"]{2,48})[」』”"][^。．.!！？?]{0,10}(?:並非|不是|并非|ではありません|ではない)/g,
  /\bnot(?:\s+a|\s+to)?\s+[“"]([^”"]{2,48})[”"]/gi,
  /[“"]([^”"]{2,48})[”"]\s+is not\b/gi,
  /\bas\s+[“"]([^”"]{2,48})[”"]/gi,
  /「([^」]{2,48})」ことではありません/g,
];

function collectApprovedSentences(
  blocks: Block[],
  keyPoints: string[],
): string[] {
  const sentences = [...keyPoints];
  for (const block of blocks) {
    if (block.type === "p" || block.type === "warn" || block.type === "note") {
      sentences.push(block.text);
    }
    if (block.type === "ul" || block.type === "ol") {
      sentences.push(...block.items);
    }
  }
  return sentences;
}

/** Myth cards only reuse quoted phrases that already appear with a correction on this page. */
function extractMythFacts(sentences: string[]): MythFact[] {
  const cards: MythFact[] = [];
  const seenMyth = new Set<string>();
  for (const fact of sentences) {
    for (const pattern of MYTH_PATTERNS) {
      pattern.lastIndex = 0;
      let match: RegExpExecArray | null;
      while ((match = pattern.exec(fact))) {
        const myth = match[1]?.trim();
        if (!myth) continue;
        const key = myth.toLowerCase();
        if (seenMyth.has(key)) continue;
        seenMyth.add(key);
        cards.push({ myth, fact });
        if (cards.length >= 4) return cards;
      }
    }
  }
  return cards;
}

function ReadingProgressBar({
  target,
  label,
}: {
  target: HTMLElement | null;
  label: string;
}) {
  const [pct, setPct] = useState(0);
  const [headerH, setHeaderH] = useState(0);

  useEffect(() => {
    const header = document.querySelector("header");
    const measureHeader = () => {
      setHeaderH(header?.getBoundingClientRect().height ?? 0);
    };
    measureHeader();

    const update = () => {
      if (!target) {
        setPct(0);
        return;
      }
      const rect = target.getBoundingClientRect();
      const view = window.innerHeight;
      if (rect.height <= view) {
        setPct(rect.bottom <= view ? 100 : 0);
        return;
      }
      const traveled = Math.min(Math.max(-rect.top, 0), rect.height - view);
      setPct(Math.round((traveled / (rect.height - view)) * 100));
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    window.addEventListener("resize", measureHeader);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      window.removeEventListener("resize", measureHeader);
    };
  }, [target]);

  return (
    <div
      className="topic-read-progress no-print"
      style={{ top: headerH }}
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={pct}
    >
      <div className="topic-read-progress-fill" style={{ width: `${pct}%` }} />
    </div>
  );
}

function MythFactCards({
  cards,
  chrome,
}: {
  cards: MythFact[];
  chrome: BodyChrome;
}) {
  if (cards.length === 0) return null;
  return (
    <section className="topic-myth-list" aria-labelledby="topic-myth-title">
      <h2
        id="topic-myth-title"
        className="text-[0.95rem] font-semibold tracking-tight text-navy layout-lg:text-[1.05rem]"
      >
        {chrome.mythTitle}
      </h2>
      <p className="mt-1 text-[0.78rem] leading-snug text-muted">{chrome.mythSource}</p>
      <div className="mt-2 space-y-2">
        {cards.map((card) => (
          <details key={`${card.myth}-${card.fact}`} className="topic-myth-card">
            <summary className="topic-myth-summary">
              <span className="topic-myth-kicker">{chrome.mythLabel}</span>
              <span className="mt-0.5 block text-[0.88rem] font-semibold leading-snug text-navy">
                {card.myth}
              </span>
            </summary>
            <div className="topic-myth-fact">
              <p className="topic-fact-kicker">{chrome.factLabel}</p>
              <p className="mt-1 text-[0.88rem] leading-relaxed text-ink">{card.fact}</p>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}

export function TopicBody({
  blocks,
  topicId,
}: {
  blocks: Block[];
  /** Current topic id — skips self-links and seeds localized mention titles. */
  topicId?: string;
}) {
  const { locale } = useI18n();
  const chrome = bodyChromeFor(locale);
  const articleRef = useRef<HTMLDivElement>(null);
  const [articleEl, setArticleEl] = useState<HTMLDivElement | null>(null);

  useEffect(() => {
    setArticleEl(articleRef.current);
  }, [topicId, blocks]);

  const mentions = useMemo(() => {
    const topicTitles = TOPICS.map((t) => {
      const loc = localizeTopic(t, locale);
      return { id: t.id, title: loc.title };
    });
    const toolPack = TOOL_TEXT[locale] ?? TOOL_TEXT["zh-Hant"];
    const toolTitles = TOOLS.map((t) => ({
      href: t.href,
      title: toolPack[t.id]?.title ?? t.title,
    }));
    const catalog = buildMentionCatalog({
      topicTitles,
      toolTitles,
      selfTopicId: topicId,
    });
    // Body copy is OpenCC-converted for zh-Hans; keep phrase matching in sync.
    if (locale === "zh-Hans") {
      return catalog.map((m) => ({ ...m, phrase: toHans(m.phrase) }));
    }
    return catalog;
  }, [locale, topicId]);

  const selfHref = topicId ? `/t/${topicId}` : undefined;

  const localized = useMemo(() => {
    if (!topicId) return null;
    const raw = getTopic(topicId);
    return raw ? localizeTopic(raw, locale) : null;
  }, [locale, topicId]);

  const mythCards = useMemo(
    () =>
      extractMythFacts(
        collectApprovedSentences(blocks, localized?.keyPoints ?? []),
      ),
    [blocks, localized],
  );

  const nodes = useMemo(() => {
    const usedHrefs = new Set<string>();
    const usedHeadingIds = new Set<string>();
    const rich = (text: string) =>
      linkText(text, mentions, usedHrefs, selfHref);

    return blocks.map((block, i) => {
      if (block.type === "h") {
        const id = resolveHeadingId(block.text, block.id, usedHeadingIds);
        const heading = (
          <h2
            id={id}
            className="scroll-mt-20 pt-1 text-[0.95rem] font-semibold tracking-tight text-navy layout-lg:text-[1.05rem]"
          >
            {block.text}
          </h2>
        );
        if (
          topicId === "t-pal-stairs" &&
          block.id === PAL_STAIRS_SIM_HEADING_ID
        ) {
          return (
            <div key={i} className="space-y-4">
              {heading}
              <PalStairsSim />
            </div>
          );
        }
        return (
          <h2
            key={i}
            id={id}
            className="scroll-mt-20 pt-1 text-[0.95rem] font-semibold tracking-tight text-navy layout-lg:text-[1.05rem]"
          >
            {block.text}
          </h2>
        );
      }
      if (block.type === "p") {
        return (
          <p key={i} className="text-[0.95rem] leading-relaxed text-ink layout-lg:text-[1rem]">
            {rich(block.text)}
          </p>
        );
      }
      if (block.type === "warn") {
        return (
          <div key={i} className="topic-callout topic-callout-warn">
            <p className="topic-callout-kicker">{chrome.warnKicker}</p>
            <div className="text-[0.9rem] leading-relaxed">{rich(block.text)}</div>
          </div>
        );
      }
      if (block.type === "note") {
        return (
          <div key={i} className="topic-callout topic-callout-note">
            <p className="topic-callout-kicker">{chrome.noteKicker}</p>
            <div className="text-[0.88rem] leading-relaxed">{rich(block.text)}</div>
          </div>
        );
      }
      if (block.type === "frames") {
        return <ProcedureFrames key={i} frames={block.frames} />;
      }
      if (block.type === "ul" || block.type === "ol") {
        const Tag = block.type;
        return (
          <Tag
            key={i}
            className={
              block.type === "ol"
                ? "list-decimal space-y-1.5 pl-5 text-[0.92rem] leading-relaxed"
                : "list-disc space-y-1.5 pl-5 text-[0.92rem] leading-relaxed"
            }
          >
            {block.items.map((item, j) => (
              <li key={j}>{rich(item)}</li>
            ))}
          </Tag>
        );
      }
      if (block.type !== "table") return null;
      const [head, ...rows] = block.rows;
      return (
        <div key={i} className="overflow-x-auto rounded-lg border border-line">
          <table className="w-full min-w-[18rem] border-collapse text-left text-[0.8rem]">
            {head ? (
              <thead>
                <tr className="bg-navy text-paper">
                  {head.map((cell, j) => (
                    <th key={j} className="px-2.5 py-2 font-semibold">
                      {cell}
                    </th>
                  ))}
                </tr>
              </thead>
            ) : null}
            <tbody>
              {rows.map((row, r) => (
                <tr
                  key={r}
                  className={r % 2 === 0 ? "bg-card" : "bg-paper/70"}
                >
                  {row.map((cell, c) => (
                    <td
                      key={c}
                      className="border-t border-line px-2.5 py-2 align-top leading-snug"
                    >
                      {rich(cell)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    });
  }, [blocks, chrome.noteKicker, chrome.warnKicker, mentions, selfHref, topicId]);

  const articleMeasure = topicId ? ARTICLE_MEASURE_TOPICS.has(topicId) : false;

  return (
    <div
      ref={articleRef}
      className={
        articleMeasure
          ? "proc-measure w-full min-w-0 max-w-none space-y-4 text-start"
          : "max-w-prose space-y-4"
      }
    >
      <ReadingProgressBar target={articleEl} label={chrome.progress} />
      {nodes}
      <MythFactCards cards={mythCards} chrome={chrome} />
      {topicId ? <TopicQuiz topicId={topicId} /> : null}
    </div>
  );
}

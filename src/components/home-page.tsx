import { useEffect, useState } from "react";
import { useRouterState } from "@tanstack/react-router";
import { ChevronRight, Download } from "lucide-react";
import {
  CATEGORIES,
  getTopic,
  topicCardTitle,
  topicsByCategory,
  TOPICS,
  type CategoryId,
  type Topic,
} from "@/data/topics";
import { TOOLS, type ToolId } from "@/data/tools";
import { FontControl } from "@/components/font-control";
import { ThemeControl } from "@/components/theme-control";
import { LayoutControl } from "@/components/layout-control";
import { LangSwitch } from "@/components/lang-switch";
import { TopicRow } from "@/components/topic-row";
import { TopicLogo } from "@/components/topic-logo";
import { DailyEyeFact } from "@/components/daily-eye-fact";
import { EmergencyShell } from "@/components/emergency-shell";
import { LocaleHrefLink, SpaHref } from "@/components/locale-href";
import { editorialBits, localizeTopic, useI18n, TOOL_TEXT } from "@/i18n";
import { toHans } from "@/i18n/hans";
import type { UiKey } from "@/i18n/ui";
import { CONTENT_VERSION } from "@/lib/site";
import { hrefWithLang } from "@/lib/locale-path";
import type { Locale } from "@/i18n/locale";
import {
  ANATOMY_RELATED,
  type AnatomyHomeBranchId,
} from "@/data/anatomy-related";

/** Shown on their own pages, not as front-page leaflets. */
const FRONT_PAGE_OMIT = new Set([
  "t-optic-neuritis",
  "t-corneal-transplant",
  "t-nystagmus",
  "t-ocular-tumours",
]);

const HOME_TOOLS = TOOLS.filter((t) => t.home);

const CAT_TITLE: Record<string, UiKey> = {
  lens: "cat_lens",
  lid: "cat_lid",
  glaucoma: "cat_glaucoma",
  retina: "cat_retina",
  surface: "cat_surface",
  macula: "cat_macula",
};
const CAT_SUB: Record<string, UiKey> = {
  lens: "cat_lens_sub",
  lid: "cat_lid_sub",
  glaucoma: "cat_glaucoma_sub",
  retina: "cat_retina_sub",
  surface: "cat_surface_sub",
  macula: "cat_macula_sub",
};

/** Home strip hubs: CATEGORIES + anatomy chooser /c/macula (not a CategoryId). */
const HOME_CATEGORY_HUBS: { id: string }[] = [
  ...CATEGORIES.map((c) => ({ id: c.id })),
  { id: "macula" },
];

/** Everyday leaflets only — omitted acute pages stay off the front page. */
const QUICK_PICK_IDS = [
  "d2",
  "d3",
  "d7",
  "d8",
  "d5",
  "d1",
  "d9",
  "d10",
  "t-myopia",
  "t-presbyopia",
  "t-bluelight",
  "t-allergy-hk",
] as const;

type HomeChrome = {
  quickPicks: string;
  topicCount: string;
  expandTopics: string;
  collapseTopics: string;
  expandShort: string;
  collapseShort: string;
};

const HOME_CHROME_HANT: HomeChrome = {
  quickPicks: "快速找專題",
  topicCount: "{n} 則",
  expandTopics: "展開「{title}」專題列表",
  collapseTopics: "收合「{title}」專題列表",
  expandShort: "展開",
  collapseShort: "收合",
};

function homeChrome(locale: Locale): HomeChrome {
  switch (locale) {
    case "zh-Hant":
      return HOME_CHROME_HANT;
    case "zh-Hans":
      return {
        quickPicks: toHans(HOME_CHROME_HANT.quickPicks),
        topicCount: toHans(HOME_CHROME_HANT.topicCount),
        expandTopics: toHans(HOME_CHROME_HANT.expandTopics),
        collapseTopics: toHans(HOME_CHROME_HANT.collapseTopics),
        expandShort: toHans(HOME_CHROME_HANT.expandShort),
        collapseShort: toHans(HOME_CHROME_HANT.collapseShort),
      };
    case "en":
      return {
        quickPicks: "Quick topic picks",
        topicCount: "{n} topics",
        expandTopics: "Expand the {title} topic list",
        collapseTopics: "Collapse the {title} topic list",
        expandShort: "Expand",
        collapseShort: "Collapse",
      };
    case "ja":
      return {
        quickPicks: "解説をすぐ探す",
        topicCount: "{n} 件",
        expandTopics: "「{title}」の解説一覧を開く",
        collapseTopics: "「{title}」の解説一覧を閉じる",
        expandShort: "開く",
        collapseShort: "閉じる",
      };
    default: {
      const _never: never = locale;
      return _never;
    }
  }
}

function fillHome(template: string, vars: Record<string, string | number>): string {
  let out = template;
  for (const [key, value] of Object.entries(vars)) {
    out = out.replaceAll(`{${key}}`, String(value));
  }
  return out;
}

export function HomePage() {
  const featured = TOPICS.filter((t) => t.featured);
  const { t, locale } = useI18n();
  const tools = TOOL_TEXT[locale];
  const chrome = homeChrome(locale);
  const [openBranch, setOpenBranch] = useState<AnatomyHomeBranchId | null>(null);
  const hash = useRouterState({ select: (s) => s.location.hash });

  useEffect(() => {
    if (hash.replace(/^#/, "") !== "home-topics") return;
    document.getElementById("home-topics")?.scrollIntoView({ block: "start" });
  }, [hash]);

  useEffect(() => {
    if (!openBranch) return;
    document.getElementById(`anatomy-branch-${openBranch}`)?.scrollIntoView({
      block: "nearest",
    });
  }, [openBranch]);

  return (
    <div>
      <section className="px-4 pb-3 pt-4 sm:pb-4 sm:pt-5 layout-lg:px-6">
        <p className="text-[0.75rem] font-semibold tracking-[0.14em] text-steel">
          {t("homeKicker")}
        </p>
        <p className="mt-1 text-[0.78rem] text-muted">
          {t("reviewed")}
            {locale === "en" ? ": " : "："}
            {editorialBits(locale).reviewed} · {editorialBits(locale).name}
          <span aria-hidden="true"> · </span>
          {t("siteVersionLabel")}：{CONTENT_VERSION}
        </p>
        <h1 className="mt-1 text-[1.45rem] font-semibold leading-tight tracking-tight text-navy sm:text-[1.55rem]">
          {t("homeTitle")}
        </h1>
        <p className="mt-1.5 text-[0.88rem] leading-relaxed text-muted sm:mt-2 sm:text-[0.9rem]">
          {t("homeLead")}
        </p>
        <details className="mt-3 rounded-xl border border-line bg-card open:pb-3">
          <summary className="cursor-pointer list-none px-3.5 py-2.5 text-[0.8rem] font-semibold text-navy marker:content-none [&::-webkit-details-marker]:hidden">
            <span className="inline-flex w-full items-center justify-between gap-2">
              {t("displayOpts")}
              <span className="text-[0.7rem] font-normal text-muted" aria-hidden>
                ▾
              </span>
            </span>
          </summary>
          <div className="space-y-3 border-t border-line/70 px-3.5 pt-3">
            <LangSwitch surface="paper" />
            <FontControl />
            <ThemeControl surface="paper" />
            <LayoutControl surface="paper" />
            <SpaHref
              href={hrefWithLang("/install", locale)}
              className="inline-flex min-h-11 w-full items-center justify-center gap-1.5 rounded-full bg-brand px-3.5 text-[0.8rem] font-semibold text-paper no-underline sm:w-auto"
            >
              <Download className="size-4" />
              {t("install")}
            </SpaHref>
          </div>
        </details>
      </section>

      <div className="mx-4 mb-3 sm:mb-4 layout-lg:mx-6">
        <EmergencyShell />
      </div>

      <DailyEyeFact />

      <section className="px-4 pb-4 layout-lg:px-6" aria-labelledby="home-quick-picks">
        <h2
          id="home-quick-picks"
          className="mb-2 text-[0.8rem] font-semibold text-muted"
        >
          {chrome.quickPicks}
        </h2>
        <div className="flex flex-wrap gap-2">
          {QUICK_PICK_IDS.map((id) => {
            const topic = getTopic(id);
            if (!topic || FRONT_PAGE_OMIT.has(topic.id)) return null;
            const loc = localizeTopic(topic, locale);
            return (
              <LocaleHrefLink
                key={topic.id}
                path={`/t/${topic.id}`}
                className="home-chip inline-flex min-h-11 max-w-full items-center gap-2 rounded-full border border-line bg-card px-2.5 py-1.5 text-[0.8rem] font-semibold text-navy no-underline"
              >
                <TopicLogo
                  topicId={topic.id}
                  categoryId={topic.category}
                  size={40}
                  className="shrink-0"
                />
                <span className="min-w-0 truncate">
                  {topicCardTitle(loc.title, topic.id)}
                </span>
              </LocaleHrefLink>
            );
          })}
        </div>
      </section>

      <section className="px-4 pb-4 layout-lg:px-6">
        <h2 className="mb-2 text-[0.8rem] font-semibold text-muted">{t("tools")}</h2>
        <div className="grid grid-cols-2 gap-2 layout-lg:grid-cols-3 layout-xl:grid-cols-5">
          {HOME_TOOLS.map((item) => (
            <HomeTool
              key={item.id}
              id={item.id}
              href={item.href}
              title={tools[item.id].title}
              blurb={tools[item.id].canto}
              locale={locale}
            />
          ))}
        </div>
        <LocaleHrefLink
          path="/tools"
          className="mt-2 inline-flex h-11 w-full items-center justify-center rounded-xl border border-line bg-card text-[0.85rem] font-semibold text-navy no-underline"
        >
          {t("allTools")}
        </LocaleHrefLink>
      </section>

      <section className="px-4 pb-2 layout-lg:px-6">
        <h2 className="mb-2 text-[0.8rem] font-semibold text-muted">
          {t("byAnatomy")}
        </h2>
        <LocaleHrefLink
          path="/tools/map"
          className="mt-3 inline-flex h-11 w-full items-center justify-center rounded-xl border border-line bg-card text-[0.85rem] font-semibold text-navy no-underline"
        >
          {t("homeAnatomyCta")}
        </LocaleHrefLink>
        <div
          id="home-topics"
          className="mt-3 grid scroll-mt-24 gap-2 layout-lg:grid-cols-2 layout-xl:grid-cols-3"
        >
          {HOME_CATEGORY_HUBS.map((cat) => (
            <AnatomyBranch
              key={cat.id}
              id={cat.id as AnatomyHomeBranchId}
              title={t(CAT_TITLE[cat.id])}
              subtitle={t(CAT_SUB[cat.id])}
              topics={topicsForHub(cat.id)}
              open={openBranch === cat.id}
              locale={locale}
              chrome={chrome}
              onToggle={() =>
                setOpenBranch((current) => (current === cat.id ? null : (cat.id as AnatomyHomeBranchId)))
              }
            />
          ))}
        </div>
      </section>

      <section className="mt-1">
        <h2 className="px-4 pb-1 text-[0.8rem] font-semibold text-muted layout-lg:px-6">
          {t("top10")}
        </h2>
        <div className="mx-4 overflow-hidden rounded-xl border border-line bg-card layout-lg:mx-6 layout-lg:grid layout-lg:grid-cols-2 layout-lg:gap-2 layout-lg:overflow-visible layout-lg:rounded-none layout-lg:border-0 layout-lg:bg-transparent">
          {featured.map((topic) => (
            <TopicRow key={topic.id} topic={topic} />
          ))}
        </div>
      </section>

    </div>
  );
}

function topicsForHub(hubId: string): Topic[] {
  const topics =
    hubId === "macula"
      ? (() => {
          const related = ANATOMY_RELATED.macula;
          if (related.kind !== "topics") return [];
          return related.topicIds.flatMap((id) => {
            const topic = getTopic(id);
            return topic ? [topic] : [];
          });
        })()
      : topicsByCategory(hubId as CategoryId);
  return topics.filter((topic) => !FRONT_PAGE_OMIT.has(topic.id));
}

function AnatomyBranch({
  id,
  title,
  subtitle,
  topics,
  open,
  locale,
  chrome,
  onToggle,
}: {
  id: AnatomyHomeBranchId;
  title: string;
  subtitle: string;
  topics: Topic[];
  open: boolean;
  locale: Locale;
  chrome: HomeChrome;
  onToggle: () => void;
}) {
  const listId = `anatomy-topics-${id}`;
  const toggleLabel = fillHome(open ? chrome.collapseTopics : chrome.expandTopics, {
    title,
  });
  return (
    <div
      id={`anatomy-branch-${id}`}
      className="home-cat-card overflow-hidden rounded-xl bg-navy"
    >
      <div className="flex items-stretch">
        <LocaleHrefLink
          path={`/c/${id}`}
          className="flex min-w-0 flex-1 items-center gap-3 px-3.5 py-3.5 text-paper no-underline"
        >
          <TopicLogo
            categoryId={id}
            size={48}
            className="home-cat-emblem shrink-0"
          />
          <span className="min-w-0">
            <span className="flex flex-wrap items-center gap-2">
              <span className="font-semibold">{title}</span>
              <span className="rounded-full bg-paper/15 px-2 py-0.5 text-[0.68rem] font-semibold text-paper">
                {fillHome(chrome.topicCount, { n: topics.length })}
              </span>
            </span>
            <span className="mt-0.5 block text-[0.78rem] text-paper/70">{subtitle}</span>
          </span>
        </LocaleHrefLink>
        <button
          type="button"
          className="flex w-[4.25rem] shrink-0 flex-col items-center justify-center gap-0.5 px-1 text-paper/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-paper"
          aria-expanded={open}
          aria-controls={listId}
          aria-label={toggleLabel}
          onClick={onToggle}
        >
          <ChevronRight className={open ? "size-5 rotate-90" : "size-5"} aria-hidden />
          <span className="text-[0.65rem] font-semibold leading-none">
            {open ? chrome.collapseShort : chrome.expandShort}
          </span>
        </button>
      </div>
      {topics.length > 0 ? (
        <ul id={listId} hidden={!open} className="border-t border-paper/20 bg-card">
          {topics.map((topic) => {
            const loc = localizeTopic(topic, locale);
            return (
              <li key={topic.id} className="border-b border-line last:border-b-0">
                <LocaleHrefLink
                  path={`/t/${topic.id}`}
                  className="flex min-h-11 items-center gap-2.5 px-4 py-2.5 text-[0.85rem] font-semibold text-navy no-underline"
                >
                  <TopicLogo
                    topicId={topic.id}
                    categoryId={topic.category}
                    size={40}
                    className="shrink-0"
                  />
                  {topicCardTitle(loc.title, topic.id)}
                </LocaleHrefLink>
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}

function HomeTool({
  id,
  href,
  title,
  blurb,
  locale,
}: {
  id: ToolId;
  href: string;
  title: string;
  blurb: string;
  locale: Locale;
}) {
  const cls =
    "home-tool-card flex min-h-14 min-w-0 items-center gap-2.5 overflow-hidden rounded-xl border border-line bg-card px-3 py-2 no-underline";
  const inner = (
    <>
      <span className="home-tool-thumb grid size-10 shrink-0 place-items-center rounded-lg bg-iris text-navy">
        <ToolThumb id={id} />
      </span>
      <span className="min-w-0">
        <span className="block font-semibold leading-snug text-navy">{title}</span>
        <span className="block w-full truncate text-[0.72rem] text-muted">{blurb}</span>
      </span>
    </>
  );
  return (
    <SpaHref href={hrefWithLang(href, locale)} className={cls}>
      {inner}
    </SpaHref>
  );
}

function ToolThumb({ id }: { id: ToolId }) {
  const common = {
    viewBox: "0 0 32 32",
    className: "size-7",
    "aria-hidden": true as const,
    focusable: false as const,
  };
  switch (id) {
    case "amsler":
      return (
        <svg {...common}>
          <rect x="5" y="5" width="22" height="22" rx="2" fill="none" stroke="currentColor" strokeWidth="1.8" />
          <path d="M5 12.5h22M5 19.5h22M12.5 5v22M19.5 5v22" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="16" cy="16" r="1.6" fill="currentColor" />
        </svg>
      );
    case "iol":
    case "iolOptics":
      return (
        <svg {...common}>
          <ellipse cx="16" cy="16" rx="10" ry="7" fill="none" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="16" cy="16" r="3.2" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <path d="M6 16h3M23 16h3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case "map":
      return (
        <svg {...common}>
          <circle cx="16" cy="16" r="10" fill="none" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="16" cy="16" r="4" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="16" cy="16" r="1.5" fill="currentColor" />
        </svg>
      );
    case "drops":
      return (
        <svg {...common}>
          <path
            d="M16 5c0 0 8 9 8 14a8 8 0 1 1-16 0c0-5 8-14 8-14z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
          />
        </svg>
      );
    case "ask":
      return (
        <svg {...common}>
          <rect x="7" y="5" width="18" height="22" rx="2" fill="none" stroke="currentColor" strokeWidth="1.8" />
          <path d="M11 11h10M11 16h10M11 21h6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case "tunnel":
      return (
        <svg {...common}>
          <circle cx="16" cy="16" r="11" fill="none" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="16" cy="16" r="5" fill="none" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      );
    case "haze":
      return (
        <svg {...common}>
          <circle cx="16" cy="16" r="8" fill="none" stroke="currentColor" strokeWidth="1.8" />
          <path d="M6 22c4-3 16-3 20 0" fill="none" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      );
    case "floaters":
      return (
        <svg {...common}>
          <circle cx="16" cy="16" r="10" fill="none" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="12" cy="14" r="1.4" fill="currentColor" />
          <circle cx="19" cy="18" r="1.1" fill="currentColor" />
          <path d="M14 20c2 1 4 0 5-2" fill="none" stroke="currentColor" strokeWidth="1.3" />
        </svg>
      );
    case "halo":
      return (
        <svg {...common}>
          <circle cx="16" cy="16" r="4" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="16" cy="16" r="9" fill="none" stroke="currentColor" strokeWidth="1.4" opacity="0.7" />
        </svg>
      );
    case "warm":
      return (
        <svg {...common}>
          <rect x="8" y="12" width="16" height="12" rx="3" fill="none" stroke="currentColor" strokeWidth="1.8" />
          <path d="M12 8c0 2 2 2 2 4M18 8c0 2 2 2 2 4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case "visit":
      return (
        <svg {...common}>
          <circle cx="16" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="1.7" />
          <path d="M8 25c1.5-5 14.5-5 16 0" fill="none" stroke="currentColor" strokeWidth="1.7" />
        </svg>
      );
    case "outdoor":
      return (
        <svg {...common}>
          <circle cx="16" cy="16" r="5" fill="none" stroke="currentColor" strokeWidth="1.7" />
          <path d="M16 5v3M16 24v3M5 16h3M24 16h3M8 8l2 2M22 22l2 2M24 8l-2 2M8 24l2-2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case "rx":
      return (
        <svg {...common}>
          <path d="M8 8h12l4 4v12H8z" fill="none" stroke="currentColor" strokeWidth="1.7" />
          <path d="M20 8v4h4M11 16h10M11 20h7" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      );
    case "procedures":
      return (
        <svg {...common}>
          <circle cx="16" cy="16" r="10" fill="none" stroke="currentColor" strokeWidth="1.8" />
          <path d="M16 10v12M10 16h12" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      );
    case "palStairs":
      return (
        <svg {...common}>
          <path d="M6 24h6v-5h6v-5h6v-5h4" fill="none" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      );
    case "shallow-ac":
      return (
        <svg {...common}>
          <path d="M6 20c4-10 16-10 20 0" fill="none" stroke="currentColor" strokeWidth="1.8" />
          <path d="M8 20h16" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      );
    case "tear-film":
      return (
        <svg {...common}>
          <path d="M7 12c4 3 14 3 18 0M7 17c4 3 14 3 18 0M7 22c4 3 14 3 18 0" fill="none" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      );
    case "spectacle-image":
      return (
        <svg {...common}>
          <circle cx="11" cy="16" r="5.5" fill="none" stroke="currentColor" strokeWidth="1.7" />
          <circle cx="21" cy="16" r="5.5" fill="none" stroke="currentColor" strokeWidth="1.7" />
          <path d="M16.5 16h-1" stroke="currentColor" strokeWidth="1.7" />
        </svg>
      );
    case "tissue-sections":
      return (
        <svg {...common}>
          <rect x="6" y="8" width="20" height="16" rx="2" fill="none" stroke="currentColor" strokeWidth="1.7" />
          <path d="M6 16h20M16 8v16" stroke="currentColor" strokeWidth="1.3" />
        </svg>
      );
    default: {
      const _never: never = id;
      return _never;
    }
  }
}

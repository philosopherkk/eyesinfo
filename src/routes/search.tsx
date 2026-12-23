import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronRight, Search as SearchIcon, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { TOPICS } from "@/data/topics";
import { TOOLS } from "@/data/tools";
import { EmergencyShell } from "@/components/emergency-shell";
import { TopicRow } from "@/components/topic-row";
import { EduLink } from "@/components/edu-link";
import {
  hasAcuteSearchRedFlag,
  normalizeSearchText,
  searchSite,
} from "@/lib/site-search";
import { useI18n, TOOL_TEXT, localizeTopic } from "@/i18n";
import type { Locale } from "@/i18n/locale";
import { pageHead } from "@/lib/page-seo";
import { z } from "zod";
import { localeFromMatch } from "@/lib/locale-path";
import { uiText } from "@/lib/ui-text";
import { seoDescriptionFor } from "@/lib/seo-description";

const searchSchema = z.object({
  q: z.string().optional().catch(undefined),
  lang: z.enum(["en", "ja", "zh-Hans", "zh-Hant"]).optional().catch(undefined),
});

const STARTER_CHIPS: Record<Locale, readonly string[]> = {
  "zh-Hant": [
    "眼乾",
    "飛蚊",
    "睇近矇",
    "白內障",
    "青光眼",
    "眼紅",
    "滴眼藥水",
    "漸進鏡",
  ],
  "zh-Hans": [
    "眼干",
    "飞蚊",
    "看近模糊",
    "白内障",
    "青光眼",
    "眼红",
    "滴眼药水",
    "渐进镜",
  ],
  en: [
    "Dry eye",
    "Floaters",
    "Presbyopia",
    "Cataract",
    "Glaucoma",
    "Red eye",
    "Eye drops",
    "Progressive",
  ],
  ja: [
    "ドライアイ",
    "飛蚊症",
    "老眼",
    "白内障",
    "緑内障",
    "充血",
    "点眼薬",
    "累進レンズ",
  ],
};

function starterHeading(locale: Locale): string {
  switch (locale) {
    case "zh-Hant":
      return "常見搜尋";
    case "zh-Hans":
      return "常见搜索";
    case "en":
      return "Popular searches";
    case "ja":
      return "よく検索される語";
    default: {
      const _never: never = locale;
      return _never;
    }
  }
}

export const Route = createFileRoute("/search")({
  validateSearch: searchSchema,
  head: ({ match }) => {
    const locale = localeFromMatch(match);
    return pageHead({
      title: uiText(locale, "search"),
      description: seoDescriptionFor(
        "/search",
        locale,
        uiText(locale, "searchPh"),
      ),
      path: "/search",
      locale,
    });
  },
  component: SearchPage,
});

function SearchPage() {
  const { q: qParam } = Route.useSearch();
  const navigate = Route.useNavigate();
  const [q, setQ] = useState(qParam ?? "");
  const inputRef = useRef<HTMLInputElement>(null);
  const { t, locale } = useI18n();

  useEffect(() => {
    setQ(qParam ?? "");
  }, [qParam]);

  useEffect(() => {
    const next = q.trim() || undefined;
    const current = qParam?.trim() || undefined;
    if (next === current) return;
    const id = window.setTimeout(() => {
      void navigate({
        search: (prev) => ({ ...prev, q: next }),
        replace: true,
      });
    }, 200);
    return () => window.clearTimeout(id);
  }, [q, qParam, navigate]);

  const localized = useMemo(
    () => TOPICS.map((topic) => localizeTopic(topic, locale)),
    [locale],
  );

  const indexed = useMemo(
    () =>
      q.trim()
        ? searchSite(q, locale, t, TOPICS.length + TOOLS.length + 20)
        : [],
    [q, locale, t],
  );

  const showEmergency = useMemo(() => hasAcuteSearchRedFlag(q), [q]);

  const results = useMemo(() => {
    const needle = normalizeSearchText(q);
    if (!needle) return localized;
    const scoreById = new Map(
      indexed
        .filter((h) => h.kind === "topic")
        .map((h) => [h.href.replace(/^\/t\//, ""), h.score] as const),
    );
    const matched = localized.filter((topic) => {
      if (scoreById.has(topic.id)) return true;
      const hay = normalizeSearchText(
        [topic.title, topic.tag, topic.meta, topic.num].join(" "),
      );
      return hay.includes(needle);
    });
    // Prefer searchSite ranking (exact title > title includes > synonyms > fields > content).
    return matched.sort((a, b) => {
      const sa = scoreById.get(a.id) ?? 0;
      const sb = scoreById.get(b.id) ?? 0;
      if (sb !== sa) return sb - sa;
      return a.title.localeCompare(b.title, "zh-Hant");
    });
  }, [q, localized, indexed]);

  const toolText = TOOL_TEXT[locale];
  const tools = useMemo(() => {
    const needle = normalizeSearchText(q);
    if (!needle) return TOOLS;
    const fromIndex = new Set(
      indexed
        .filter((h) => h.kind === "tool")
        .map((h) => {
          if (h.href === "/amsler") return "amsler";
          if (h.href === "/iol") return "iol";
          if (h.href === "/iol-optics") return "iolOptics";
          const byHref = TOOLS.find((t) => t.href === h.href);
          if (byHref) return byHref.id;
          return h.href.split("/").pop() ?? "";
        }),
    );
    return TOOLS.filter((x) => {
      if (fromIndex.has(x.id)) return true;
      const loc = toolText[x.id];
      return normalizeSearchText(
        `${loc.title} ${loc.blurb} ${loc.canto} ${x.id}`,
      ).includes(needle);
    });
  }, [q, toolText, indexed]);

  const starterLabel = starterHeading(locale);
  const starterChips = STARTER_CHIPS[locale];

  return (
    <div className="px-4 pt-5">
      <h1 className="text-[1.35rem] font-semibold text-navy">{t("search")}</h1>
      <div className="relative mt-3">
        <label htmlFor="site-search-q" className="sr-only">
          {t("searchLabel")}
        </label>
        <SearchIcon
          className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-faint"
          aria-hidden
        />
        <input
          ref={inputRef}
          id="site-search-q"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={t("searchPh")}
          className="h-12 w-full rounded-xl border border-line bg-card pl-10 pr-12 text-[0.95rem] outline-none [&::-webkit-search-cancel-button]:hidden"
          autoComplete="off"
          type="search"
          name="q"
        />
        {q.length > 0 ? (
          <button
            type="button"
            onClick={() => {
              setQ("");
              inputRef.current?.focus();
            }}
            aria-label={t("headerSearchClear")}
            className="absolute right-1 top-1/2 inline-flex size-10 -translate-y-1/2 items-center justify-center rounded-lg text-muted transition-colors hover:bg-line/50 hover:text-navy"
          >
            <X className="size-4" aria-hidden />
          </button>
        ) : null}
      </div>

      {!q.trim() ? (
        <section className="mt-3" aria-label={starterLabel}>
          <p className="text-[0.76rem] font-semibold text-muted">
            {starterLabel}
          </p>
          <div className="mt-1.5 flex flex-wrap gap-2">
            {starterChips.map((chip) => (
              <button
                key={chip}
                type="button"
                onClick={() => setQ(chip)}
                className="inline-flex min-h-10 items-center rounded-full border border-line bg-card px-3.5 py-1.5 text-[0.84rem] font-medium text-navy transition-colors hover:border-navy/45 hover:bg-iris/35"
              >
                {chip}
              </button>
            ))}
          </div>
        </section>
      ) : null}

      {showEmergency ? (
        <div className="mt-3">
          <EmergencyShell />
        </div>
      ) : null}

      <p className="mt-3 text-[0.78rem] text-muted">
        {q.trim()
          ? t("searchFound", { n: results.length + tools.length })
          : t("searchIdle", { a: results.length, b: tools.length })}
      </p>
      {tools.length > 0 ? (
        <div className="mt-2 overflow-hidden rounded-xl border border-line bg-card">
          {tools.map((tool) => (
            <ToolHit
              key={tool.id}
              href={tool.href}
              title={toolText[tool.id].title}
              blurb={toolText[tool.id].blurb}
            />
          ))}
        </div>
      ) : null}
      <div className="mt-3 overflow-hidden rounded-xl border border-line bg-card">
        {results.length === 0 ? (
          <p className="px-4 py-8 text-center text-muted">{t("searchEmpty")}</p>
        ) : (
          results.map((topic) => <TopicRow key={topic.id} topic={topic} />)
        )}
      </div>
    </div>
  );
}

function ToolHit({
  href,
  title,
  blurb,
}: {
  href: string;
  title: string;
  blurb: string;
}) {
  const cls =
    "flex items-center gap-3 border-b border-line px-4 py-3.5 no-underline last:border-b-0";
  const body = (
    <>
      <span className="min-w-0 flex-1">
        <span className="block font-semibold text-ink">{title}</span>
        <span className="mt-0.5 block text-[0.78rem] text-muted">{blurb}</span>
      </span>
      <ChevronRight className="size-4 shrink-0 text-faint" />
    </>
  );
  if (href === "/amsler") return <Link to="/amsler" className={cls}>{body}</Link>;
  if (href === "/iol") return <Link to="/iol" className={cls}>{body}</Link>;
  if (href === "/iol-optics") return <Link to="/iol-optics" className={cls}>{body}</Link>;
  return (
    <EduLink href={href} className={cls}>
      {body}
    </EduLink>
  );
}

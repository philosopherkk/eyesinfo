import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronRight, Printer, Trash2 } from "lucide-react";
import { TOPICS } from "@/data/topics";
import { TOOLS, type ToolId } from "@/data/tools";
import { usePrefs } from "@/lib/prefs";
import { parseSaveKey } from "@/lib/saved";
import { TopicRow } from "@/components/topic-row";
import { localizeTopic, useI18n, TOOL_TEXT } from "@/i18n";
import type { Locale } from "@/i18n/locale";
import { pageHead } from "@/lib/page-seo";
import { localeFromMatch } from "@/lib/locale-path";
import { seoDescriptionFor } from "@/lib/seo-description";
import { uiText } from "@/lib/ui-text";

type SavedChrome = {
  remove: string;
  removeAria: (title: string) => string;
  printList: string;
};

function savedChrome(locale: Locale): SavedChrome {
  switch (locale) {
    case "zh-Hant":
      return {
        remove: "移除",
        removeAria: (title) => `移除「${title}」`,
        printList: "列印已儲存清單",
      };
    case "zh-Hans":
      return {
        remove: "移除",
        removeAria: (title) => `移除「${title}」`,
        printList: "打印已保存清单",
      };
    case "en":
      return {
        remove: "Remove",
        removeAria: (title) => `Remove ${title}`,
        printList: "Print saved list",
      };
    case "ja":
      return {
        remove: "削除",
        removeAria: (title) => `「${title}」を削除`,
        printList: "保存リストを印刷",
      };
    default: {
      const _never: never = locale;
      return _never;
    }
  }
}

export const Route = createFileRoute("/saved")({
  head: ({ match }) => {
    const locale = localeFromMatch(match);
    return pageHead({
      title: uiText(locale, "saved"),
      description: seoDescriptionFor("/saved", locale, uiText(locale, "savedLead")),
      path: "/saved",
      locale,
    });
  },
  component: SavedPage,
});

function SavedPage() {
  const saved = usePrefs((s) => s.saved);
  const toggleSaved = usePrefs((s) => s.toggleSaved);
  const { t, locale } = useI18n();
  const toolText = TOOL_TEXT[locale];
  const chrome = savedChrome(locale);

  const items = saved
    .map((key) => {
      const parsed = parseSaveKey(key);
      if (parsed.kind === "topic") {
        const topic = TOPICS.find((x) => x.id === parsed.id);
        return topic ? ({ kind: "topic" as const, key, topic }) : null;
      }
      const toolId = parsed.id === "human-eyeball" ? "map" : parsed.id;
      const tool = TOOLS.find((x) => x.id === toolId);
      return tool ? ({ kind: "tool" as const, key, tool }) : null;
    })
    .filter((x): x is NonNullable<typeof x> => x != null);

  return (
    <div className="px-4 pt-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h1 className="text-[1.35rem] font-semibold text-navy">{t("saved")}</h1>
        {items.length > 0 ? (
          <button
            type="button"
            onClick={() => window.print()}
            className="no-print inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-full border-2 border-navy bg-card px-3.5 text-[0.82rem] font-semibold text-navy transition-colors hover:bg-iris/35"
          >
            <Printer className="size-4 shrink-0" aria-hidden />
            <span>{chrome.printList}</span>
          </button>
        ) : null}
      </div>
      <p className="mt-1 text-[0.88rem] text-muted">{t("savedLead")}</p>
      {items.length === 0 ? (
        <div className="mt-8 rounded-xl border border-dashed border-line px-4 py-10 text-center">
          <p className="text-muted">{t("savedEmpty")}</p>
          <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
            <Link
              to="/"
              className="inline-flex h-10 items-center rounded-full bg-navy px-4 text-[0.85rem] font-semibold text-paper no-underline"
            >
              {t("savedGo")}
            </Link>
            <Link
              to="/tools"
              className="inline-flex h-10 items-center rounded-full border-2 border-navy px-4 text-[0.85rem] font-semibold text-navy no-underline"
            >
              {t("tools")}
            </Link>
          </div>
        </div>
      ) : (
        <div className="mt-4 overflow-hidden rounded-xl border border-line bg-card">
          {items.map((item) => {
            if (item.kind === "topic") {
              const title = localizeTopic(item.topic, locale).title;
              return (
                <div
                  key={item.key}
                  className="flex items-center gap-2 border-b border-line pr-3 last:border-b-0"
                >
                  <TopicRow
                    topic={item.topic}
                    className="min-w-0 flex-1 border-b-0 layout-lg:rounded-none layout-lg:border-0 layout-lg:bg-transparent layout-lg:last:border-b-0"
                  />
                  <button
                    type="button"
                    onClick={() => toggleSaved(item.key)}
                    aria-label={chrome.removeAria(title)}
                    className="no-print inline-flex min-h-10 shrink-0 items-center gap-1 rounded-full border border-line bg-paper px-3 text-[0.78rem] font-semibold text-muted transition-colors hover:border-danger/50 hover:bg-danger-bg hover:text-danger"
                  >
                    <Trash2 className="size-3.5 shrink-0" aria-hidden />
                    <span>{chrome.remove}</span>
                  </button>
                </div>
              );
            }
            const text = toolText[item.tool.id as ToolId];
            return (
              <div
                key={item.key}
                className="flex items-center gap-2 border-b border-line pr-3 last:border-b-0"
              >
                <SavedToolRow
                  href={item.tool.href}
                  title={text.title}
                  blurb={`${text.blurb} · ${text.canto}`}
                />
                <button
                  type="button"
                  onClick={() => toggleSaved(item.key)}
                  aria-label={chrome.removeAria(text.title)}
                  className="no-print inline-flex min-h-10 shrink-0 items-center gap-1 rounded-full border border-line bg-paper px-3 text-[0.78rem] font-semibold text-muted transition-colors hover:border-danger/50 hover:bg-danger-bg hover:text-danger"
                >
                  <Trash2 className="size-3.5 shrink-0" aria-hidden />
                  <span>{chrome.remove}</span>
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

function SavedToolRow({
  href,
  title,
  blurb,
}: {
  href: string;
  title: string;
  blurb: string;
}) {
  const { t } = useI18n();
  const inner = (
    <>
      <span className="grid size-9 shrink-0 place-items-center rounded-md bg-steel/15 text-[0.65rem] font-semibold text-navy">
        {t("tools")}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate font-semibold text-ink">{title}</span>
        <span className="mt-0.5 block truncate text-[0.78rem] text-muted">
          {blurb}
        </span>
      </span>
      <ChevronRight className="size-4 shrink-0 text-faint" />
    </>
  );
  const cls = "flex min-w-0 flex-1 items-center gap-3 px-4 py-3.5 no-underline";
  if (href === "/amsler") {
    return (
      <Link to="/amsler" className={cls}>
        {inner}
      </Link>
    );
  }
  if (href === "/iol") {
    return (
      <Link to="/iol" className={cls}>
        {inner}
      </Link>
    );
  }
  if (href === "/iol-optics") {
    return (
      <Link to="/iol-optics" className={cls}>
        {inner}
      </Link>
    );
  }
  const id = href.split("/").pop() ?? "map";
  return (
    <Link to="/tools/$toolId" params={{ toolId: id }} className={cls}>
      {inner}
    </Link>
  );
}

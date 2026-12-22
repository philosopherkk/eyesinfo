import {
  TOC_MIN_SECTIONS,
  type TocEntry,
} from "@/lib/topic-anchors";
import { useI18n } from "@/i18n";

/**
 * Compact in-page directory for multi-section factsheets (4+ body H2 sections).
 * Labels come from existing headings only — no new clinical copy.
 */
export function TopicToc({
  entries,
  includeRefs,
}: {
  entries: TocEntry[];
  /** When the page has a bibliography, append「主要公開文獻」jump. */
  includeRefs?: boolean;
}) {
  const { t } = useI18n();
  if (entries.length < TOC_MIN_SECTIONS) return null;

  const items: TocEntry[] = includeRefs
    ? [...entries, { id: "topic-refs", text: t("refsH") }]
    : entries;

  return (
    <nav
      className="mt-3 rounded-xl border border-line bg-card/70 px-3 py-2.5"
      aria-label={t("pageToc")}
    >
      <p className="text-[0.78rem] font-semibold text-muted">{t("pageToc")}</p>
      <ol className="mt-2 flex list-none flex-wrap gap-2 p-0">
        {items.map((item) => (
          <li key={item.id} className="max-w-full">
            <a
              href={`#${item.id}`}
              className="inline-flex min-h-10 max-w-full items-center rounded-full border border-line bg-card px-3.5 py-1.5 text-[0.82rem] font-medium leading-snug text-navy no-underline transition-colors hover:border-navy/45 hover:bg-iris/35"
            >
              {item.text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

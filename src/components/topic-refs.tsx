import { citationsFor } from "@/data/citations";
import { useI18n } from "@/i18n";

function citeHost(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return "link";
  }
}

export function TopicRefs({ ids }: { ids?: string[] }) {
  const { t, tx, locale } = useI18n();
  const list = citationsFor(ids ?? []);
  if (list.length === 0) return null;
  return (
    <section className="mt-8 border-t border-line pt-4" aria-labelledby="topic-refs">
      <h2
        id="topic-refs"
        className="topic-heading-anchor text-[0.95rem] font-semibold tracking-tight text-navy"
      >
        {t("refsH")}
      </h2>
      <p className="mt-1 text-[0.8rem] leading-relaxed text-muted">{t("refsLead")}</p>
      <ol className="mt-3 list-decimal space-y-3 pl-5 text-[0.78rem] leading-snug text-ink">
        {list.map((c) => (
          <li key={c.id}>
            <span className="font-medium">{c.authors}</span> {c.title}. <em>{c.source}</em>.{" "}
            {c.pmid ? (
              <a
                href={`https://pubmed.ncbi.nlm.nih.gov/${c.pmid}/`}
                className="font-semibold text-navy"
                rel="noopener noreferrer"
                target="_blank"
              >
                PMID {c.pmid}
              </a>
            ) : null}
            {c.pmid && c.url ? " · " : null}
            {c.url ? (
              <a
                href={c.url}
                className="font-semibold text-navy"
                rel="noopener noreferrer"
                target="_blank"
              >
                {citeHost(c.url)}
              </a>
            ) : null}
            <span className="mt-0.5 block text-muted">
              {locale === "en"
                ? (c.noteEn ?? c.note)
                : locale === "ja"
                  ? (c.noteJa ?? c.note)
                  : tx(c.note)}
            </span>
          </li>
        ))}
      </ol>
    </section>
  );
}

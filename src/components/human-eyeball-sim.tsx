import { useI18n } from "@/i18n";
import type { Locale } from "@/i18n/locale";
import "./human-eyeball-sim.css";

/** Map site locale → `?lang=` for `/eyeball/index.html`. */
function humanEyeballLang(locale: Locale): Locale {
  return locale;
}

type HumanEyeballSimProps = {
  /**
   * When true, show the teaching-only badge + footer inside this embed.
   * The tool route sets false and owns its own teaching chrome.
   */
  showChrome?: boolean;
};

/** Teaching-only caveat. The atlas is an illustration, not an examination. */
export function HumanEyeballTeachingCaveat() {
  const { t } = useI18n();
  return (
    <aside
      className="mb-4 rounded-lg border border-line bg-line/25 px-3.5 py-3 text-[0.82rem] leading-relaxed text-muted"
      aria-label={t("humanEyeballEduBadge")}
    >
      <p className="font-semibold text-navy">{t("humanEyeballEduBadge")}</p>
      <p className="mt-1.5">{t("humanEyeballEduCaveat")}</p>
    </aside>
  );
}

export function HumanEyeballTeachingFooter() {
  const { t } = useI18n();
  return (
    <p className="mt-6 text-[0.78rem] leading-relaxed text-faint">
      {t("humanEyeballSimFooter")}
    </p>
  );
}

/**
 * Embeds the 3D eyeball atlas (`public/eyeball/index.html`).
 * Language follows `?lang=` only. `embed=1` hides the in-atlas language pills.
 */
export function HumanEyeballSim({ showChrome = true }: HumanEyeballSimProps) {
  const { t, locale } = useI18n();
  const lang = humanEyeballLang(locale);

  return (
    <section className="human-eyeball-sim" aria-label={t("humanEyeballSimTitle")}>
      {showChrome ? <HumanEyeballTeachingCaveat /> : null}
      <p className="human-eyeball-sim__caption">{t("humanEyeballSimCaption")}</p>
      <iframe
        id="eyesinfo-human-eyeball"
        src={`/eyeball/index.html?lang=${encodeURIComponent(lang)}&embed=1`}
        title={t("humanEyeballSimTitle")}
        className="human-eyeball-sim__frame"
        loading="lazy"
        referrerPolicy="same-origin"
      />
      {showChrome ? <HumanEyeballTeachingFooter /> : null}
    </section>
  );
}

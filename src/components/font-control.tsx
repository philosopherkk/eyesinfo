import { useEffect, useState } from "react";
import { FONT, FONT_PRESETS, usePrefs } from "@/lib/prefs";
import { useI18n } from "@/i18n";
import type { Locale } from "@/i18n/locale";
import { toHans } from "@/i18n/hans";
import { cn } from "@/lib/utils";

type PresetKey = (typeof FONT_PRESETS)[number];

const PRESET_LABELS_HANT: Record<PresetKey, string> = {
  17: "標準",
  20: "大",
  24: "特大",
};

function presetLabel(px: PresetKey, locale: Locale): string {
  switch (locale) {
    case "zh-Hant":
      return PRESET_LABELS_HANT[px];
    case "zh-Hans":
      return toHans(PRESET_LABELS_HANT[px]);
    case "en":
      return px === 17 ? "Standard" : px === 20 ? "Large" : "XL";
    case "ja":
      return PRESET_LABELS_HANT[px];
    default: {
      const _never: never = locale;
      return _never;
    }
  }
}

export function FontControl({
  compact,
  surface = "paper",
}: {
  compact?: boolean;
  /** navy = sticky header; paper = home display options */
  surface?: "navy" | "paper";
}) {
  const fontPx = usePrefs((s) => s.fontPx);
  const setFontPx = usePrefs((s) => s.setFontPx);
  const { t, locale } = useI18n();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const displayPx = mounted ? fontPx : FONT.def;
  const atMin = displayPx <= FONT.min;
  const atMax = displayPx >= FONT.max;
  const onNavy = surface === "navy";

  if (compact) {
    return (
      <div
        className={cn(
          "inline-flex items-center rounded-full p-0.5",
          onNavy
            ? "border border-[#f3f0e9]/30 bg-navy-2/55 text-[#f3f0e9]/95"
            : "border border-line bg-card text-navy",
        )}
        role="group"
        aria-label={t("font")}
      >
        <button
          type="button"
          aria-label={t("fontDown")}
          disabled={atMin}
          className={cn(
            "grid min-h-9 min-w-9 place-items-center rounded-full px-1.5 text-[0.72rem] font-semibold disabled:opacity-40 sm:min-h-10 sm:min-w-10",
            onNavy ? "text-[#f3f0e9]" : "text-navy",
          )}
          onClick={() => setFontPx(fontPx - 1)}
        >
          A−
        </button>
        <button
          type="button"
          aria-label={t("fontReset")}
          title={t("fontReset")}
          className={cn(
            "min-h-9 px-1 text-[0.68rem] font-semibold tabular-nums sm:min-h-10 sm:px-1.5 sm:text-[0.72rem]",
            onNavy ? "text-[#f3f0e9]/90" : "text-muted",
          )}
          onClick={() => setFontPx(FONT.def)}
        >
          {displayPx}px
        </button>
        <button
          type="button"
          aria-label={t("fontUp")}
          disabled={atMax}
          className={cn(
            "grid min-h-9 min-w-9 place-items-center rounded-full px-1.5 text-[0.72rem] font-semibold disabled:opacity-40 sm:min-h-10 sm:min-w-10",
            onNavy ? "text-[#f3f0e9]" : "text-navy",
          )}
          onClick={() => setFontPx(fontPx + 1)}
        >
          A＋
        </button>
      </div>
    );
  }

  return (
    <div
      className="flex flex-wrap items-center gap-2"
      role="group"
      aria-label={t("font")}
    >
      <span className="text-[0.75rem] text-muted">
        {t("font")} ·{" "}
        <span className="font-semibold tabular-nums text-navy" aria-live="polite">
          {displayPx}px
        </span>
      </span>
      <div className="flex flex-wrap items-center gap-1.5">
        {FONT_PRESETS.map((px) => {
          const active = displayPx === px;
          return (
            <button
              key={px}
              type="button"
              aria-pressed={active}
              className={cn(
                "inline-flex min-h-11 items-center rounded-md border px-2.5 text-[0.75rem] font-semibold tabular-nums",
                active
                  ? "border-navy bg-navy text-paper"
                  : "border-line bg-card text-navy",
              )}
              onClick={() => setFontPx(px)}
            >
              {presetLabel(px, locale)}
            </button>
          );
        })}
        <button
          type="button"
          aria-label={t("fontDown")}
          disabled={atMin}
          className="grid min-h-11 min-w-11 place-items-center rounded-md border border-line bg-card text-sm font-semibold text-navy disabled:opacity-40"
          onClick={() => setFontPx(fontPx - 1)}
        >
          A−
        </button>
        <button
          type="button"
          aria-label={t("fontUp")}
          disabled={atMax}
          className="grid min-h-11 min-w-11 place-items-center rounded-md border border-line bg-card text-sm font-semibold text-navy disabled:opacity-40"
          onClick={() => setFontPx(fontPx + 1)}
        >
          A＋
        </button>
      </div>
    </div>
  );
}

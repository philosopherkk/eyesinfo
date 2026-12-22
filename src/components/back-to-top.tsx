import { useEffect, useState } from "react";
import { useI18n } from "@/i18n";
import { toHans } from "@/i18n/hans";
import type { Locale } from "@/i18n/locale";

const SHOW_AFTER_PX = 600;

type BackChrome = { label: string };

const CHROME_HANT: BackChrome = { label: "回到頁頂" };

const CHROME: Record<Locale, BackChrome> = {
  "zh-Hant": CHROME_HANT,
  "zh-Hans": { label: toHans(CHROME_HANT.label) },
  en: { label: "Back to top" },
  ja: { label: "ページ上部へ" },
};

function chromeFor(locale: Locale): BackChrome {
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

export function BackToTop() {
  const { locale } = useI18n();
  const chrome = chromeFor(locale);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => {
      setVisible(window.scrollY > SHOW_AFTER_PX);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      className="back-to-top no-print"
      onClick={() => {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
      }}
    >
      {chrome.label}
    </button>
  );
}

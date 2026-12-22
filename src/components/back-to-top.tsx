import { useEffect, useState } from "react";
import { useI18n } from "@/i18n";
import type { Locale } from "@/i18n/locale";

const SHOW_AFTER_PX = 600;

function labelFor(locale: Locale, tx: (s: string) => string): string {
  switch (locale) {
    case "zh-Hant":
    case "zh-Hans":
      return tx("回到頁頂");
    case "en":
      return "Back to top";
    case "ja":
      return "ページ上部へ";
    default: {
      const _never: never = locale;
      return _never;
    }
  }
}

export function BackToTop() {
  const { locale, tx } = useI18n();
  const label = labelFor(locale, tx);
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
      {label}
    </button>
  );
}

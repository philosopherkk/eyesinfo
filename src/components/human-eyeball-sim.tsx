import { useEffect, useRef, useState } from "react";
import { useI18n } from "@/i18n";
import type { Locale } from "@/i18n/locale";
import "./human-eyeball-sim.css";

/** Viewport width, not user-agent. At or below this, the 3D atlas is not loaded. */
const PHONE_MQ = "(max-width: 767px)";

const COPY: Record<
  Locale,
  { notice: string; hint: string; enter: string; exit: string }
> = {
  "zh-Hant": {
    notice:
      "此立體工具適合在電腦使用。立體模型較複雜，手機畫面較小，亦可能未能順暢運作。請用電腦開啟。",
    hint: "此立體工具適合在電腦使用。",
    enter: "全畫面",
    exit: "返回網站",
  },
  "zh-Hans": {
    notice:
      "此立体工具适合在电脑使用。立体模型较复杂，手机画面较小，也可能无法顺畅运作。请用电脑打开。",
    hint: "此立体工具适合在电脑使用。",
    enter: "全屏幕",
    exit: "返回网站",
  },
  en: {
    notice:
      "This 3D tool is meant for a computer. The model is complex, a phone screen is small, and it may not run smoothly. Please open it on a computer.",
    hint: "This 3D tool is meant for a computer.",
    enter: "Full screen",
    exit: "Back to site",
  },
  ja: {
    notice:
      "この立体ツールはパソコンでの利用に向いています。モデルが複雑で、スマートフォンの画面は小さく、快適に動作しない場合があります。パソコンで開いてください。",
    hint: "この立体ツールはパソコンでの利用に向いています。",
    enter: "全画面",
    exit: "サイトに戻る",
  },
};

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
  const copy = COPY[locale];
  const sectionRef = useRef<HTMLElement>(null);
  const openRef = useRef(false);
  const [phone, setPhone] = useState<boolean | null>(null);
  const [expanded, setExpanded] = useState(false);
  const [overlay, setOverlay] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia(PHONE_MQ);
    const apply = () => setPhone(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    if (phone !== true) return;
    setOverlay(false);
    setExpanded(false);
    if (document.fullscreenElement) {
      void document.exitFullscreen();
    }
  }, [phone]);

  useEffect(() => {
    const onChange = () => {
      const on = document.fullscreenElement === sectionRef.current;
      setExpanded(on);
      if (!on) setOverlay(false);
    };
    const onMessage = (event: MessageEvent) => {
      if (event.origin !== window.location.origin) return;
      if (event.data?.type !== "eyesinfo-eyeball-exit") return;
      setOverlay(false);
      setExpanded(false);
      if (document.fullscreenElement) void document.exitFullscreen();
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || !openRef.current) return;
      setOverlay(false);
      setExpanded(false);
      if (document.fullscreenElement) void document.exitFullscreen();
    };
    document.addEventListener("fullscreenchange", onChange);
    window.addEventListener("message", onMessage);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("fullscreenchange", onChange);
      window.removeEventListener("message", onMessage);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  useEffect(() => {
    if (!overlay) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [overlay]);

  async function enterFullScreen() {
    const node = sectionRef.current;
    if (!node) return;
    try {
      await node.requestFullscreen();
      setExpanded(true);
    } catch {
      setOverlay(true);
      setExpanded(true);
    }
  }

  function exitFullScreen() {
    setOverlay(false);
    setExpanded(false);
    if (document.fullscreenElement) void document.exitFullscreen();
  }

  const showModel = phone === false;
  const open = expanded || overlay;
  openRef.current = open;

  function tellFrame(on: boolean) {
    const frame = document.getElementById("eyesinfo-human-eyeball");
    if (!(frame instanceof HTMLIFrameElement)) return;
    frame.contentWindow?.postMessage(
      { type: "eyesinfo-eyeball-expanded", on },
      window.location.origin,
    );
  }

  useEffect(() => {
    tellFrame(open);
  }, [open]);

  return (
    <section
      ref={sectionRef}
      className={open ? "human-eyeball-sim is-expanded" : "human-eyeball-sim"}
      aria-label={t("humanEyeballSimTitle")}
    >
      {showChrome ? <HumanEyeballTeachingCaveat /> : null}
      {open ? null : (
        <p className="human-eyeball-sim__caption">{t("humanEyeballSimCaption")}</p>
      )}
      {phone === true ? (
        <p className="human-eyeball-sim__phone" role="status">
          {copy.notice}
        </p>
      ) : null}
      {showModel ? (
        <>
          {open ? null : <p className="human-eyeball-sim__hint">{copy.hint}</p>}
          <div className="human-eyeball-sim__bar">
            {open ? (
              <button type="button" className="human-eyeball-sim__fs" onClick={exitFullScreen}>
                {copy.exit}
              </button>
            ) : (
              <button type="button" className="human-eyeball-sim__fs" onClick={() => void enterFullScreen()}>
                {copy.enter}
              </button>
            )}
          </div>
          <iframe
            id="eyesinfo-human-eyeball"
            src={`/eyeball/index.html?lang=${encodeURIComponent(lang)}&embed=1`}
            title={t("humanEyeballSimTitle")}
            className="human-eyeball-sim__frame"
            loading="lazy"
            referrerPolicy="same-origin"
            onLoad={() => tellFrame(openRef.current)}
          />
        </>
      ) : null}
      {showChrome && !open ? <HumanEyeballTeachingFooter /> : null}
    </section>
  );
}

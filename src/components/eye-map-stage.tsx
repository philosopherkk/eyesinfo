import { useEffect, useState } from "react";
import { EduToolCaveat } from "@/components/edu-tool-caveat";
import { EyeViewerFrame } from "@/components/eye-viewer-frame";
import {
  HumanEyeballSim,
  HumanEyeballTeachingCaveat,
  HumanEyeballTeachingFooter,
} from "@/components/human-eyeball-sim";
import { SimDisclaimer } from "@/components/sim-disclaimer";
import { useI18n } from "@/i18n";
import type { Locale } from "@/i18n/locale";

/** Viewport width, not the site layout toggle and not the user-agent. */
const PHONE_MQ = "(max-width: 767px)";

type MapView = "atlas" | "legacy";

const SWITCH: Record<Locale, { group: string; atlas: string; legacy: string }> = {
  "zh-Hant": { group: "選擇眼圖", atlas: "立體眼球", legacy: "原有眼圖" },
  "zh-Hans": { group: "选择眼图", atlas: "立体眼球", legacy: "原有眼图" },
  en: { group: "Choose the eye map", atlas: "3D atlas", legacy: "Original map" },
  ja: { group: "眼図を選ぶ", atlas: "立体眼球", legacy: "従来の眼図" },
};

/**
 * One 眼圖 page. Desktop defaults to the atlas. A phone-width viewport
 * keeps only the original viewer, even if the layout toggle says 電腦版.
 * Each view has one hedge box. The atlas shows the illustration caveat
 * only. The original viewer (phone, and desktop 原有眼圖) shows the
 * self-awareness caveat only — it is the view that can be read as a result.
 */
export function EyeMapStage() {
  const { locale } = useI18n();
  const copy = SWITCH[locale];
  const [phone, setPhone] = useState<boolean | null>(null);
  const [view, setView] = useState<MapView>("atlas");

  useEffect(() => {
    const mq = window.matchMedia(PHONE_MQ);
    const apply = () => setPhone(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  const showAtlas = phone === false && view === "atlas";
  const showLegacy = phone === true || (phone === false && view === "legacy");

  return (
    <div>
      {phone === false ? (
        <div className="eye-map-switch" role="group" aria-label={copy.group}>
          <button
            type="button"
            className={view === "atlas" ? "eye-fs-button is-on" : "eye-fs-button"}
            aria-pressed={view === "atlas"}
            onClick={() => setView("atlas")}
          >
            {copy.atlas}
          </button>
          <button
            type="button"
            className={view === "legacy" ? "eye-fs-button is-on" : "eye-fs-button"}
            aria-pressed={view === "legacy"}
            onClick={() => setView("legacy")}
          >
            {copy.legacy}
          </button>
        </div>
      ) : null}
      {showAtlas ? <HumanEyeballTeachingCaveat /> : null}
      {phone === null ? <div className="eye-map-pending" aria-hidden /> : null}
      {showAtlas ? <HumanEyeballSim showChrome={false} /> : null}
      {showLegacy ? (
        <>
          <EduToolCaveat />
          <EyeViewerFrame />
          <SimDisclaimer />
        </>
      ) : null}
      {showAtlas ? <HumanEyeballTeachingFooter /> : null}
    </div>
  );
}

import { useEffect, useState } from "react";
import { EduToolCaveat } from "@/components/edu-tool-caveat";
import { EyeViewerFrame } from "@/components/eye-viewer-frame";
import {
  HumanEyeballSim,
  HumanEyeballTeachingCaveat,
  HumanEyeballTeachingFooter,
} from "@/components/human-eyeball-sim";
import { SimDisclaimer } from "@/components/sim-disclaimer";

/** Viewport width, not the site layout toggle and not the user-agent. */
const PHONE_MQ = "(max-width: 767px)";

/**
 * One 眼圖 page. Viewport width chooses the view.
 * Wider than 767px mounts only the 3D atlas. A phone-width viewport mounts
 * only the original viewer, even if the layout toggle says 電腦版.
 * Each view has one hedge box. The atlas shows the illustration caveat
 * only. The original viewer shows the self-awareness caveat only.
 */
export function EyeMapStage() {
  const [phone, setPhone] = useState<boolean | null>(null);

  useEffect(() => {
    const mq = window.matchMedia(PHONE_MQ);
    const apply = () => setPhone(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  const showAtlas = phone === false;
  const showLegacy = phone === true;

  return (
    <div>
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

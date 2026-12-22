import { BuddyBody, LogoCanvas } from "@/components/topic-logo/category-logos";
import type { LogoSvgProps } from "./types";

const INK = "var(--logo-ink)";
const SCLERA = "var(--logo-sclera)";
const IRIS = "var(--logo-iris)";
const GOLD = "var(--logo-gold)";
const PAPER = "var(--logo-paper)";
const BLUSH = "var(--logo-blush)";

/** t-allergy-hk 眼部過敏與香港環境 — Eyeball Buddy beneath an indoor AC unit with dust specks and HK skyline. */
export function AllergyHkLogo({ className }: LogoSvgProps) {
  return (
    <LogoCanvas className={className}>
      <BuddyBody mood="grumpy" lookX={2} lookY={-2} scleraFill={BLUSH} />
      <g className="logo-idle">
        <rect
          x="52"
          y="10"
          width="34"
          height="14"
          rx="4"
          fill={PAPER}
          stroke={INK}
          strokeWidth="2"
        />
        <path
          d="M57 19h24"
          stroke={GOLD}
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M60 27c-2 4-1 7 1 10M69 27c-2 4-1 7 1 10M78 27c-2 4-1 7 1 10"
          fill="none"
          stroke={IRIS}
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="84" cy="44" r="2.2" fill={GOLD} stroke={INK} strokeWidth="1.2" />
        <circle cx="77" cy="49" r="1.7" fill={GOLD} stroke={INK} strokeWidth="1.1" />
        <path
          d="M10 86V68h8v-6h8v24M14 74h2M20 70h2M20 77h2"
          fill={PAPER}
          stroke={INK}
          strokeWidth="1.8"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
      </g>
    </LogoCanvas>
  );
}

/** t-bluelight 藍光與屏幕 — deadpan Eyeball Buddy beside a glowing phone screen and a rest-break pause badge. */
export function BluelightLogo({ className }: LogoSvgProps) {
  return (
    <LogoCanvas className={className}>
      <BuddyBody mood="flat" lookX={-4} lookY={1} />
      <g className="logo-idle">
        <rect
          x="8"
          y="46"
          width="20"
          height="32"
          rx="4"
          fill={PAPER}
          stroke={INK}
          strokeWidth="2.1"
        />
        <rect
          x="11.5"
          y="51"
          width="13"
          height="21"
          rx="1.5"
          fill={IRIS}
          stroke={INK}
          strokeWidth="1.4"
        />
        <path
          d="M31 54l6-3M31 61h7M31 68l6 3"
          stroke={GOLD}
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="77" cy="20" r="9.5" fill={PAPER} stroke={INK} strokeWidth="2" />
        <path
          d="M74 16v8M80 16v8"
          stroke={GOLD}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </g>
    </LogoCanvas>
  );
}

/** t-colour-vision 色覺異常 — Eyeball Buddy beside an Ishihara-style dot plate and tone triad. */
export function ColourVisionLogo({ className }: LogoSvgProps) {
  return (
    <LogoCanvas className={className}>
      <BuddyBody mood="smile" lookX={3} lookY={2} />
      <g className="logo-idle">
        <circle cx="15" cy="18" r="4.2" fill={GOLD} stroke={INK} strokeWidth="1.6" />
        <circle cx="25" cy="15" r="4.2" fill={IRIS} stroke={INK} strokeWidth="1.6" />
        <circle cx="20" cy="26" r="4.2" fill={BLUSH} stroke={INK} strokeWidth="1.6" />
        <circle cx="72" cy="72" r="15" fill={PAPER} stroke={INK} strokeWidth="2.1" />
        <circle cx="65" cy="67" r="3" fill={GOLD} />
        <circle cx="73" cy="64" r="2.8" fill={IRIS} />
        <circle cx="80" cy="69" r="2.7" fill={BLUSH} stroke={INK} strokeWidth="0.9" />
        <circle cx="68" cy="75" r="3" fill={INK} opacity="0.75" />
        <circle cx="76" cy="76" r="3.1" fill={GOLD} />
        <circle cx="71" cy="82" r="2.4" fill={IRIS} />
        <circle cx="63" cy="74" r="2.1" fill={BLUSH} stroke={INK} strokeWidth="0.9" />
      </g>
    </LogoCanvas>
  );
}

/** t-steroid-sparing 類固醇節約用藥 — calm Eyeball Buddy with gentle immune-shield badge and steady drop. */
export function SteroidSparingLogo({ className }: LogoSvgProps) {
  return (
    <LogoCanvas className={className}>
      <BuddyBody mood="calm" lookY={1} />
      <g className="logo-idle">
        <path
          d="M12 60l11-4 11 4v10c0 8-5 13-11 16-6-3-11-8-11-16V60z"
          fill={PAPER}
          stroke={INK}
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M18 71c3-5 7-7 10-7-1 5-4 8-10 7z"
          fill={GOLD}
          stroke={INK}
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <path
          d="M75 16c6.5 8.5 6.5 16.5 0 22.5-6.5-6-6.5-14 0-22.5z"
          fill={GOLD}
          stroke={INK}
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
        <path
          d="M71 45c2.5 2 5.5 2 8 0"
          fill="none"
          stroke={IRIS}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </g>
    </LogoCanvas>
  );
}

/** t-glaucoma-monitor 青光眼監察 — Eyeball Buddy with OCT quadrant ring and steady IOP trend card. */
export function GlaucomaMonitorLogo({ className }: LogoSvgProps) {
  return (
    <LogoCanvas className={className}>
      <BuddyBody mood="calm" lookX={2} lookY={1} />
      <g className="logo-idle">
        <circle cx="19" cy="21" r="10.5" fill={PAPER} stroke={INK} strokeWidth="1.9" />
        <circle
          cx="19"
          cy="21"
          r="6.2"
          fill="none"
          stroke={GOLD}
          strokeWidth="2.4"
        />
        <path
          d="M19 10.5v21M8.5 21h21"
          stroke={INK}
          strokeWidth="1.2"
          opacity="0.55"
        />
        <rect
          x="56"
          y="60"
          width="30"
          height="24"
          rx="4"
          fill={PAPER}
          stroke={INK}
          strokeWidth="2"
        />
        <path
          d="M61 76l6-6 6 2 8-7"
          fill="none"
          stroke={GOLD}
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="61" cy="76" r="1.8" fill={INK} />
        <circle cx="67" cy="70" r="1.8" fill={INK} />
        <circle cx="73" cy="72" r="1.8" fill={INK} />
        <circle cx="81" cy="65" r="2" fill={INK} />
      </g>
    </LogoCanvas>
  );
}

/** t-optic-neuritis 視神經炎 — dignified clinical emblem: calm globe with optic nerve stalk and focal nerve-head halo. */
export function OpticNeuritisLogo({ className }: LogoSvgProps) {
  return (
    <LogoCanvas className={className}>
      <rect
        x="10"
        y="10"
        width="76"
        height="76"
        rx="18"
        fill={PAPER}
        stroke={INK}
        strokeWidth="2.4"
      />
      <path
        d="M55 43h25M55 53h25"
        stroke={INK}
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M56 48h23"
        stroke={GOLD}
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <circle
        cx="41"
        cy="48"
        r="19"
        fill={SCLERA}
        stroke={INK}
        strokeWidth="2.6"
      />
      <ellipse
        cx="27"
        cy="48"
        rx="5.2"
        ry="9.5"
        fill={IRIS}
        stroke={INK}
        strokeWidth="2"
      />
      <ellipse cx="25.5" cy="48" rx="2.2" ry="4.6" fill={INK} />
      <circle
        cx="59"
        cy="48"
        r="9"
        fill="none"
        stroke={GOLD}
        strokeWidth="2.2"
        strokeDasharray="3.5 2.5"
      />
      <circle
        cx="59"
        cy="48"
        r="3.2"
        fill={GOLD}
        stroke={INK}
        strokeWidth="1.5"
      />
    </LogoCanvas>
  );
}

/** t-corneal-transplant 角膜移植 — calm Eyeball Buddy with a clear lamellar graft disc and neat radial suture ticks. */
export function CornealTransplantLogo({ className }: LogoSvgProps) {
  return (
    <LogoCanvas className={className}>
      <BuddyBody mood="calm" lookY={1} />
      <circle
        cx="48"
        cy="49"
        r="19.5"
        fill={IRIS}
        fillOpacity="0.22"
        stroke={INK}
        strokeWidth="2.2"
      />
      <circle
        cx="48"
        cy="49"
        r="16.2"
        fill="none"
        stroke={GOLD}
        strokeWidth="1.9"
        strokeDasharray="4 3"
      />
      <g className="logo-idle">
        <path
          d="M48 26v5M48 67v5M25 49h5M66 49h5M32 33l3.5 3.5M60.5 61.5L64 65M64 33l-3.5 3.5M35.5 61.5L32 65"
          stroke={INK}
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M36 16c7-4 17-4 24 0"
          fill="none"
          stroke={GOLD}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </g>
    </LogoCanvas>
  );
}

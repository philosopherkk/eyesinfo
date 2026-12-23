import { BuddyBody, LogoCanvas } from "@/components/topic-logo/category-logos";
import type { LogoSvgProps } from "./types";

const INK = "var(--logo-ink)";
const IRIS = "var(--logo-iris)";
const GOLD = "var(--logo-gold)";
const PAPER = "var(--logo-paper)";

/** t-allergy 過敏性結膜炎 — daisy, sneeze, tissue. No rubbing. */
export function AllergyLogo({ className }: LogoSvgProps) {
  return (
    <LogoCanvas className={className}>
      <BuddyBody mood="oh" lookX={-1} scleraFill="var(--logo-blush)" />
      <g className="logo-idle">
        <circle cx="16" cy="14" r="3.1" fill={PAPER} stroke={INK} strokeWidth="1.5" />
        <circle cx="23" cy="21" r="3.1" fill={PAPER} stroke={INK} strokeWidth="1.5" />
        <circle cx="16" cy="28" r="3.1" fill={PAPER} stroke={INK} strokeWidth="1.5" />
        <circle cx="9" cy="21" r="3.1" fill={PAPER} stroke={INK} strokeWidth="1.5" />
        <circle cx="16" cy="21" r="2.3" fill={GOLD} stroke={INK} strokeWidth="1.5" />
        <path d="M16 31v6" stroke={INK} strokeWidth="1.6" strokeLinecap="round" />
        <path
          d="M60 62c5-3 11-1 13 3"
          fill="none"
          stroke={IRIS}
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M62 69c6-2 12 1 14 5"
          fill="none"
          stroke={IRIS}
          strokeWidth="1.7"
          strokeLinecap="round"
        />
        <path
          d="M66 76c2-5 8-7 13-4l3 7-5 7H68z"
          fill={PAPER}
          stroke={INK}
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
      </g>
    </LogoCanvas>
  );
}

/** t-vegf 抗血管內皮生長因子 — calm buddy, vial, retinal arc. */
export function VegfLogo({ className }: LogoSvgProps) {
  return (
    <LogoCanvas className={className}>
      <BuddyBody mood="calm" lookX={2} />
      <path
        d="M26 66c8 5 18 5 26 0"
        fill="none"
        stroke={INK}
        strokeWidth="1.7"
        opacity="0.4"
      />
      <circle cx="40" cy="64" r="2.2" fill={GOLD} stroke={INK} strokeWidth="1.2" />
      <g className="logo-idle">
        <rect
          x="74"
          y="20"
          width="12"
          height="22"
          rx="5"
          fill={PAPER}
          stroke={INK}
          strokeWidth="1.8"
        />
        <rect
          x="77"
          y="13"
          width="6"
          height="9"
          rx="1.4"
          fill={PAPER}
          stroke={INK}
          strokeWidth="1.6"
        />
        <rect x="77" y="28" width="6" height="9" rx="1" fill={GOLD} />
        <path d="M78 13V9h4v4" stroke={GOLD} strokeWidth="1.6" strokeLinecap="round" />
      </g>
    </LogoCanvas>
  );
}

/** t-chalazion 霰粒腫切開刮除 — lid pea and an open curette loop. */
export function ChalazionLogo({ className }: LogoSvgProps) {
  return (
    <LogoCanvas className={className}>
      <BuddyBody mood="grumpy" lookY={2} />
      <path
        d="M22 38c8-12 44-12 52 0"
        fill="none"
        stroke={INK}
        strokeWidth="3"
        strokeLinecap="round"
      />
      <ellipse cx="60" cy="32" rx="7" ry="5.2" fill={GOLD} stroke={INK} strokeWidth="2" />
      <g className="logo-idle">
        <circle cx="74" cy="56" r="5.2" fill="none" stroke={GOLD} strokeWidth="2.4" />
        <path d="M77 60l10 16" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
      </g>
    </LogoCanvas>
  );
}

/** t-myopia 兒童近視 — round specs, sun, and a small outdoor tree. */
export function MyopiaLogo({ className }: LogoSvgProps) {
  return (
    <LogoCanvas className={className}>
      <BuddyBody lookY={-2} />
      <g className="logo-idle">
        <circle
          cx="34"
          cy="48"
          r="11"
          fill={IRIS}
          fillOpacity="0.4"
          stroke={INK}
          strokeWidth="2.6"
        />
        <circle
          cx="62"
          cy="48"
          r="11"
          fill={IRIS}
          fillOpacity="0.4"
          stroke={INK}
          strokeWidth="2.6"
        />
        <path d="M45 48h6" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="80" cy="16" r="5" fill={GOLD} stroke={INK} strokeWidth="1.6" />
        <path
          d="M80 6v3M80 23v3M70 16h3M87 16h3"
          stroke={GOLD}
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M12 80l7-12 7 12z"
          fill={IRIS}
          stroke={INK}
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path d="M19 80v6" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      </g>
    </LogoCanvas>
  );
}

/** t-cataract 超聲乳化與人工晶體 — cloudy iris, lens ring, soft waves. */
export function CataractLogo({ className }: LogoSvgProps) {
  return (
    <LogoCanvas className={className}>
      <BuddyBody mood="calm" irisFill={PAPER} />
      <circle cx="48" cy="50" r="16.5" fill="none" stroke={GOLD} strokeWidth="2.4" />
      <g className="logo-idle">
        <path
          d="M64 22c8 2 12 8 13 14"
          fill="none"
          stroke={INK}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M68 18c7 1 12 7 13 13"
          fill="none"
          stroke={GOLD}
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M72 14c7 1 13 7 14 14"
          fill="none"
          stroke={GOLD}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </g>
    </LogoCanvas>
  );
}

/** t-warm 眼瞼熱敷及按摩 — massage arcs, towel roll, short timer. */
export function WarmCompressLogo({ className }: LogoSvgProps) {
  return (
    <LogoCanvas className={className}>
      <BuddyBody mood="smile" lookY={1} />
      <path
        d="M30 34c5-3 12-2 16 2"
        fill="none"
        stroke={GOLD}
        strokeWidth="2.3"
        strokeLinecap="round"
      />
      <path
        d="M50 34c5-3 12-2 16 2"
        fill="none"
        stroke={GOLD}
        strokeWidth="2.3"
        strokeLinecap="round"
      />
      <g className="logo-idle">
        <rect x="62" y="62" width="24" height="14" rx="7" fill={GOLD} stroke={INK} strokeWidth="2" />
        <path d="M70 62v14M80 62v14" stroke={INK} strokeWidth="1.4" opacity="0.4" />
        <path
          d="M66 52c2 4 1 7-1 9"
          fill="none"
          stroke={IRIS}
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M76 48c2 5 1 8-1 11"
          fill="none"
          stroke={IRIS}
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="18" cy="74" r="8" fill={PAPER} stroke={INK} strokeWidth="1.8" />
        <path d="M18 74V67" stroke={GOLD} strokeWidth="1.8" strokeLinecap="round" />
        <path d="M18 74h5" stroke={INK} strokeWidth="1.6" strokeLinecap="round" />
      </g>
    </LogoCanvas>
  );
}

/** t-demodex 蠕形蟎瞼緣炎 — lash cuff, sheepish mite, wash bubbles. */
export function DemodexLogo({ className }: LogoSvgProps) {
  return (
    <LogoCanvas className={className}>
      <BuddyBody mood="flat" lookY={1} />
      <g className="logo-idle">
        <path
          d="M28 34l-6-14M40 30l-1-16M56 30l1-16M68 34l6-14"
          stroke={INK}
          strokeWidth="2.3"
          strokeLinecap="round"
        />
        <rect
          x="36.5"
          y="16"
          width="6"
          height="8"
          rx="2.4"
          fill={PAPER}
          stroke={GOLD}
          strokeWidth="1.6"
        />
        <circle cx="16" cy="64" r="4.2" fill="none" stroke={IRIS} strokeWidth="1.7" />
        <circle cx="24" cy="74" r="2.8" fill="none" stroke={IRIS} strokeWidth="1.5" />
        <ellipse cx="80" cy="78" rx="8" ry="5" fill={GOLD} stroke={INK} strokeWidth="1.7" />
        <circle cx="82" cy="77" r="1.05" fill={INK} />
        <circle cx="86" cy="77" r="1.05" fill={INK} />
        <path
          d="M74 75l-5-4M74 81l-5 4M86 75l5-4M86 81l5 4"
          stroke={INK}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </g>
    </LogoCanvas>
  );
}

import { BuddyBody, LogoCanvas } from "@/components/topic-logo/category-logos";
import type { LogoSvgProps } from "./types";

const INK = "var(--logo-ink)";
const IRIS = "var(--logo-iris)";
const GOLD = "var(--logo-gold)";
const PAPER = "var(--logo-paper)";

/** t-dry 乾眼梯階 — buddy climbing three care steps, one tear. */
export function DryLadderLogo({ className }: LogoSvgProps) {
  return (
    <LogoCanvas className={className}>
      <BuddyBody mood="flat" lookY={-1} />
      <path
        d="M62 30c2 5 1 8-1 11"
        fill="none"
        stroke={IRIS}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <g className="logo-idle">
        <rect x="10" y="70" width="18" height="10" rx="2" fill={IRIS} stroke={INK} strokeWidth="1.7" />
        <rect x="28" y="60" width="18" height="20" rx="2" fill={GOLD} stroke={INK} strokeWidth="1.7" />
        <rect x="46" y="50" width="18" height="30" rx="2" fill={PAPER} stroke={INK} strokeWidth="1.7" />
      </g>
    </LogoCanvas>
  );
}

/** t-drops 正確點眼藥水 — one drop, pause, no brand bottle. */
export function DropsLogo({ className }: LogoSvgProps) {
  return (
    <LogoCanvas className={className}>
      <BuddyBody lookY={2} />
      <g className="logo-idle">
        <path
          d="M70 14c8 2 12 10 10 18l-8 4-8-6c1-8 2-14 6-16z"
          fill={PAPER}
          stroke={INK}
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path d="M74 36v8" stroke={INK} strokeWidth="2" strokeLinecap="round" />
        <ellipse cx="74" cy="50" rx="3.2" ry="4.4" fill={GOLD} stroke={INK} strokeWidth="1.5" />
        <circle cx="18" cy="74" r="8" fill={PAPER} stroke={INK} strokeWidth="1.7" />
        <path d="M18 74V68" stroke={GOLD} strokeWidth="1.8" strokeLinecap="round" />
        <path d="M18 74h4.5" stroke={INK} strokeWidth="1.6" strokeLinecap="round" />
      </g>
    </LogoCanvas>
  );
}

/** t-iol 人工晶體 — clear lens disc with two haptics. */
export function IolLogo({ className }: LogoSvgProps) {
  return (
    <LogoCanvas className={className}>
      <BuddyBody mood="calm" />
      <g className="logo-idle">
        <circle cx="48" cy="50" r="11" fill={PAPER} stroke={GOLD} strokeWidth="2.4" />
        <circle cx="48" cy="50" r="4.2" fill="none" stroke={INK} strokeWidth="1.5" />
        <path
          d="M37 50c-8-2-12 4-10 10"
          fill="none"
          stroke={INK}
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M59 50c8-2 12 4 10 10"
          fill="none"
          stroke={INK}
          strokeWidth="2"
          strokeLinecap="round"
        />
      </g>
    </LogoCanvas>
  );
}

/** t-early 淺前房與閉角風險 — calm side-view chamber, no gag. */
export function EarlyAngleLogo({ className }: LogoSvgProps) {
  return (
    <LogoCanvas className={className}>
      <BuddyBody mood="calm" />
      <path
        d="M24 42c10-16 38-16 48 0"
        fill="none"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M30 46c8-8 28-8 36 0"
        fill="none"
        stroke={GOLD}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M34 50h28"
        stroke={IRIS}
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M28 58l8-6M68 58l-8-6"
        stroke={INK}
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </LogoCanvas>
  );
}

/** t-yag 後囊切開 — cloudy window and a small clear opening. */
export function YagLogo({ className }: LogoSvgProps) {
  return (
    <LogoCanvas className={className}>
      <BuddyBody mood="calm" irisFill={PAPER} />
      <circle cx="48" cy="50" r="15" fill="none" stroke={INK} strokeWidth="1.6" opacity="0.45" />
      <g className="logo-idle">
        <circle cx="48" cy="50" r="6" fill={IRIS} stroke={GOLD} strokeWidth="2" />
        <path
          d="M68 22l8 8M76 22l-8 8"
          stroke={GOLD}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M72 30v10"
          stroke={INK}
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </g>
    </LogoCanvas>
  );
}

/** t-mfiol 多焦篩選 — near and far rings, not a product. */
export function MultifocalLogo({ className }: LogoSvgProps) {
  return (
    <LogoCanvas className={className}>
      <BuddyBody mood="oh" />
      <circle cx="48" cy="50" r="18" fill="none" stroke={GOLD} strokeWidth="2" />
      <circle cx="48" cy="50" r="12" fill="none" stroke={INK} strokeWidth="1.6" />
      <g className="logo-idle">
        <circle cx="18" cy="22" r="5" fill={GOLD} stroke={INK} strokeWidth="1.5" />
        <rect x="70" y="68" width="14" height="10" rx="1.5" fill={PAPER} stroke={INK} strokeWidth="1.6" />
        <path d="M73 72h8" stroke={IRIS} strokeWidth="1.4" strokeLinecap="round" />
      </g>
    </LogoCanvas>
  );
}

/** t-octm 黃斑 OCT — scan bands across the buddy. */
export function OctMaculaLogo({ className }: LogoSvgProps) {
  return (
    <LogoCanvas className={className}>
      <BuddyBody mood="calm" />
      <g className="logo-idle">
        <path
          d="M22 58c8 8 44 8 52 0"
          fill="none"
          stroke={GOLD}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M26 64c7 6 37 6 44 0"
          fill="none"
          stroke={INK}
          strokeWidth="1.6"
          strokeLinecap="round"
          opacity="0.55"
        />
        <path d="M20 36h56" stroke={GOLD} strokeWidth="1.8" strokeLinecap="round" />
        <path d="M20 42h56" stroke={IRIS} strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="48" cy="62" r="2.6" fill={GOLD} stroke={INK} strokeWidth="1.3" />
      </g>
    </LogoCanvas>
  );
}

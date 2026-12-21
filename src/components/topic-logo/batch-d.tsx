import { BuddyBody, LogoCanvas } from "@/components/topic-logo/category-logos";
import type { LogoSvgProps } from "./types";

const INK = "var(--logo-ink)";
const SCLERA = "var(--logo-sclera)";
const IRIS = "var(--logo-iris)";
const GOLD = "var(--logo-gold)";
const PAPER = "var(--logo-paper)";

/** d1 屈光不正 — thick-specs eyeball. */
export function D1Logo({ className }: LogoSvgProps) {
  return (
    <LogoCanvas className={className}>
      <BuddyBody lookY={1} />
      <g className="logo-idle">
        <rect
          x="18"
          y="36"
          width="26"
          height="24"
          rx="6"
          fill={IRIS}
          fillOpacity="0.55"
          stroke={INK}
          strokeWidth="4"
        />
        <rect
          x="52"
          y="36"
          width="26"
          height="24"
          rx="6"
          fill={IRIS}
          fillOpacity="0.55"
          stroke={INK}
          strokeWidth="4"
        />
        <path d="M44 47h8" stroke={INK} strokeWidth="4" strokeLinecap="round" />
        <path
          d="M18 44c-6 1-10 5-11 10"
          fill="none"
          stroke={GOLD}
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M78 44c6 1 10 5 11 10"
          fill="none"
          stroke={GOLD}
          strokeWidth="3"
          strokeLinecap="round"
        />
      </g>
    </LogoCanvas>
  );
}

/** d2 乾眼症 — thirsty cactus / canteen eyeball. */
export function D2Logo({ className }: LogoSvgProps) {
  return (
    <LogoCanvas className={className}>
      <BuddyBody mood="oh" lookX={-2} />
      <g className="logo-idle">
        <rect
          x="68"
          y="54"
          width="16"
          height="22"
          rx="4"
          fill={GOLD}
          stroke={INK}
          strokeWidth="2"
        />
        <rect
          x="72"
          y="48"
          width="8"
          height="8"
          rx="2"
          fill={PAPER}
          stroke={INK}
          strokeWidth="1.8"
        />
        <path
          d="M14 70c0-10 4-16 8-16s8 6 8 16"
          fill={IRIS}
          stroke={INK}
          strokeWidth="2"
        />
        <path
          d="M22 54v-10"
          stroke={INK}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M16 58c-4-1-6-4-5-7"
          fill="none"
          stroke={INK}
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M28 58c4-1 6-4 5-7"
          fill="none"
          stroke={INK}
          strokeWidth="2"
          strokeLinecap="round"
        />
      </g>
      <path
        d="M58 28c1.5 4 1 7-1 9"
        fill="none"
        stroke={IRIS}
        strokeWidth="2"
        strokeLinecap="round"
      />
    </LogoCanvas>
  );
}

/** d3 白內障 — steamy-window cataract wiper. */
export function D3Logo({ className }: LogoSvgProps) {
  return (
    <LogoCanvas className={className}>
      <BuddyBody mood="flat" irisFill={PAPER} />
      <rect
        x="22"
        y="26"
        width="52"
        height="48"
        rx="8"
        fill={IRIS}
        fillOpacity="0.45"
        stroke={INK}
        strokeWidth="2.2"
      />
      <path
        d="M28 34c8 4 6 10 12 12M50 32c6 6 2 12 10 14M36 52c8 2 10 8 18 6"
        fill="none"
        stroke={SCLERA}
        strokeWidth="2.4"
        strokeLinecap="round"
        opacity="0.9"
      />
      <g className="logo-idle">
        <path
          d="M30 62c10-16 28-18 40-8"
          fill="none"
          stroke={GOLD}
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <rect
          x="66"
          y="50"
          width="8"
          height="14"
          rx="2"
          fill={GOLD}
          stroke={INK}
          strokeWidth="1.8"
        />
      </g>
    </LogoCanvas>
  );
}

/** d4 青光眼 — dignified tunnel-field emblem, not a gag. */
export function D4Logo({ className }: LogoSvgProps) {
  return (
    <LogoCanvas className={className}>
      <BuddyBody mood="calm" />
      <circle
        cx="48"
        cy="50"
        r="34"
        fill="none"
        stroke={INK}
        strokeWidth="2"
        opacity="0.28"
      />
      <circle
        cx="48"
        cy="50"
        r="26"
        fill="none"
        stroke={GOLD}
        strokeWidth="2.2"
      />
      <circle
        cx="48"
        cy="50"
        r="18"
        fill="none"
        stroke={INK}
        strokeWidth="1.6"
        opacity="0.55"
      />
      <path
        d="M48 78v10"
        stroke={INK}
        strokeWidth="2.8"
        strokeLinecap="round"
      />
    </LogoCanvas>
  );
}

/** d5 年齡相關性黃斑病變 — centre-gaze buddy with a quiet grid. */
export function D5Logo({ className }: LogoSvgProps) {
  return (
    <LogoCanvas className={className}>
      <BuddyBody mood="calm" />
      <rect
        x="28"
        y="30"
        width="40"
        height="40"
        rx="3"
        fill={PAPER}
        fillOpacity="0.35"
        stroke={INK}
        strokeWidth="1.6"
      />
      <path
        d="M48 30v40M28 50h40"
        stroke={INK}
        strokeWidth="1.2"
        opacity="0.5"
      />
      <path
        d="M36 50c4-3 8 3 12 0s8 3 12 0"
        fill="none"
        stroke={GOLD}
        strokeWidth="2"
        strokeLinecap="round"
      />
    </LogoCanvas>
  );
}

/** d6 糖尿病視網膜病變 — regular-check calendar, tasteful vessels. */
export function D6Logo({ className }: LogoSvgProps) {
  return (
    <LogoCanvas className={className}>
      <BuddyBody mood="calm" lookX={-1} />
      <g className="logo-idle">
        <rect
          x="62"
          y="18"
          width="22"
          height="22"
          rx="3"
          fill={PAPER}
          stroke={INK}
          strokeWidth="2"
        />
        <path d="M62 25h22" stroke={INK} strokeWidth="2" />
        <path
          d="M68 18v-4M78 18v-4"
          stroke={GOLD}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M68 32l3 3 7-7"
          fill="none"
          stroke={GOLD}
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <path
        d="M28 62c6-2 8 4 14 2"
        fill="none"
        stroke={INK}
        strokeWidth="1.5"
        opacity="0.45"
      />
    </LogoCanvas>
  );
}

/** d7 結膜炎 — red-rim buddy with pollen, no rubbing. */
export function D7Logo({ className }: LogoSvgProps) {
  return (
    <LogoCanvas className={className}>
      <BuddyBody mood="flat" scleraFill="var(--logo-blush)" />
      <circle cx="22" cy="28" r="3" fill={GOLD} />
      <circle cx="30" cy="20" r="2.2" fill={GOLD} />
      <circle cx="18" cy="38" r="1.8" fill={GOLD} />
      <g className="logo-idle">
        <rect
          x="66"
          y="58"
          width="16"
          height="18"
          rx="3"
          fill={PAPER}
          stroke={INK}
          strokeWidth="2"
        />
        <path
          d="M70 64h8M70 69h8"
          stroke={IRIS}
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </g>
    </LogoCanvas>
  );
}

/** d8 飛蚊症 — goofy mosquito swatter vs floaters. */
export function D8Logo({ className }: LogoSvgProps) {
  return (
    <LogoCanvas className={className}>
      <BuddyBody mood="oh" lookX={3} lookY={-2} />
      <circle cx="30" cy="34" r="2.1" fill={INK} opacity="0.55" />
      <circle cx="36" cy="42" r="1.5" fill={INK} opacity="0.45" />
      <path
        d="M26 46c4 2 3 6 7 7"
        fill="none"
        stroke={INK}
        strokeWidth="1.5"
        opacity="0.45"
      />
      <g className="logo-idle">
        <path
          d="M70 78 L58 52"
          stroke={INK}
          strokeWidth="3"
          strokeLinecap="round"
        />
        <ellipse
          cx="54"
          cy="44"
          rx="12"
          ry="10"
          fill={GOLD}
          stroke={INK}
          strokeWidth="2.2"
        />
        <path
          d="M46 44h16M54 36v16"
          stroke={INK}
          strokeWidth="1.4"
          opacity="0.55"
        />
      </g>
    </LogoCanvas>
  );
}

/** d9 瞼緣炎／麥粒腫／霰粒腫 — grumpy warm-towel onsen eyeball. */
export function D9Logo({ className }: LogoSvgProps) {
  return (
    <LogoCanvas className={className}>
      <BuddyBody mood="grumpy" lookY={2} />
      <path
        d="M22 40c6-16 46-16 52 0v8c-10 6-42 6-52 0z"
        fill={GOLD}
        stroke={INK}
        strokeWidth="2.2"
      />
      <path
        d="M28 36c8-4 32-4 40 0"
        fill="none"
        stroke={PAPER}
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M34 18c2 5 0 8-2 10M48 14c2 6 0 9-2 12M62 18c2 5 0 8-2 10"
        fill="none"
        stroke={IRIS}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <ellipse
        cx="66"
        cy="58"
        rx="6"
        ry="5"
        fill={GOLD}
        stroke={INK}
        strokeWidth="1.8"
      />
    </LogoCanvas>
  );
}

/** d10 翼狀胬肉 — sun-hat buddy and a small nasal wing. */
export function D10Logo({ className }: LogoSvgProps) {
  return (
    <LogoCanvas className={className}>
      <BuddyBody lookX={-2} />
      <path
        d="M18 34c8-16 52-16 60 0"
        fill={GOLD}
        stroke={INK}
        strokeWidth="2.2"
      />
      <ellipse
        cx="48"
        cy="34"
        rx="28"
        ry="6"
        fill={GOLD}
        stroke={INK}
        strokeWidth="2.2"
      />
      <circle cx="78" cy="20" r="7" fill={GOLD} stroke={INK} strokeWidth="2" />
      <path
        d="M78 10v-4M86 14l3-3M88 20h4M86 26l3 3"
        stroke={GOLD}
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M22 52c8 2 10 8 8 14"
        fill={IRIS}
        stroke={INK}
        strokeWidth="1.8"
      />
    </LogoCanvas>
  );
}

import { BuddyBody, LogoCanvas } from "@/components/topic-logo/category-logos";
import type { LogoSvgProps } from "./types";

const INK = "var(--logo-ink)";
const IRIS = "var(--logo-iris)";
const GOLD = "var(--logo-gold)";
const PAPER = "var(--logo-paper)";

/** t-dilate 散瞳後注意 — wide pupil and sunglasses. Arrange a ride; do not drive. */
export function DilateLogo({ className }: LogoSvgProps) {
  return (
    <LogoCanvas className={className}>
      <BuddyBody mood="oh" lookY={1} />
      <circle cx="48" cy="51" r="8.4" fill={INK} />
      <circle cx="50.4" cy="48.4" r="2.1" fill={GOLD} />
      <g className="logo-idle">
        <rect
          x="22"
          y="40"
          width="22"
          height="16"
          rx="5"
          fill={IRIS}
          fillOpacity="0.7"
          stroke={INK}
          strokeWidth="2.2"
        />
        <rect
          x="52"
          y="40"
          width="22"
          height="16"
          rx="5"
          fill={IRIS}
          fillOpacity="0.7"
          stroke={INK}
          strokeWidth="2.2"
        />
        <path d="M44 47h8" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="80" cy="18" r="5" fill={GOLD} stroke={INK} strokeWidth="1.6" />
        <path
          d="M80 8v3M80 25v3M70 18h3M87 18h3"
          stroke={GOLD}
          strokeWidth="1.7"
          strokeLinecap="round"
        />
      </g>
    </LogoCanvas>
  );
}

/** t-pterygium 翼狀胬肉 — a small wing from the inner corner; shade, not a product. */
export function PterygiumLogo({ className }: LogoSvgProps) {
  return (
    <LogoCanvas className={className}>
      <BuddyBody mood="flat" lookX={2} />
      <g className="logo-idle">
        <path
          d="M18 50c10-2 18 2 24 8-8 2-16 0-24-8z"
          fill={GOLD}
          fillOpacity="0.85"
          stroke={INK}
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path
          d="M22 48c6 1 12 4 16 8"
          fill="none"
          stroke={INK}
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <path
          d="M68 16c8 2 14 8 14 16H54c0-8 6-14 14-16z"
          fill={PAPER}
          stroke={INK}
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <path d="M68 16v-4" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="80" cy="78" r="5" fill={GOLD} stroke={INK} strokeWidth="1.5" />
      </g>
    </LogoCanvas>
  );
}

/** t-lube 潤眼液 — three tear-film arcs and one lubricant drop. No brand. */
export function LubeLogo({ className }: LogoSvgProps) {
  return (
    <LogoCanvas className={className}>
      <BuddyBody mood="smile" lookY={1} />
      <g className="logo-idle">
        <path
          d="M26 34c8-8 36-8 44 0"
          fill="none"
          stroke={GOLD}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M28 40c7-6 33-6 40 0"
          fill="none"
          stroke={IRIS}
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M30 46c6-4 30-4 36 0"
          fill="none"
          stroke={INK}
          strokeWidth="1.6"
          strokeLinecap="round"
          opacity="0.55"
        />
        <path
          d="M74 58c6 8 6 16 0 22-6-6-6-14 0-22z"
          fill={GOLD}
          stroke={INK}
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
      </g>
    </LogoCanvas>
  );
}

/** t-rvo 視網膜血管阻塞 — dignified vessel with a quiet stop. No joke. */
export function RvoLogo({ className }: LogoSvgProps) {
  return (
    <LogoCanvas className={className}>
      <BuddyBody mood="calm" />
      <path
        d="M24 58c8 8 40 8 48 0"
        fill="none"
        stroke={GOLD}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M28 50c6 10 8 16 8 22"
        fill="none"
        stroke={INK}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M68 50c-6 10-8 16-8 22"
        fill="none"
        stroke={INK}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M48 42v28"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <circle cx="48" cy="56" r="3.4" fill={PAPER} stroke={INK} strokeWidth="1.7" />
      <path d="M45.6 56h4.8" stroke={GOLD} strokeWidth="1.8" strokeLinecap="round" />
    </LogoCanvas>
  );
}

/** t-lasik 激光矯視 — corneal arc and a quiet laser tick. No brand, no retina claim. */
export function LasikLogo({ className }: LogoSvgProps) {
  return (
    <LogoCanvas className={className}>
      <BuddyBody mood="calm" lookY={-1} />
      <path
        d="M24 36c10-16 38-16 48 0"
        fill="none"
        stroke={IRIS}
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        d="M26 36c9-13 35-13 44 0"
        fill="none"
        stroke={INK}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <g className="logo-idle">
        <path
          d="M30 32c8-6 28-6 36 0"
          fill="none"
          stroke={GOLD}
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M72 18l8 8M80 18l-8 8"
          stroke={GOLD}
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        <path d="M76 28v8" stroke={INK} strokeWidth="1.7" strokeLinecap="round" />
        <circle
          cx="20"
          cy="74"
          r="8"
          fill="none"
          stroke={INK}
          strokeWidth="2"
        />
        <path d="M16 74h8" stroke={GOLD} strokeWidth="1.6" strokeLinecap="round" />
      </g>
    </LogoCanvas>
  );
}

/** t-uveitis 葡萄膜炎 — calm blush around the iris. Not a home diagnosis. */
export function UveitisLogo({ className }: LogoSvgProps) {
  return (
    <LogoCanvas className={className}>
      <BuddyBody mood="calm" scleraFill="var(--logo-blush)" />
      <circle
        cx="48"
        cy="50"
        r="17.5"
        fill="none"
        stroke={GOLD}
        strokeWidth="2.2"
      />
      <g className="logo-idle">
        <path
          d="M22 28c4-6 10-8 14-6"
          fill="none"
          stroke={GOLD}
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M74 28c-4-6-10-8-14-6"
          fill="none"
          stroke={GOLD}
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <circle cx="78" cy="72" r="7" fill={PAPER} stroke={INK} strokeWidth="1.6" />
        <path d="M78 72V67" stroke={GOLD} strokeWidth="1.6" strokeLinecap="round" />
        <path d="M78 72h4" stroke={INK} strokeWidth="1.5" strokeLinecap="round" />
      </g>
    </LogoCanvas>
  );
}

/** t-gldrops 青光眼眼藥水 — drop plus a pressure ring. Classes, not brands. */
export function GlaucomaDropsLogo({ className }: LogoSvgProps) {
  return (
    <LogoCanvas className={className}>
      <BuddyBody mood="calm" />
      <circle
        cx="48"
        cy="50"
        r="20"
        fill="none"
        stroke={INK}
        strokeWidth="1.5"
        opacity="0.35"
      />
      <circle
        cx="48"
        cy="50"
        r="16"
        fill="none"
        stroke={GOLD}
        strokeWidth="1.8"
        opacity="0.85"
      />
      <g className="logo-idle">
        <path
          d="M72 14c7 2 11 9 9 16l-7 4-7-5c1-7 2-13 5-15z"
          fill={PAPER}
          stroke={INK}
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <path d="M76 34v7" stroke={INK} strokeWidth="1.9" strokeLinecap="round" />
        <ellipse cx="76" cy="47" rx="2.8" ry="3.8" fill={GOLD} stroke={INK} strokeWidth="1.4" />
        <path
          d="M48 78c0 5 0 8 0 10"
          stroke={INK}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <circle cx="48" cy="90" r="2.2" fill={GOLD} stroke={INK} strokeWidth="1.3" />
      </g>
    </LogoCanvas>
  );
}

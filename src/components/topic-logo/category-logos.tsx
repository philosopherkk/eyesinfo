import type { ReactNode } from "react";
import type { LogoSvgProps } from "./types";

const INK = "var(--logo-ink)";
const SCLERA = "var(--logo-sclera)";
const IRIS = "var(--logo-iris)";
const GOLD = "var(--logo-gold)";
const PAPER = "var(--logo-paper)";

export type BuddyMood = "smile" | "flat" | "grumpy" | "oh" | "calm";

export function LogoCanvas({
  children,
  className,
}: LogoSvgProps & { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 96 96"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      {children}
    </svg>
  );
}

export function BuddyBody({
  lookX = 0,
  lookY = 0,
  mood = "smile",
  scleraFill = SCLERA,
  irisFill = IRIS,
}: {
  lookX?: number;
  lookY?: number;
  mood?: BuddyMood;
  scleraFill?: string;
  irisFill?: string;
}) {
  const cx = 48 + lookX;
  const cy = 50 + lookY;
  return (
    <g className="logo-idle">
      <ellipse
        cx="48"
        cy="50"
        rx="30"
        ry="28"
        fill={scleraFill}
        stroke={INK}
        strokeWidth="2.8"
      />
      <circle
        cx={cx}
        cy={cy}
        r="13.2"
        fill={irisFill}
        stroke={INK}
        strokeWidth="2"
      />
      <circle cx={cx} cy={cy} r="6.1" fill={INK} />
      <circle cx={cx + 2.6} cy={cy - 2.8} r="2.15" fill={GOLD} />
      <BuddyMouth mood={mood} />
    </g>
  );
}

function BuddyMouth({ mood }: { mood: BuddyMood }) {
  switch (mood) {
    case "smile":
      return (
        <path
          d="M40 66c3.2 3.4 12.8 3.4 16 0"
          fill="none"
          stroke={INK}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      );
    case "flat":
      return (
        <path
          d="M41 67h14"
          fill="none"
          stroke={INK}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      );
    case "grumpy":
      return (
        <path
          d="M40 69c3.4-3.2 12.6-3.2 16 0"
          fill="none"
          stroke={INK}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      );
    case "oh":
      return (
        <ellipse
          cx="48"
          cy="68"
          rx="3.4"
          ry="4"
          fill={PAPER}
          stroke={INK}
          strokeWidth="2"
        />
      );
    case "calm":
      return (
        <path
          d="M42 67.5c2.4 1.6 9.6 1.6 12 0"
          fill="none"
          stroke={INK}
          strokeWidth="2.1"
          strokeLinecap="round"
        />
      );
    default: {
      const _never: never = mood;
      return _never;
    }
  }
}

export function GenericBuddyLogo({ className }: LogoSvgProps) {
  return (
    <LogoCanvas className={className}>
      <BuddyBody />
    </LogoCanvas>
  );
}

export function LensCategoryLogo({ className }: LogoSvgProps) {
  return (
    <LogoCanvas className={className}>
      <BuddyBody lookY={-1} />
      <g className="logo-idle">
        <circle
          cx="34"
          cy="48"
          r="11"
          fill="none"
          stroke={INK}
          strokeWidth="3.2"
        />
        <circle
          cx="62"
          cy="48"
          r="11"
          fill="none"
          stroke={INK}
          strokeWidth="3.2"
        />
        <path
          d="M45 48h6"
          stroke={INK}
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M23 46c-4 1-7 4-8 8"
          fill="none"
          stroke={GOLD}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M73 46c4 1 7 4 8 8"
          fill="none"
          stroke={GOLD}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </g>
    </LogoCanvas>
  );
}

export function LidCategoryLogo({ className }: LogoSvgProps) {
  return (
    <LogoCanvas className={className}>
      <BuddyBody mood="calm" lookY={1} />
      <path
        d="M20 38c8-14 48-14 56 0"
        fill="none"
        stroke={INK}
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M24 62c8 12 40 12 48 0"
        fill="none"
        stroke={INK}
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M70 28c2 6 1 10-2 13"
        fill="none"
        stroke={GOLD}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <ellipse cx="72" cy="44" rx="3.2" ry="4.4" fill={IRIS} stroke={INK} strokeWidth="1.6" />
    </LogoCanvas>
  );
}

export function GlaucomaCategoryLogo({ className }: LogoSvgProps) {
  return (
    <LogoCanvas className={className}>
      <BuddyBody mood="calm" />
      <circle
        cx="48"
        cy="50"
        r="22"
        fill="none"
        stroke={INK}
        strokeWidth="1.6"
        opacity="0.35"
      />
      <circle
        cx="48"
        cy="50"
        r="17"
        fill="none"
        stroke={GOLD}
        strokeWidth="1.8"
        opacity="0.8"
      />
      <path
        d="M48 78c0 6 0 10 0 12"
        stroke={INK}
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle cx="48" cy="90" r="2.4" fill={GOLD} stroke={INK} strokeWidth="1.4" />
    </LogoCanvas>
  );
}

export function RetinaCategoryLogo({ className }: LogoSvgProps) {
  return (
    <LogoCanvas className={className}>
      <BuddyBody />
      <path
        d="M22 58c8 10 44 10 52 0"
        fill="none"
        stroke={GOLD}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M26 64c7 8 37 8 44 0"
        fill="none"
        stroke={INK}
        strokeWidth="1.8"
        strokeLinecap="round"
        opacity="0.55"
      />
      <circle cx="48" cy="62" r="3" fill={GOLD} stroke={INK} strokeWidth="1.4" />
    </LogoCanvas>
  );
}

export function SurfaceCategoryLogo({ className }: LogoSvgProps) {
  return (
    <LogoCanvas className={className}>
      <BuddyBody lookX={1} />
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
      <path
        d="M34 30c6-3 14-3 20 1"
        fill="none"
        stroke={GOLD}
        strokeWidth="2"
        strokeLinecap="round"
      />
    </LogoCanvas>
  );
}

export function MaculaCategoryLogo({ className }: LogoSvgProps) {
  return (
    <LogoCanvas className={className}>
      <BuddyBody mood="calm" />
      <rect
        x="30"
        y="32"
        width="36"
        height="36"
        rx="3"
        fill="none"
        stroke={INK}
        strokeWidth="1.7"
        opacity="0.7"
      />
      <path d="M48 32v36M30 50h36" stroke={INK} strokeWidth="1.3" opacity="0.55" />
      <circle cx="48" cy="50" r="4.2" fill={GOLD} stroke={INK} strokeWidth="1.6" />
    </LogoCanvas>
  );
}

import { BuddyBody, LogoCanvas } from "@/components/topic-logo/category-logos";
import type { LogoSvgProps } from "./types";

const INK = "var(--logo-ink)";
const IRIS = "var(--logo-iris)";
const GOLD = "var(--logo-gold)";
const PAPER = "var(--logo-paper)";

/** t-presbyopia 老花 — reading glasses held out at arm’s length. */
export function PresbyopiaLogo({ className }: LogoSvgProps) {
  return (
    <LogoCanvas className={className}>
      <BuddyBody lookY={2} />
      <g className="logo-idle">
        <circle
          cx="34"
          cy="62"
          r="9"
          fill={IRIS}
          fillOpacity="0.45"
          stroke={INK}
          strokeWidth="2.4"
        />
        <circle
          cx="58"
          cy="62"
          r="9"
          fill={IRIS}
          fillOpacity="0.45"
          stroke={INK}
          strokeWidth="2.4"
        />
        <path d="M43 62h6" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
        <path
          d="M25 62c-6 2-8 8-6 12"
          fill="none"
          stroke={GOLD}
          strokeWidth="2"
          strokeLinecap="round"
        />
        <rect x="70" y="68" width="14" height="12" rx="1.5" fill={PAPER} stroke={INK} strokeWidth="1.6" />
        <path d="M73 72h8M73 76h6" stroke={IRIS} strokeWidth="1.3" strokeLinecap="round" />
      </g>
    </LogoCanvas>
  );
}

/** t-tacrolimus-eyelid — calm lid with a plain ointment ribbon. No tube brand. */
export function TacrolimusLidLogo({ className }: LogoSvgProps) {
  return (
    <LogoCanvas className={className}>
      <BuddyBody mood="calm" lookY={1} />
      <path
        d="M22 36c8-12 44-12 52 0"
        fill="none"
        stroke={INK}
        strokeWidth="3"
        strokeLinecap="round"
      />
      <g className="logo-idle">
        <path
          d="M28 30c10 6 30 6 40 0"
          fill="none"
          stroke={GOLD}
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <ellipse cx="74" cy="68" rx="8" ry="5" fill={GOLD} stroke={INK} strokeWidth="1.7" />
        <path d="M70 68h8" stroke={PAPER} strokeWidth="1.6" strokeLinecap="round" />
      </g>
    </LogoCanvas>
  );
}

/** t-ptk 清晨角膜劇痛 — sunrise and a calm surface shield. */
export function PtkLogo({ className }: LogoSvgProps) {
  return (
    <LogoCanvas className={className}>
      <BuddyBody mood="flat" lookY={1} />
      <path
        d="M24 40c10-14 38-14 48 0"
        fill="none"
        stroke={IRIS}
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        d="M26 40c9-12 35-12 44 0"
        fill="none"
        stroke={INK}
        strokeWidth="2"
        strokeLinecap="round"
      />
      <g className="logo-idle">
        <path
          d="M14 78c6-10 16-10 22 0"
          fill={GOLD}
          stroke={INK}
          strokeWidth="1.7"
        />
        <path
          d="M18 70v-4M25 68v-5M32 70v-4"
          stroke={GOLD}
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M68 22l6 6M74 22l-6 6"
          stroke={GOLD}
          strokeWidth="2"
          strokeLinecap="round"
        />
      </g>
    </LogoCanvas>
  );
}

/** t-rd 視網膜脫離 — dignified curtain fold. No joke, no gore. */
export function RetinalDetachmentLogo({ className }: LogoSvgProps) {
  return (
    <LogoCanvas className={className}>
      <BuddyBody mood="calm" />
      <path
        d="M22 62c6-2 10 6 16 2 8-6 14 4 22-1 6-4 12 2 16-2"
        fill="none"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M24 70c8 4 16-2 24 2 8 4 16-3 24 1"
        fill="none"
        stroke={GOLD}
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M48 78v8"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </LogoCanvas>
  );
}

/** t-entropion 真性內翻 — lid rolled in, lashes toward the eye. */
export function EntropionLogo({ className }: LogoSvgProps) {
  return (
    <LogoCanvas className={className}>
      <BuddyBody mood="flat" lookY={2} />
      <path
        d="M24 64c10 10 38 10 48 0"
        fill="none"
        stroke={INK}
        strokeWidth="3"
        strokeLinecap="round"
      />
      <g className="logo-idle">
        <path
          d="M32 62l-2 10M42 66l-1 10M54 66l1 10M64 62l2 10"
          stroke={INK}
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M30 58c8 4 28 4 36 0"
          fill="none"
          stroke={GOLD}
          strokeWidth="2"
          strokeLinecap="round"
        />
      </g>
    </LogoCanvas>
  );
}

/** t-epiblepharon 假性內翻 — skin fold pushes lashes; lid edge stays put. */
export function EpiblepharonLogo({ className }: LogoSvgProps) {
  return (
    <LogoCanvas className={className}>
      <BuddyBody mood="smile" lookY={1} />
      <path
        d="M24 62c10 8 38 8 48 0"
        fill="none"
        stroke={INK}
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <g className="logo-idle">
        <path
          d="M22 70c12 8 40 8 52 0"
          fill={GOLD}
          fillOpacity="0.55"
          stroke={INK}
          strokeWidth="1.8"
        />
        <path
          d="M34 66l2-8M48 68v-9M62 66l-2-8"
          stroke={INK}
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </g>
    </LogoCanvas>
  );
}

/** t-ptosis 上瞼下垂 — one lid sits low. Calm, not comic. */
export function PtosisLogo({ className }: LogoSvgProps) {
  return (
    <LogoCanvas className={className}>
      <BuddyBody mood="calm" lookY={3} />
      <path
        d="M22 40c10-6 42-2 52 8"
        fill={PAPER}
        stroke={INK}
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M26 44c12-2 32 2 44 8"
        fill="none"
        stroke={GOLD}
        strokeWidth="2"
        strokeLinecap="round"
      />
    </LogoCanvas>
  );
}

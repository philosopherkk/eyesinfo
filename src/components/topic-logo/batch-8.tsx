import { BuddyBody, LogoCanvas } from "@/components/topic-logo/category-logos";
import type { LogoSvgProps } from "./types";

const INK = "var(--logo-ink)";
const SCLERA = "var(--logo-sclera)";
const IRIS = "var(--logo-iris)";
const GOLD = "var(--logo-gold)";
const PAPER = "var(--logo-paper)";

/** t-nystagmus 眼球震顫 — Eyeball Buddy flanked by crisp rhythmic side-to-side motion arcs and a null-point balance marker. */
export function NystagmusLogo({ className }: LogoSvgProps) {
  return (
    <LogoCanvas className={className}>
      <BuddyBody mood="oh" lookX={-3} />
      <g className="logo-idle">
        <path
          d="M16 38c-5 7-5 17 0 24M10 42c-3 5-3 11 0 16"
          fill="none"
          stroke={GOLD}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M80 38c5 7 5 17 0 24M86 42c3 5 3 11 0 16"
          fill="none"
          stroke={GOLD}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M32 16h32"
          stroke={INK}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M37 11.5L31 16l6 4.5M59 11.5L65 16l-6 4.5"
          fill="none"
          stroke={INK}
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="48" cy="16" r="2.6" fill={GOLD} stroke={INK} strokeWidth="1.5" />
      </g>
    </LogoCanvas>
  );
}

/** t-ocular-tumours 眼睛腫瘤 — dignified clinical emblem: calm globe cross-section with focal evaluation reticle. */
export function OcularTumoursLogo({ className }: LogoSvgProps) {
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
      <circle
        cx="46"
        cy="50"
        r="22"
        fill={SCLERA}
        stroke={INK}
        strokeWidth="2.6"
      />
      <path
        d="M27 39c-5 6-5 16 0 22"
        fill={IRIS}
        fillOpacity="0.45"
        stroke={INK}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <ellipse
        cx="31"
        cy="50"
        rx="4"
        ry="8.5"
        fill={IRIS}
        stroke={INK}
        strokeWidth="1.8"
      />
      <path
        d="M55 37c6 3 9 8 9 13s-3 10-9 13"
        fill="none"
        stroke={INK}
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.45"
      />
      <path
        d="M58 43c3.8 1.5 5.5 4 5.5 7s-1.7 5.5-5.5 7c-2.6-2-3.5-4.4-3.5-7s.9-5 3.5-7z"
        fill={GOLD}
        stroke={INK}
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <circle
        cx="59"
        cy="50"
        r="11.5"
        fill="none"
        stroke={GOLD}
        strokeWidth="2"
        strokeDasharray="4 3"
      />
      <circle cx="71" cy="24" r="7.5" fill={SCLERA} stroke={INK} strokeWidth="1.9" />
      <path
        d="M71 20v8M67 24h8"
        stroke={INK}
        strokeWidth="2.1"
        strokeLinecap="round"
      />
    </LogoCanvas>
  );
}

/** t-macular-hole 黃斑裂孔 — attentive Eyeball Buddy with a clean OCT foveal notch card and mini Amsler grid. */
export function MacularHoleLogo({ className }: LogoSvgProps) {
  return (
    <LogoCanvas className={className}>
      <BuddyBody mood="oh" lookY={2} />
      <g className="logo-idle">
        <rect
          x="10"
          y="64"
          width="42"
          height="22"
          rx="5"
          fill={PAPER}
          stroke={INK}
          strokeWidth="2.1"
        />
        <path
          d="M15 73h10l3.5 6.5h5L37 73h10"
          fill="none"
          stroke={GOLD}
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M15 80h32"
          stroke={INK}
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <circle cx="31" cy="74" r="2.2" fill={INK} />
        <rect
          x="64"
          y="12"
          width="20"
          height="20"
          rx="4"
          fill={PAPER}
          stroke={INK}
          strokeWidth="1.9"
        />
        <path
          d="M70.5 12v20M77.5 12v20M64 18.5h20M64 25.5h20"
          stroke={INK}
          strokeWidth="1.1"
          opacity="0.5"
        />
        <circle cx="74" cy="22" r="3" fill={GOLD} stroke={INK} strokeWidth="1.5" />
      </g>
    </LogoCanvas>
  );
}

/** t-erm 黃斑前膜 — Eyeball Buddy peeking beside a crinkled cellophane-like membrane sheet and wavy grid swatch. */
export function ErmLogo({ className }: LogoSvgProps) {
  return (
    <LogoCanvas className={className}>
      <BuddyBody mood="flat" lookX={2} lookY={-1} />
      <g className="logo-idle">
        <path
          d="M52 12c9-3 22-2 32 5-3 10-4 20-2 29-10-4-20-3-30 1-2-11-2-23 0-35z"
          fill={IRIS}
          fillOpacity="0.28"
          stroke={INK}
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M56 21c6-2 12 3 18 0 3-1.5 6-1.5 8 0M55 31c6 2 11-3 17 0 4 2 7 1 10-1M57 40c5-2 11 2 17-1"
          fill="none"
          stroke={GOLD}
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        <rect
          x="10"
          y="64"
          width="24"
          height="22"
          rx="4"
          fill={PAPER}
          stroke={INK}
          strokeWidth="2"
        />
        <path
          d="M14 70c4-2 6 2 10 0s4-2 6 0M14 75c4-2 6 2 10 0s4-2 6 0M14 80c4-2 6 2 10 0s4-2 6 0"
          fill="none"
          stroke={INK}
          strokeWidth="1.7"
          strokeLinecap="round"
        />
        <path
          d="M22 66c-1.5 4 1.5 10 0 18"
          fill="none"
          stroke={GOLD}
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </g>
    </LogoCanvas>
  );
}

/** t-mlt 微脈衝激光小梁成形術 — calm Eyeball Buddy receiving gentle segmented micropulse laser dots toward a drainage mesh. */
export function MltLogo({ className }: LogoSvgProps) {
  return (
    <LogoCanvas className={className}>
      <BuddyBody mood="calm" lookX={-2} lookY={-1} />
      <g className="logo-idle">
        <path
          d="M10 18h6v-6h6v6h6v-6h6v6h4"
          fill="none"
          stroke={GOLD}
          strokeWidth="2.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M14 28l18 12"
          stroke={GOLD}
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray="3.5 4.5"
        />
        <path
          d="M14 28l18 12"
          stroke={INK}
          strokeWidth="1.3"
          strokeLinecap="round"
          strokeDasharray="3.5 4.5"
        />
        <path
          d="M72 34c5 8 5 22 0 30"
          fill="none"
          stroke={INK}
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeDasharray="3 3.5"
        />
        <path
          d="M78 44h10M78 52h10"
          stroke={GOLD}
          strokeWidth="2.3"
          strokeLinecap="round"
        />
        <path
          d="M84 40l4 4-4 4M84 48l4 4-4 4"
          fill="none"
          stroke={INK}
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </LogoCanvas>
  );
}

/** t-elt-migs 準分子激光小梁造口與 MIGS — smiling Eyeball Buddy with a tidy micro-stent bypass channel and pinpoint beam. */
export function EltMigsLogo({ className }: LogoSvgProps) {
  return (
    <LogoCanvas className={className}>
      <BuddyBody mood="smile" lookX={2} />
      <g className="logo-idle">
        <path
          d="M66 36l16-14"
          stroke={GOLD}
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <circle cx="84" cy="20" r="3.2" fill={GOLD} stroke={INK} strokeWidth="1.6" />
        <path
          d="M68 58h15c2.8 0 5 2.2 5 5v4c0 2.8-2.2 5-5 5H68z"
          fill={PAPER}
          stroke={INK}
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
        <path
          d="M72 65h11"
          stroke={GOLD}
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <path
          d="M65 56v18"
          stroke={INK}
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <path
          d="M12 66c5 3 9 3 14 0M14 73c4 2.5 8 2.5 12 0"
          fill="none"
          stroke={IRIS}
          strokeWidth="2.3"
          strokeLinecap="round"
        />
      </g>
    </LogoCanvas>
  );
}

/** t-pal-stairs 遠視與漸進鏡：落樓梯 — wide-eyed Eyeball Buddy in progressive-lens glasses looking carefully down a 3-step staircase. */
export function PalStairsLogo({ className }: LogoSvgProps) {
  return (
    <LogoCanvas className={className}>
      <BuddyBody mood="oh" lookY={3} />
      <g className="logo-idle">
        <rect
          x="19"
          y="34"
          width="25"
          height="19"
          rx="7"
          fill={PAPER}
          fillOpacity="0.45"
          stroke={INK}
          strokeWidth="2.6"
        />
        <rect
          x="52"
          y="34"
          width="25"
          height="19"
          rx="7"
          fill={PAPER}
          fillOpacity="0.45"
          stroke={INK}
          strokeWidth="2.6"
        />
        <path
          d="M44 43h8"
          stroke={INK}
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <path
          d="M23 45c5 2 12 2 17 0M56 45c5 2 12 2 17 0"
          fill="none"
          stroke={GOLD}
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M54 86V76h10V66h10V56h12v30z"
          fill={PAPER}
          stroke={INK}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          d="M56 76h8M66 66h8M76 56h8"
          stroke={GOLD}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </g>
    </LogoCanvas>
  );
}

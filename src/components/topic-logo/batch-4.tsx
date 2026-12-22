import { BuddyBody, LogoCanvas } from "@/components/topic-logo/category-logos";
import type { LogoSvgProps } from "./types";

const INK = "var(--logo-ink)";
const SCLERA = "var(--logo-sclera)";
const IRIS = "var(--logo-iris)";
const GOLD = "var(--logo-gold)";
const PAPER = "var(--logo-paper)";

/** t-nldo 鼻淚管阻塞與溢淚 — tears overflow a clogged inner-corner drain. */
export function NldoLogo({ className }: LogoSvgProps) {
  return (
    <LogoCanvas className={className}>
      <BuddyBody mood="oh" lookX={-2} lookY={1} />
      <g className="logo-idle">
        <path
          d="M22 46c-1 8 1 14 4 20"
          fill="none"
          stroke={IRIS}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <ellipse cx="24" cy="70" rx="3.4" ry="4.6" fill={GOLD} stroke={INK} strokeWidth="1.5" />
        <ellipse cx="18" cy="80" rx="2.6" ry="3.4" fill={GOLD} stroke={INK} strokeWidth="1.4" />
        <path
          d="M70 62c6 2 10 8 8 14"
          fill="none"
          stroke={INK}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M74 78h10"
          stroke={GOLD}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M76 74l6 8M82 74l-6 8"
          stroke={INK}
          strokeWidth="1.7"
          strokeLinecap="round"
        />
      </g>
    </LogoCanvas>
  );
}

/** t-strab 斜視與弱視 — two gazes that miss the same target. Calm, not comic. */
export function StrabLogo({ className }: LogoSvgProps) {
  return (
    <LogoCanvas className={className}>
      <BuddyBody mood="calm" lookX={-5} />
      <g className="logo-idle">
        <ellipse
          cx="78"
          cy="58"
          rx="12"
          ry="11"
          fill={SCLERA}
          stroke={INK}
          strokeWidth="2.2"
        />
        <circle cx="82" cy="58" r="5.2" fill={IRIS} stroke={INK} strokeWidth="1.6" />
        <circle cx="82" cy="58" r="2.4" fill={INK} />
        <circle cx="83.2" cy="56.8" r="0.9" fill={GOLD} />
        <path
          d="M28 22h10M33 17v10"
          stroke={GOLD}
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </g>
    </LogoCanvas>
  );
}

/** t-child 兒童視力里程碑 — growth ticks beside a small buddy. A guide, not a score. */
export function ChildLogo({ className }: LogoSvgProps) {
  return (
    <LogoCanvas className={className}>
      <BuddyBody mood="smile" lookY={-1} />
      <g className="logo-idle">
        <path d="M14 18v62" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
        <path
          d="M14 28h8M14 42h6M14 56h8M14 70h6"
          stroke={GOLD}
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="78" cy="22" r="6" fill={PAPER} stroke={INK} strokeWidth="1.7" />
        <path
          d="M75 22c1.2 1.6 4.8 1.6 6 0"
          fill="none"
          stroke={INK}
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <circle cx="76.2" cy="20.4" r="0.9" fill={INK} />
        <circle cx="79.8" cy="20.4" r="0.9" fill={INK} />
      </g>
    </LogoCanvas>
  );
}

/** t-cl 隱形眼鏡 — clear lens disc; water stays off while wearing. No brand. */
export function ContactLensLogo({ className }: LogoSvgProps) {
  return (
    <LogoCanvas className={className}>
      <BuddyBody mood="flat" lookY={1} />
      <circle
        cx="48"
        cy="50"
        r="18"
        fill={IRIS}
        fillOpacity="0.28"
        stroke={GOLD}
        strokeWidth="2.2"
      />
      <g className="logo-idle">
        <path
          d="M74 16c6 8 6 16 0 22-6-6-6-14 0-22z"
          fill={IRIS}
          stroke={INK}
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <path
          d="M68 18l14 18M82 18L68 36"
          stroke={INK}
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <rect
          x="10"
          y="68"
          width="18"
          height="12"
          rx="3"
          fill={PAPER}
          stroke={INK}
          strokeWidth="1.6"
        />
        <path d="M14 74h10" stroke={GOLD} strokeWidth="1.5" strokeLinecap="round" />
      </g>
    </LogoCanvas>
  );
}

/** t-steroid 類固醇眼藥水 — prescription drop with a short clock. No leftover reuse. */
export function SteroidLogo({ className }: LogoSvgProps) {
  return (
    <LogoCanvas className={className}>
      <BuddyBody mood="calm" lookX={2} />
      <g className="logo-idle">
        <path
          d="M70 12c8 2 12 10 10 18l-8 4-8-6c1-8 2-14 6-16z"
          fill={PAPER}
          stroke={INK}
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path d="M74 34v7" stroke={INK} strokeWidth="2" strokeLinecap="round" />
        <ellipse cx="74" cy="47" rx="3" ry="4.2" fill={GOLD} stroke={INK} strokeWidth="1.5" />
        <circle cx="18" cy="74" r="9" fill={PAPER} stroke={INK} strokeWidth="1.8" />
        <path d="M18 74V67" stroke={GOLD} strokeWidth="1.8" strokeLinecap="round" />
        <path d="M18 74h5.5" stroke={INK} strokeWidth="1.6" strokeLinecap="round" />
        <path
          d="M12 62h12"
          stroke={INK}
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </g>
    </LogoCanvas>
  );
}

/** t-ted 甲狀腺眼疾 — dignified lid retraction and a quiet thyroid mark. No joke. */
export function TedLogo({ className }: LogoSvgProps) {
  return (
    <LogoCanvas className={className}>
      <BuddyBody mood="calm" lookY={-1} />
      <path
        d="M20 34c10-16 46-16 56 0"
        fill="none"
        stroke={INK}
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M24 64c8 8 40 8 48 0"
        fill="none"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M26 38c8-8 36-8 44 0"
        fill="none"
        stroke={GOLD}
        strokeWidth="2"
        strokeLinecap="round"
      />
      <g className="logo-idle">
        <path
          d="M72 18c6 0 10 4 10 8 0 3-2 5-5 6 3 1 5 3 5 6 0 4-4 8-10 8"
          fill="none"
          stroke={INK}
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M72 18c-6 0-10 4-10 8 0 3 2 5 5 6-3 1-5 3-5 6 0 4 4 8 10 8"
          fill="none"
          stroke={GOLD}
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </g>
    </LogoCanvas>
  );
}

/** t-roles 眼科專科／視光／配鏡 — three role badges. Education, not a ranking. */
export function RolesLogo({ className }: LogoSvgProps) {
  return (
    <LogoCanvas className={className}>
      <BuddyBody mood="smile" lookY={-1} />
      <g className="logo-idle">
        <rect x="8" y="68" width="22" height="16" rx="3" fill={PAPER} stroke={INK} strokeWidth="1.6" />
        <path d="M19 71v10M14 76h10" stroke={GOLD} strokeWidth="1.8" strokeLinecap="round" />
        <rect x="37" y="68" width="22" height="16" rx="3" fill={PAPER} stroke={INK} strokeWidth="1.6" />
        <circle cx="44" cy="76" r="3.2" fill="none" stroke={INK} strokeWidth="1.5" />
        <circle cx="52" cy="76" r="3.2" fill="none" stroke={INK} strokeWidth="1.5" />
        <path d="M47.2 76h1.6" stroke={INK} strokeWidth="1.3" strokeLinecap="round" />
        <rect x="66" y="68" width="22" height="16" rx="3" fill={PAPER} stroke={INK} strokeWidth="1.6" />
        <rect
          x="70"
          y="72"
          width="14"
          height="8"
          rx="2"
          fill="none"
          stroke={GOLD}
          strokeWidth="1.6"
        />
      </g>
    </LogoCanvas>
  );
}

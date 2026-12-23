import { BuddyBody, LogoCanvas } from "@/components/topic-logo/category-logos";
import type { LogoSvgProps } from "./types";

const INK = "var(--logo-ink)";
const IRIS = "var(--logo-iris)";
const GOLD = "var(--logo-gold)";
const PAPER = "var(--logo-paper)";

/** t-ivt-day 抗血管內皮生長因子注射當日過程 — reassured Eyeball Buddy with prep drop, sterile cap edge, and day checklist badge. */
export function IvtDayLogo({ className }: LogoSvgProps) {
  return (
    <LogoCanvas className={className}>
      <BuddyBody mood="calm" lookX={-2} />
      <g className="logo-idle">
        <path
          d="M22 28c6-12 20-16 32-14 6 1 11 4 15 9H22z"
          fill={IRIS}
          fillOpacity="0.45"
          stroke={INK}
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
        <path
          d="M16 34c4.5 6 4.5 11.5 0 15.5-4.5-4-4.5-9.5 0-15.5z"
          fill={GOLD}
          stroke={INK}
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <rect
          x="60"
          y="58"
          width="26"
          height="28"
          rx="5"
          fill={PAPER}
          stroke={INK}
          strokeWidth="2"
        />
        <path
          d="M66 68l3.5 3.5 7-7"
          fill="none"
          stroke={GOLD}
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M66 78h14"
          stroke={INK}
          strokeWidth="2"
          strokeLinecap="round"
        />
      </g>
    </LogoCanvas>
  );
}

/** t-chalazion-day 霰粒腫切開刮除當日過程 — relieved Eyeball Buddy with a neat gauze pad & tape and clinic-day timer badge. */
export function ChalazionDayLogo({ className }: LogoSvgProps) {
  return (
    <LogoCanvas className={className}>
      <BuddyBody mood="smile" lookY={1} />
      <g className="logo-idle">
        <rect
          x="36"
          y="16"
          width="32"
          height="18"
          rx="6"
          fill={PAPER}
          stroke={INK}
          strokeWidth="2.1"
          transform="rotate(-12 52 25)"
        />
        <path
          d="M44 19l16 10M44 29l16-10"
          stroke={GOLD}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <circle cx="76" cy="74" r="10.5" fill={PAPER} stroke={INK} strokeWidth="2" />
        <path
          d="M76 68v6l4.5 2.5"
          fill="none"
          stroke={GOLD}
          strokeWidth="2.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M12 68c4 4 10 4 14 0"
          fill="none"
          stroke={IRIS}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </g>
    </LogoCanvas>
  );
}

/** t-barrier-laser 氬激光視網膜屏障光凝當日過程 — focused Eyeball Buddy beside a laser-dot barrier ring sealing a tiny retinal notch. */
export function BarrierLaserLogo({ className }: LogoSvgProps) {
  return (
    <LogoCanvas className={className}>
      <BuddyBody mood="calm" lookX={2} />
      <g className="logo-idle">
        <circle cx="72" cy="24" r="13.5" fill={PAPER} stroke={INK} strokeWidth="2" />
        <circle
          cx="72"
          cy="24"
          r="9"
          fill="none"
          stroke={GOLD}
          strokeWidth="2.6"
          strokeDasharray="2.5 3.6"
          strokeLinecap="round"
        />
        <path
          d="M68 26c1.5-4.5 6.5-4.5 8 0"
          fill="none"
          stroke={INK}
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M12 22l18 14"
          stroke={GOLD}
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <path
          d="M16 14l4 4M10 30l4-4"
          stroke={GOLD}
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M28 84h40M36 84v-5M60 84v-5"
          stroke={INK}
          strokeWidth="2.3"
          strokeLinecap="round"
        />
      </g>
    </LogoCanvas>
  );
}

/** t-yag-cap 後囊切開當日 — cheerful Eyeball Buddy at a mini slit-lamp rest with a crisp cleared central window sparkle. */
export function YagCapLogo({ className }: LogoSvgProps) {
  return (
    <LogoCanvas className={className}>
      <BuddyBody mood="smile" lookY={-1} />
      <g className="logo-idle">
        <path
          d="M18 84h60M28 84v-7M68 84v-7"
          stroke={INK}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M34 79c8 3 20 3 28 0"
          fill="none"
          stroke={GOLD}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <circle cx="76" cy="22" r="10.5" fill={PAPER} stroke={INK} strokeWidth="2" />
        <path
          d="M76 15v14M69 22h14"
          stroke={GOLD}
          strokeWidth="2.3"
          strokeLinecap="round"
        />
        <path
          d="M71.5 17.5l9 9M80.5 17.5l-9 9"
          stroke={INK}
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <circle cx="18" cy="22" r="8.5" fill={PAPER} stroke={INK} strokeWidth="1.9" />
        <path
          d="M18 17v5l3.5 2"
          fill="none"
          stroke={GOLD}
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </LogoCanvas>
  );
}

/** t-cataract-day 白內障手術與人工晶體植入當日過程 — smiling Eyeball Buddy in a clinic surgical cap with a clear ventilated eye shield. */
export function CataractDayLogo({ className }: LogoSvgProps) {
  return (
    <LogoCanvas className={className}>
      <BuddyBody mood="smile" />
      <g className="logo-idle">
        <path
          d="M22 30c4-14 16-20 26-20s22 6 26 20H22z"
          fill={IRIS}
          fillOpacity="0.55"
          stroke={INK}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          d="M23 28h50"
          stroke={GOLD}
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <ellipse
          cx="72"
          cy="72"
          rx="14"
          ry="11"
          fill={PAPER}
          stroke={INK}
          strokeWidth="2.1"
          transform="rotate(-22 72 72)"
        />
        <circle cx="67" cy="70" r="1.6" fill={INK} />
        <circle cx="72" cy="68" r="1.6" fill={INK} />
        <circle cx="77" cy="71" r="1.6" fill={INK} />
        <circle cx="71" cy="75" r="1.6" fill={INK} />
        <path
          d="M64 60l14-6"
          stroke={GOLD}
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <path
          d="M16 18v8M12 22h8"
          stroke={GOLD}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </g>
    </LogoCanvas>
  );
}

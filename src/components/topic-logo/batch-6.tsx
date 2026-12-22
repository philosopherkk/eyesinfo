import { BuddyBody, LogoCanvas } from "@/components/topic-logo/category-logos";
import type { LogoSvgProps } from "./types";

const INK = "var(--logo-ink)";
const SCLERA = "var(--logo-sclera)";
const IRIS = "var(--logo-iris)";
const GOLD = "var(--logo-gold)";
const PAPER = "var(--logo-paper)";
const BLUSH = "var(--logo-blush)";

/** t-migraine 偏頭痛與眼科 — Eyeball Buddy eyeing a shimmering zigzag visual aura. */
export function MigraineLogo({ className }: LogoSvgProps) {
  return (
    <LogoCanvas className={className}>
      <BuddyBody mood="oh" lookX={3} lookY={-2} />
      <g className="logo-idle">
        <path
          d="M54 12l7 4-4 8 8 4-5 8 7 5-6 7"
          fill="none"
          stroke={INK}
          strokeWidth="4.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M54 12l7 4-4 8 8 4-5 8 7 5-6 7"
          fill="none"
          stroke={GOLD}
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M72 20l5-3M78 32h5M74 44l5 3"
          stroke={GOLD}
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M12 24c4-5 10-7 16-6"
          fill="none"
          stroke={IRIS}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M10 32c3-4 8-5 13-4"
          fill="none"
          stroke={INK}
          strokeWidth="1.7"
          strokeLinecap="round"
          opacity="0.7"
        />
      </g>
    </LogoCanvas>
  );
}

/** t-strabsx 斜視手術 — balanced eye-muscle ribbons aligning a smiling buddy straight ahead. */
export function StrabSurgeryLogo({ className }: LogoSvgProps) {
  return (
    <LogoCanvas className={className}>
      <path
        d="M8 44h16v12H8z"
        fill={IRIS}
        stroke={INK}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M72 44h16v12H72z"
        fill={IRIS}
        stroke={INK}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M14 44v12M82 44v12"
        stroke={GOLD}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <BuddyBody mood="smile" />
      <g className="logo-idle">
        <path
          d="M48 10v8M48 82v6M38 14h20"
          stroke={GOLD}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <circle
          cx="48"
          cy="14"
          r="2.4"
          fill={PAPER}
          stroke={INK}
          strokeWidth="1.6"
        />
      </g>
    </LogoCanvas>
  );
}

/** t-scleritis 表層鞏膜炎與鞏膜炎 — deep vs superficial scleral bands with calm inspection lens. */
export function ScleritisLogo({ className }: LogoSvgProps) {
  return (
    <LogoCanvas className={className}>
      <BuddyBody mood="flat" lookX={-2} scleraFill={BLUSH} />
      <path
        d="M66 34c7 8 7 24 0 32"
        fill="none"
        stroke={INK}
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M72 32c8 10 8 26 0 36"
        fill="none"
        stroke={GOLD}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M24 44c5 2 8 4 10 8M23 54c5-1 8 0 11 2"
        fill="none"
        stroke={INK}
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.7"
      />
      <g className="logo-idle">
        <circle
          cx="74"
          cy="74"
          r="9"
          fill={PAPER}
          stroke={INK}
          strokeWidth="2"
        />
        <circle
          cx="74"
          cy="74"
          r="4.2"
          fill={GOLD}
          fillOpacity="0.65"
          stroke={INK}
          strokeWidth="1.5"
        />
        <path
          d="M80.5 80.5L88 88"
          stroke={INK}
          strokeWidth="2.6"
          strokeLinecap="round"
        />
      </g>
    </LogoCanvas>
  );
}

/** t-gca 巨細胞動脈炎 — dignified clinical emblem: calm eye silhouette and temporal artery pulse. */
export function GcaLogo({ className }: LogoSvgProps) {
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
        d="M20 56c8-13 20-19 32-19s24 6 30 19c-6 13-18 19-30 19S28 69 20 56z"
        fill={SCLERA}
        stroke={INK}
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <circle
        cx="52"
        cy="56"
        r="11.5"
        fill={IRIS}
        stroke={INK}
        strokeWidth="2"
      />
      <circle cx="52" cy="56" r="5" fill={INK} />
      <circle cx="54.2" cy="53.8" r="1.7" fill={GOLD} />
      <path
        d="M18 32c8-8 16-4 22-10 6-6 14-2 20-8"
        fill="none"
        stroke={INK}
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="M18 32c8-8 16-4 22-10 6-6 14-2 20-8"
        fill="none"
        stroke={GOLD}
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <circle cx="40" cy="22" r="3.4" fill={GOLD} stroke={INK} strokeWidth="1.6" />
      <circle cx="72" cy="24" r="7.5" fill={SCLERA} stroke={INK} strokeWidth="1.9" />
      <path
        d="M72 20v8M68 24h8"
        stroke={INK}
        strokeWidth="2.1"
        strokeLinecap="round"
      />
    </LogoCanvas>
  );
}

/** t-chem 化學性眼損傷 — dignified clinical emblem: immediate continuous water-flush irrigation. */
export function ChemBurnLogo({ className }: LogoSvgProps) {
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
        d="M20 60c8-11 19-16 30-16s22 5 28 16c-6 11-17 16-28 16s-22-5-30-16z"
        fill={SCLERA}
        stroke={INK}
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <circle
        cx="50"
        cy="60"
        r="10.2"
        fill={IRIS}
        stroke={INK}
        strokeWidth="2"
      />
      <circle cx="50" cy="60" r="4.6" fill={INK} />
      <path
        d="M26 16c0 12 4 19 10 25"
        fill="none"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M36 16c0 12 4 19 10 25"
        fill="none"
        stroke={GOLD}
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <path
        d="M46 16c0 11 3 18 8 24"
        fill="none"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M24 44c3.4 4.4 3.4 8.6 0 11.6-3.4-3-3.4-7.2 0-11.6z"
        fill={IRIS}
        stroke={INK}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <circle cx="72" cy="24" r="7.5" fill={SCLERA} stroke={INK} strokeWidth="1.9" />
      <path
        d="M72 20v8M68 24h8"
        stroke={INK}
        strokeWidth="2.1"
        strokeLinecap="round"
      />
    </LogoCanvas>
  );
}

/** t-high-myopia-pathology 高度近視的長遠風險 — axially elongated Eyeball Buddy with axial ruler and posterior retinal check arc. */
export function HighMyopiaPathologyLogo({ className }: LogoSvgProps) {
  return (
    <LogoCanvas className={className}>
      <g className="logo-idle">
        <ellipse
          cx="48"
          cy="44"
          rx="35"
          ry="23"
          fill={SCLERA}
          stroke={INK}
          strokeWidth="2.8"
        />
        <path
          d="M74 28c6 10 6 22 0 32"
          fill="none"
          stroke={GOLD}
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <circle
          cx="34"
          cy="44"
          r="11.5"
          fill={IRIS}
          stroke={INK}
          strokeWidth="2"
        />
        <circle cx="34" cy="44" r="5.2" fill={INK} />
        <circle cx="36.2" cy="41.8" r="1.9" fill={GOLD} />
        <path
          d="M42 58c3 2.2 10 2.2 13 0"
          fill="none"
          stroke={INK}
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        <path
          d="M12 31c-4 8-4 18 0 26"
          fill="none"
          stroke={INK}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <circle cx="75" cy="44" r="3" fill={PAPER} stroke={INK} strokeWidth="1.6" />
      </g>
      <path
        d="M14 78h68"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M14 73v10M82 73v10M31 75v6M48 74v8M65 75v6"
        stroke={GOLD}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </LogoCanvas>
  );
}

/** t-keratoconus 圓錐角膜 — Eyeball Buddy sporting a clear conical corneal peak with topography rings and crosslink spark. */
export function KeratoconusLogo({ className }: LogoSvgProps) {
  return (
    <LogoCanvas className={className}>
      <BuddyBody mood="oh" lookY={-2} />
      <path
        d="M28 28c8-3 14-14 20-16 6 2 12 13 20 16"
        fill={IRIS}
        fillOpacity="0.65"
        stroke={INK}
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M36 24c4-3 8-8 12-9 4 1 8 6 12 9"
        fill="none"
        stroke={GOLD}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <g className="logo-idle">
        <path
          d="M74 16h12M80 10v12"
          stroke={GOLD}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M75.5 11.5l9 9M84.5 11.5l-9 9"
          stroke={INK}
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M14 74c5-4 11-4 16 0"
          fill="none"
          stroke={GOLD}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M16 80c4-3 8-3 12 0"
          fill="none"
          stroke={INK}
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </g>
    </LogoCanvas>
  );
}

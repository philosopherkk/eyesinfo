import type { ReactNode } from "react";
import { getTopic } from "@/data/topics";
import { cn } from "@/lib/utils";
import {
  AllergyLogo,
  CataractLogo,
  ChalazionLogo,
  DemodexLogo,
  MyopiaLogo,
  VegfLogo,
  WarmCompressLogo,
} from "./batch-1";
import {
  DropsLogo,
  DryLadderLogo,
  EarlyAngleLogo,
  IolLogo,
  MultifocalLogo,
  OctMaculaLogo,
  YagLogo,
} from "./batch-2";
import {
  EntropionLogo,
  EpiblepharonLogo,
  PresbyopiaLogo,
  PtosisLogo,
  PtkLogo,
  RetinalDetachmentLogo,
  TacrolimusLidLogo,
} from "./batch-3";
import {
  ChildLogo,
  ContactLensLogo,
  NldoLogo,
  RolesLogo,
  SteroidLogo,
  StrabLogo,
  TedLogo,
} from "./batch-4";
import {
  DilateLogo,
  GlaucomaDropsLogo,
  LasikLogo,
  LubeLogo,
  PterygiumLogo,
  RvoLogo,
  UveitisLogo,
} from "./batch-5";
import {
  ChemBurnLogo,
  GcaLogo,
  HighMyopiaPathologyLogo,
  KeratoconusLogo,
  MigraineLogo,
  ScleritisLogo,
  StrabSurgeryLogo,
} from "./batch-6";
import {
  AllergyHkLogo,
  BluelightLogo,
  ColourVisionLogo,
  CornealTransplantLogo,
  GlaucomaMonitorLogo,
  OpticNeuritisLogo,
  SteroidSparingLogo,
} from "./batch-7";
import {
  EltMigsLogo,
  ErmLogo,
  MacularHoleLogo,
  MltLogo,
  NystagmusLogo,
  OcularTumoursLogo,
  PalStairsLogo,
} from "./batch-8";
import {
  BarrierLaserLogo,
  CataractDayLogo,
  ChalazionDayLogo,
  IvtDayLogo,
  YagCapLogo,
} from "./batch-9";
import {
  D1Logo,
  D2Logo,
  D3Logo,
  D4Logo,
  D5Logo,
  D6Logo,
  D7Logo,
  D8Logo,
  D9Logo,
  D10Logo,
} from "./batch-d";
import {
  GenericBuddyLogo,
  GlaucomaCategoryLogo,
  LensCategoryLogo,
  LidCategoryLogo,
  MaculaCategoryLogo,
  RetinaCategoryLogo,
  SurfaceCategoryLogo,
} from "./category-logos";
import {
  isTopicLogoCategoryId,
  type LogoSvgProps,
  type TopicLogoCategoryId,
  type TopicLogoProps,
} from "./types";

const ANATOMY_CATEGORY: Record<string, TopicLogoCategoryId> = {
  cornea: "surface",
  anteriorChamber: "glaucoma",
  lens: "lens",
  vitreous: "retina",
  retina: "retina",
  macula: "macula",
  opticNerve: "glaucoma",
};

function resolveCategoryId(
  topicId: string | undefined,
  categoryId: string | undefined,
): TopicLogoCategoryId | undefined {
  if (categoryId && isTopicLogoCategoryId(categoryId)) return categoryId;
  if (categoryId && ANATOMY_CATEGORY[categoryId]) {
    return ANATOMY_CATEGORY[categoryId];
  }
  if (!topicId) return undefined;
  const topic = getTopic(topicId);
  if (topic && isTopicLogoCategoryId(topic.category)) return topic.category;
  return undefined;
}

function topicArtFor(
  topicId: string,
): ((props: LogoSvgProps) => ReactNode) | undefined {
  switch (topicId) {
    case "d1":
      return D1Logo;
    case "d2":
      return D2Logo;
    case "d3":
      return D3Logo;
    case "d4":
      return D4Logo;
    case "d5":
      return D5Logo;
    case "d6":
      return D6Logo;
    case "d7":
      return D7Logo;
    case "d8":
      return D8Logo;
    case "d9":
      return D9Logo;
    case "d10":
      return D10Logo;
    case "t-allergy":
      return AllergyLogo;
    case "t-vegf":
      return VegfLogo;
    case "t-chalazion":
      return ChalazionLogo;
    case "t-myopia":
      return MyopiaLogo;
    case "t-cataract":
      return CataractLogo;
    case "t-warm":
      return WarmCompressLogo;
    case "t-demodex":
      return DemodexLogo;
    case "t-dry":
      return DryLadderLogo;
    case "t-drops":
      return DropsLogo;
    case "t-iol":
      return IolLogo;
    case "t-early":
      return EarlyAngleLogo;
    case "t-yag":
      return YagLogo;
    case "t-mfiol":
      return MultifocalLogo;
    case "t-octm":
      return OctMaculaLogo;
    case "t-presbyopia":
      return PresbyopiaLogo;
    case "t-tacrolimus-eyelid":
      return TacrolimusLidLogo;
    case "t-ptk":
      return PtkLogo;
    case "t-rd":
      return RetinalDetachmentLogo;
    case "t-entropion":
      return EntropionLogo;
    case "t-epiblepharon":
      return EpiblepharonLogo;
    case "t-ptosis":
      return PtosisLogo;
    case "t-nldo":
      return NldoLogo;
    case "t-strab":
      return StrabLogo;
    case "t-child":
      return ChildLogo;
    case "t-cl":
      return ContactLensLogo;
    case "t-steroid":
      return SteroidLogo;
    case "t-ted":
      return TedLogo;
    case "t-roles":
      return RolesLogo;
    case "t-dilate":
      return DilateLogo;
    case "t-pterygium":
      return PterygiumLogo;
    case "t-lube":
      return LubeLogo;
    case "t-rvo":
      return RvoLogo;
    case "t-lasik":
      return LasikLogo;
    case "t-uveitis":
      return UveitisLogo;
    case "t-gldrops":
      return GlaucomaDropsLogo;
    case "t-migraine":
      return MigraineLogo;
    case "t-strabsx":
      return StrabSurgeryLogo;
    case "t-scleritis":
      return ScleritisLogo;
    case "t-gca":
      return GcaLogo;
    case "t-chem":
      return ChemBurnLogo;
    case "t-high-myopia-pathology":
      return HighMyopiaPathologyLogo;
    case "t-keratoconus":
      return KeratoconusLogo;
    case "t-allergy-hk":
      return AllergyHkLogo;
    case "t-bluelight":
      return BluelightLogo;
    case "t-colour-vision":
      return ColourVisionLogo;
    case "t-steroid-sparing":
      return SteroidSparingLogo;
    case "t-glaucoma-monitor":
      return GlaucomaMonitorLogo;
    case "t-optic-neuritis":
      return OpticNeuritisLogo;
    case "t-corneal-transplant":
      return CornealTransplantLogo;
    case "t-nystagmus":
      return NystagmusLogo;
    case "t-ocular-tumours":
      return OcularTumoursLogo;
    case "t-macular-hole":
      return MacularHoleLogo;
    case "t-erm":
      return ErmLogo;
    case "t-mlt":
      return MltLogo;
    case "t-elt-migs":
      return EltMigsLogo;
    case "t-pal-stairs":
      return PalStairsLogo;
    case "t-ivt-day":
      return IvtDayLogo;
    case "t-chalazion-day":
      return ChalazionDayLogo;
    case "t-barrier-laser":
      return BarrierLaserLogo;
    case "t-yag-cap":
      return YagCapLogo;
    case "t-cataract-day":
      return CataractDayLogo;
    default:
      return undefined;
  }
}

function categoryArtFor(
  id: TopicLogoCategoryId,
): (props: LogoSvgProps) => ReactNode {
  switch (id) {
    case "lens":
      return LensCategoryLogo;
    case "lid":
      return LidCategoryLogo;
    case "glaucoma":
      return GlaucomaCategoryLogo;
    case "retina":
      return RetinaCategoryLogo;
    case "surface":
      return SurfaceCategoryLogo;
    case "macula":
      return MaculaCategoryLogo;
    default: {
      const _never: never = id;
      return _never;
    }
  }
}

export function TopicLogo({
  topicId,
  categoryId,
  size = 40,
  className,
  decorative = true,
  title,
}: TopicLogoProps) {
  const resolvedCategory = resolveCategoryId(topicId, categoryId);
  const TopicArt = topicId ? topicArtFor(topicId) : undefined;
  const CategoryArt = resolvedCategory
    ? categoryArtFor(resolvedCategory)
    : undefined;
  const Art = TopicArt ?? CategoryArt ?? GenericBuddyLogo;
  const label = title ?? topicId ?? resolvedCategory ?? "topic";

  return (
    <span
      className={cn("topic-logo", className)}
      style={{ width: size, height: size }}
      aria-hidden={decorative ? true : undefined}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : label}
    >
      <Art className="topic-logo-svg" />
    </span>
  );
}

export type { TopicLogoProps, TopicLogoSize, TopicLogoCategoryId } from "./types";

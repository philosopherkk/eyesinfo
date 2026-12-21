export const TOPIC_LOGO_SIZES = [40, 48, 84] as const;

export type TopicLogoSize = (typeof TOPIC_LOGO_SIZES)[number];

export type TopicLogoCategoryId =
  | "lens"
  | "lid"
  | "glaucoma"
  | "retina"
  | "surface"
  | "macula";

export type TopicLogoProps = {
  topicId?: string;
  categoryId?: TopicLogoCategoryId | string;
  size?: TopicLogoSize;
  className?: string;
  /** Decorative beside a visible title. Default true. */
  decorative?: boolean;
  title?: string;
};

export type LogoSvgProps = {
  className?: string;
};

export function isTopicLogoCategoryId(
  value: string,
): value is TopicLogoCategoryId {
  switch (value) {
    case "lens":
    case "lid":
    case "glaucoma":
    case "retina":
    case "surface":
    case "macula":
      return true;
    default:
      return false;
  }
}

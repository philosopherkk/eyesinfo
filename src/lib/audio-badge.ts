import type { Locale } from "@/i18n/locale";
import { toHans } from "@/i18n/hans";

type AudioTrackEntry = {
  src?: unknown;
};

type AudioManifestLike = {
  tracks?: Record<string, Record<string, AudioTrackEntry | undefined> | undefined>;
};

const manifestModules = import.meta.glob<
  AudioManifestLike | { default?: AudioManifestLike }
>("../data/audio-manifest.json", { eager: true });

function loadManifest(): AudioManifestLike | null {
  const first = Object.values(manifestModules)[0];
  if (!first || typeof first !== "object") return null;
  if ("default" in first && first.default && typeof first.default === "object") {
    return first.default;
  }
  return first as AudioManifestLike;
}

const MANIFEST = loadManifest();

/**
 * Returns true when `src/data/audio-manifest.json` is present and contains at
 * least one playable track entry for `topicId`. Returns false gracefully when
 * the manifest file is absent or empty.
 */
export function hasTopicAudioGuide(topicId: string): boolean {
  const entry = MANIFEST?.tracks?.[topicId];
  if (!entry || typeof entry !== "object") return false;
  return Object.values(entry).some(
    (track) => typeof track?.src === "string" && track.src.trim().length > 0,
  );
}

const AUDIO_BADGE_HANT = "語音導讀";

export function audioGuideLabel(locale: Locale): string {
  switch (locale) {
    case "zh-Hant":
      return AUDIO_BADGE_HANT;
    case "zh-Hans":
      return toHans(AUDIO_BADGE_HANT);
    case "en":
      return "Audio guide";
    case "ja":
      return "音声ガイド";
    default: {
      const _never: never = locale;
      return _never;
    }
  }
}

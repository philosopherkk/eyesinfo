import type { Locale } from "@/i18n/locale";

/** Pilot / player languages. Independent of page locale tabs. */
export const AUDIO_LANGS = ["yue", "cmn", "en", "ja"] as const;
export type AudioLang = (typeof AUDIO_LANGS)[number];

export const AUDIO_SPEEDS = [0.85, 1, 1.25, 1.5, 2] as const;
export type AudioSpeed = (typeof AUDIO_SPEEDS)[number];

/** Button label. Whole-number 2 is shown as 2.0x. */
export function formatAudioSpeed(rate: AudioSpeed): string {
  return rate === 2 ? "2.0x" : `${rate}x`;
}

export const AUDIO_SEEK_SECONDS = 10;

/** Permanent player ribbon — Traditional Chinese is authoritative. */
export const AUDIO_AUTHORITY_RIBBON =
  "語音及譯本僅供參考，所有資料以本站繁體中文版為準 · 不能代替註冊醫生";

export type AudioTrackMeta = {
  src?: string;
  hash?: string;
  bytes?: number;
  durationSec?: number | null;
  engine?: string;
};

export type AudioManifest = {
  version: number;
  generatedAt?: string;
  tracks: Record<string, Partial<Record<AudioLang, AudioTrackMeta>>>;
};

export function isAudioLang(v: unknown): v is AudioLang {
  return v === "yue" || v === "cmn" || v === "en" || v === "ja";
}

/** Map page locale to the default spoken track. */
export function audioLangForLocale(locale: Locale): AudioLang {
  switch (locale) {
    case "zh-Hant":
      return "yue";
    case "zh-Hans":
      return "cmn";
    case "en":
      return "en";
    case "ja":
      return "ja";
    default: {
      const _exhaustive: never = locale;
      return _exhaustive;
    }
  }
}

export function playableSrc(track: AudioTrackMeta | undefined): string | null {
  const src = track?.src?.trim();
  return src ? src : null;
}

export function topicAudioTracks(
  manifest: AudioManifest,
  topicId: string,
): Partial<Record<AudioLang, AudioTrackMeta>> | null {
  const entry = manifest.tracks?.[topicId];
  if (!entry || typeof entry !== "object") return null;
  const playable = AUDIO_LANGS.some((lang) => playableSrc(entry[lang]));
  return playable ? entry : null;
}

export function topicHasAudio(manifest: AudioManifest, topicId: string): boolean {
  return topicAudioTracks(manifest, topicId) !== null;
}

export function pickAudioLang(
  tracks: Partial<Record<AudioLang, AudioTrackMeta>>,
  locale: Locale,
): AudioLang | null {
  const preferred = audioLangForLocale(locale);
  if (playableSrc(tracks[preferred])) return preferred;
  return AUDIO_LANGS.find((lang) => playableSrc(tracks[lang])) ?? null;
}

export function clampSeek(current: number, delta: number, duration: number): number {
  const next = current + delta;
  if (!Number.isFinite(next)) return 0;
  if (next < 0) return 0;
  if (Number.isFinite(duration) && duration > 0 && next > duration) return duration;
  return next;
}

export function formatAudioClock(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const whole = Math.floor(seconds);
  const m = Math.floor(whole / 60);
  const s = whole % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}

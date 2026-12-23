import { ChevronDown, ChevronUp, Pause, Play, RotateCcw, RotateCw, Volume2 } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import audioManifest from "@/data/audio-manifest.json";
import { useI18n } from "@/i18n";
import type { UiKey } from "@/i18n/ui";
import {
  AUDIO_AUTHORITY_RIBBON,
  AUDIO_LANGS,
  AUDIO_SEEK_SECONDS,
  AUDIO_SPEEDS,
  clampSeek,
  formatAudioClock,
  formatAudioSpeed,
  pickAudioLang,
  playableSrc,
  topicAudioTracks,
  topicHasAudio,
  type AudioLang,
  type AudioManifest,
  type AudioSpeed,
} from "@/lib/topic-audio";
import { cn } from "@/lib/utils";

const LANG_LABEL: Record<AudioLang, UiKey> = {
  yue: "audioLangYue",
  cmn: "audioLangCmn",
  en: "audioLangEn",
  ja: "audioLangJa",
};

const SCRIPT_LOADERS = import.meta.glob<{ text?: string; default?: { text?: string } }>(
  "../data/audio-scripts/*/*.json",
);

function isAudioSpeed(v: number): v is AudioSpeed {
  return (AUDIO_SPEEDS as readonly number[]).includes(v);
}

/**
 * Header control that expands the topic audio panel. Hidden when the
 * topic has no playable entry in src/data/audio-manifest.json.
 */
export function TopicAudioToggleButton({
  topicId,
  expanded,
  onToggle,
  controlsId,
  className,
}: {
  topicId: string;
  expanded: boolean;
  onToggle: () => void;
  controlsId: string;
  className?: string;
}) {
  const { t } = useI18n();
  if (!topicHasAudio(audioManifest as AudioManifest, topicId)) return null;
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={expanded}
      aria-controls={controlsId}
      aria-label={t("audioPlayerLabel")}
      className={cn(
        "inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl px-4 text-[1rem] font-semibold no-print transition-colors",
        "bg-navy text-paper shadow-sm",
        expanded ? "ring-2 ring-navy ring-offset-2 ring-offset-paper" : "border-2 border-navy",
        className,
      )}
    >
      <Volume2 className="size-5 shrink-0" aria-hidden />
      <span>{t("audioPlayerLabel")}</span>
    </button>
  );
}

/**
 * Topic listen-along player. Hidden when the topic has no playable
 * entry in src/data/audio-manifest.json. Education only — not a test.
 */
export function TopicAudioPlayer({
  topicId,
  id,
  onClose,
}: {
  topicId: string;
  id?: string;
  onClose?: () => void;
}) {
  const { t, locale } = useI18n();
  const manifest = audioManifest as AudioManifest;
  const tracks = topicAudioTracks(manifest, topicId);
  const localeLang = tracks ? pickAudioLang(tracks, locale) : null;

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [langOverride, setLangOverride] = useState<AudioLang | null>(null);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState<AudioSpeed>(1);
  const [current, setCurrent] = useState(0);
  const [duration, setDuration] = useState(0);
  const [transcriptOpen, setTranscriptOpen] = useState(false);
  const [transcript, setTranscript] = useState<string | null>(null);

  useEffect(() => {
    setLangOverride(null);
    setPlaying(false);
    setCurrent(0);
    setDuration(0);
    setTranscriptOpen(false);
  }, [topicId, locale]);

  const lang =
    langOverride && tracks && playableSrc(tracks[langOverride])
      ? langOverride
      : localeLang;
  const src = lang && tracks ? playableSrc(tracks[lang]) : null;

  useEffect(() => {
    let cancelled = false;
    setTranscript(null);

    if (!transcriptOpen || !lang) return;

    const loader = SCRIPT_LOADERS[`../data/audio-scripts/${lang}/${topicId}.json`];
    if (!loader) return;

    void loader()
      .then((mod) => {
        if (cancelled) return;
        const text = (mod.text ?? mod.default?.text ?? "").trim();
        setTranscript(text || null);
      })
      .catch(() => {
        if (!cancelled) setTranscript(null);
      });

    return () => {
      cancelled = true;
    };
  }, [topicId, lang, transcriptOpen]);

  useEffect(() => {
    const el = audioRef.current;
    if (!el) return;
    el.pause();
    setPlaying(false);
    setCurrent(0);
    if (src) {
      el.src = src;
      el.load();
    } else {
      el.removeAttribute("src");
    }
  }, [src]);

  useEffect(() => {
    if (audioRef.current) audioRef.current.playbackRate = speed;
  }, [speed, src]);

  useEffect(() => {
    const el = audioRef.current;
    if (!el) return;
    const onTime = () => setCurrent(el.currentTime);
    const onMeta = () => setDuration(Number.isFinite(el.duration) ? el.duration : 0);
    const onEnded = () => setPlaying(false);
    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    el.addEventListener("timeupdate", onTime);
    el.addEventListener("loadedmetadata", onMeta);
    el.addEventListener("ended", onEnded);
    el.addEventListener("play", onPlay);
    el.addEventListener("pause", onPause);
    return () => {
      el.removeEventListener("timeupdate", onTime);
      el.removeEventListener("loadedmetadata", onMeta);
      el.removeEventListener("ended", onEnded);
      el.removeEventListener("play", onPlay);
      el.removeEventListener("pause", onPause);
    };
  }, [src]);

  const available = useMemo(() => {
    if (!tracks) return new Set<AudioLang>();
    return new Set(AUDIO_LANGS.filter((id) => playableSrc(tracks[id])));
  }, [tracks]);

  if (!tracks || !lang || !src) return null;

  async function togglePlay() {
    const el = audioRef.current;
    if (!el) return;
    if (el.paused) {
      try {
        await el.play();
      } catch {
        setPlaying(false);
      }
    } else {
      el.pause();
    }
  }

  function seekBy(delta: number) {
    const el = audioRef.current;
    if (!el) return;
    const next = clampSeek(el.currentTime, delta, el.duration);
    el.currentTime = next;
    setCurrent(next);
  }

  function changeSpeed(next: number) {
    if (!isAudioSpeed(next)) return;
    setSpeed(next);
    if (audioRef.current) audioRef.current.playbackRate = next;
  }

  return (
    <section
      id={id}
      className="no-print mx-4 mb-4 rounded-lg border border-line bg-card px-3.5 py-3 layout-lg:mx-6"
      aria-label={t("audioPlayerLabel")}
      aria-describedby={`topic-audio-authority-${topicId}`}
    >
      <div className="flex items-center gap-2">
        <p className="min-w-0 flex-1 text-[0.78rem] font-semibold text-navy">{t("audioPlayerLabel")}</p>
        {onClose ? (
          <button
            type="button"
            onClick={onClose}
            aria-label={t("audioPlayerLabel")}
            aria-expanded="true"
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-line bg-paper text-navy"
          >
            <ChevronUp className="size-4" aria-hidden />
          </button>
        ) : null}
      </div>

      <div
        className="mt-2 flex flex-wrap gap-1.5"
        role="tablist"
        aria-label={t("audioLangTabs")}
      >
        {AUDIO_LANGS.map((id) => {
          const enabled = available.has(id);
          const selected = lang === id;
          return (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={selected}
              disabled={!enabled}
              onClick={() => {
                if (!enabled) return;
                setLangOverride(id);
              }}
              className={cn(
                "inline-flex min-h-11 items-center rounded-full px-3 text-[0.78rem] font-semibold",
                selected
                  ? "bg-navy text-paper"
                  : "border border-line bg-paper text-navy",
                !enabled && "cursor-not-allowed opacity-40",
              )}
            >
              {t(LANG_LABEL[id])}
            </button>
          );
        })}
      </div>

      <audio ref={audioRef} preload="metadata" className="hidden" />

      <div className="mt-3 grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => seekBy(-AUDIO_SEEK_SECONDS)}
          className="inline-flex min-h-12 items-center justify-center gap-1.5 rounded-xl border-2 border-navy bg-paper px-3 text-[0.9rem] font-semibold text-navy"
          aria-label={t("audioSeekBack")}
        >
          <RotateCcw className="size-5 shrink-0" aria-hidden />
          {t("audioSeekBack")}
        </button>
        <button
          type="button"
          onClick={() => seekBy(AUDIO_SEEK_SECONDS)}
          className="inline-flex min-h-12 items-center justify-center gap-1.5 rounded-xl border-2 border-navy bg-paper px-3 text-[0.9rem] font-semibold text-navy"
          aria-label={t("audioSeekForward")}
        >
          {t("audioSeekForward")}
          <RotateCw className="size-5 shrink-0" aria-hidden />
        </button>
      </div>

      <div className="mt-2 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => void togglePlay()}
          className="inline-flex min-h-12 items-center gap-1.5 rounded-full bg-navy px-4 text-[0.95rem] font-semibold text-paper"
          aria-label={playing ? t("audioPause") : t("audioPlay")}
        >
          {playing ? (
            <Pause className="size-5" aria-hidden />
          ) : (
            <Play className="size-5" aria-hidden />
          )}
          {playing ? t("audioPause") : t("audioPlay")}
        </button>
        <p
          className="ml-auto text-[0.8rem] tabular-nums text-muted"
          aria-live="off"
          aria-label={t("audioTrackClock")}
        >
          <span className="mr-1 font-sans font-semibold">{t("audioTrackClock")}</span>
          {formatAudioClock(current)} / {formatAudioClock(duration)}
        </p>
      </div>

      <input
        type="range"
        min={0}
        max={duration > 0 ? duration : 0}
        step={0.5}
        value={Math.min(current, duration > 0 ? duration : 0)}
        disabled={!(duration > 0)}
        aria-label={t("audioTrackClock")}
        onChange={(event) => {
          const next = Number(event.target.value);
          const clamped = clampSeek(0, next, duration);
          if (audioRef.current) audioRef.current.currentTime = clamped;
          setCurrent(clamped);
        }}
        className="topic-audio-seek mt-2"
      />

      <div
        className="mt-2 flex flex-wrap gap-1.5"
        role="group"
        aria-label={t("audioSpeed")}
      >
        {AUDIO_SPEEDS.map((rate) => (
          <button
            key={rate}
            type="button"
            onClick={() => changeSpeed(rate)}
            aria-pressed={speed === rate}
            className={cn(
              "inline-flex min-h-11 items-center rounded-full px-3 text-[0.78rem] font-semibold",
              speed === rate
                ? "bg-navy text-paper"
                : "border border-line bg-paper text-navy",
            )}
          >
            {formatAudioSpeed(rate)}
          </button>
        ))}
      </div>

      <div className="mt-3">
        <button
          type="button"
          onClick={() => setTranscriptOpen((open) => !open)}
          aria-expanded={transcriptOpen}
          className="inline-flex min-h-11 items-center gap-1 text-[0.8rem] font-semibold text-navy"
        >
          {t("audioTranscript")}
          <ChevronDown
            className={cn("size-4 transition-transform", transcriptOpen && "rotate-180")}
            aria-hidden
          />
        </button>
        {transcriptOpen ? (
          <div
            className="mt-1.5 max-h-56 overflow-y-auto rounded-md border border-line bg-paper px-3 py-2 text-[0.82rem] leading-relaxed text-ink"
            role="region"
            aria-label={t("audioTranscript")}
          >
            <p className="mb-1.5 text-[0.72rem] font-semibold text-muted">
              {t("audioTranscriptCaption")}
            </p>
            {transcript ? (
              <p className="whitespace-pre-wrap">{transcript}</p>
            ) : (
              <p className="text-muted">{t("audioTranscriptMissing")}</p>
            )}
          </div>
        ) : null}
      </div>

      <p
        id={`topic-audio-authority-${topicId}`}
        className="mt-3 text-[0.75rem] font-semibold leading-snug text-navy"
        role="note"
      >
        <span className="mb-0.5 block text-[0.68rem] font-semibold tracking-wide text-muted">
          {t("audioComplianceLabel")}
        </span>
        {AUDIO_AUTHORITY_RIBBON}
      </p>
    </section>
  );
}

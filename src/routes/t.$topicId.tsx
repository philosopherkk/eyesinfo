import { useEffect, useState } from "react";
import { createFileRoute, notFound, redirect } from "@tanstack/react-router";
import { ArrowLeft, Printer } from "lucide-react";
import { getTopic, topicEditorial, TOPICS } from "@/data/topics";
import { TOPIC_TOOLS } from "@/data/tools";
import { TopicLogo } from "@/components/topic-logo";
import { TopicBody } from "@/components/topic-body";
import { TopicRefs } from "@/components/topic-refs";
import { TopicRelated } from "@/components/topic-related";
import { TopicToc } from "@/components/topic-toc";
import { TopicAudioPlayer, TopicAudioToggleButton } from "@/components/topic-audio-player";
import { HkosVideoCard } from "@/components/hkos-video-card";
import { EditorialFooter } from "@/components/editorial-footer";
import { EmergencyShell } from "@/components/emergency-shell";
import { KeyPointsCard } from "@/components/key-points-card";
import { SeekCareCallout } from "@/components/seek-care-callout";
import { SaveButton } from "@/components/save-button";
import { ShareButton } from "@/components/share-button";
import { SpaHref } from "@/components/locale-href";
import { topicSaveKey } from "@/lib/saved";
import { collectTocEntries } from "@/lib/topic-anchors";
import { useI18n, useLocalizedTopic, hasTopicLocalePack, localizeTopic, editorialBits } from "@/i18n";
import type { Locale } from "@/i18n/locale";
import type { UiKey } from "@/i18n/ui";
import { audioGuideLabel, hasTopicAudioGuide } from "@/lib/audio-badge";
import { estimateReadingMinutes, formatReadingTime } from "@/lib/reading-time";
import { pageHead, seoSiteName } from "@/lib/page-seo";
import { hrefWithLang, localeFromMatch, localeFromSearch } from "@/lib/locale-path";
import { uiText } from "@/lib/ui-text";
import { seoDescriptionFor, seoTitleFor } from "@/lib/seo-description";
import { MedicalWebPageJsonLd } from "@/components/medical-webpage-jsonld";

/** Retired stub IA: former hubs → merged / filled topics. */
const TOPIC_ALIASES: Record<string, string> = {
  "t-screen": "t-bluelight",
  /** Former I / P / AF tiles → glaucoma monitoring hub. */
  "t-glaucoma": "t-glaucoma-monitor",
  "t-octrnfl": "t-glaucoma-monitor",
  "t-reports": "t-glaucoma-monitor",
  /** Brand slug → INN eyelid tacrolimus (off-label). */
  "t-protopic": "t-tacrolimus-eyelid",
  /** Intermediate INN guess from earlier draft → Evidence lock. */
  "t-tacrolimus": "t-tacrolimus-eyelid",
  /** Short slug → Exact macular-hole land. */
  "t-mh": "t-macular-hole",
};

/**
 * Heading section ids that were never real topics (empty /t/* shells in GSC).
 * Edge 308s live in vercel.json; this covers SPA / SSR beforeLoad too.
 */
const SECTION_REDIRECTS: Record<string, { topicId: string; hash: string }> = {
  "parent-gaps": { topicId: "t-strab", hash: "parent-gaps" },
  "water-acanthamoeba": { topicId: "t-cl", hash: "water-acanthamoeba" },
  "ok-hygiene": { topicId: "t-cl", hash: "ok-hygiene" },
};

export const Route = createFileRoute("/t/$topicId")({
  // beforeLoad notFound → real HTTP 404 (component-only notFound → hollow 200).
  beforeLoad: ({ params, location }) => {
    const section = SECTION_REDIRECTS[params.topicId];
    if (section) {
      const locale = localeFromSearch(location.search) ?? "zh-Hant";
      throw redirect({
        href: hrefWithLang(`/t/${section.topicId}#${section.hash}`, locale),
        replace: true,
      });
    }
    const alias = TOPIC_ALIASES[params.topicId];
    if (alias) {
      throw redirect({
        to: "/t/$topicId",
        params: { topicId: alias },
        replace: true,
      });
    }
    if (!getTopic(params.topicId)) throw notFound();
  },
  head: ({ params, match }) => {
    const locale = localeFromMatch(match);
    const resolved = TOPIC_ALIASES[params.topicId] ?? params.topicId;
    const raw = getTopic(resolved);
    const topic = raw ? localizeTopic(raw, locale) : null;
    const path = `/t/${resolved}`;
    const seoTitle = seoTitleFor(path, locale);
    const title = seoTitle ?? topic?.title ?? uiText(locale, "relatedTopics");
    const fallback =
      topic?.meta ||
      topic?.tag ||
      `${uiText(locale, "homeKicker")}：${topic?.title ?? title}`;
    const description = seoDescriptionFor(path, locale, fallback);
    return pageHead({
      title,
      description,
      path,
      locale,
      // Locked SEO titles must match published copy exactly (no brand suffix).
      verbatimTitle: Boolean(seoTitle),
    });
  },
  component: TopicPage,
});

const CAT_TITLE: Record<string, UiKey> = {
  lens: "cat_lens",
  lid: "cat_lid",
  glaucoma: "cat_glaucoma",
  retina: "cat_retina",
  surface: "cat_surface",
};

function printLeafletLabel(locale: Locale): string {
  switch (locale) {
    case "zh-Hant":
      return "列印單張";
    case "zh-Hans":
      return "打印单张";
    case "en":
      return "Print leaflet";
    case "ja":
      return "印刷";
    default: {
      const _never: never = locale;
      return _never;
    }
  }
}

function TopicPage() {
  const { topicId } = Route.useParams();
  const raw = getTopic(topicId);
  const topic = useLocalizedTopic(raw ?? TOPICS[0]);
  const tools = TOPIC_TOOLS[raw?.id ?? ""] ?? [];
  const { t, legal, locale } = useI18n();
  const [audioOpen, setAudioOpen] = useState(false);
  useEffect(() => {
    setAudioOpen(false);
  }, [raw?.id]);
  const path = raw ? `/t/${raw.id}` : `/t/${topicId}`;
  useEffect(() => {
    if (!raw) return;
    const site = seoSiteName(locale);
    const seoTitle = seoTitleFor(path, locale);
    document.title =
      seoTitle ?? (topic.title === site ? site : `${topic.title}｜${site}`);
  }, [raw, path, locale, topic.title]);
  if (!raw) throw notFound();
  const tocEntries = collectTocEntries(topic.blocks);
  const hasRefs = (raw.refs?.length ?? 0) > 0;
  const showLocaleFallback = !hasTopicLocalePack(raw.id, locale);
  const jsonLdDescription = seoDescriptionFor(
    path,
    locale,
    topic.meta || topic.tag || topic.title,
  );
  const editorial = topicEditorial(raw);
  const seekCareLevel =
    topic.seekCareLevel ?? (raw.isAcuteEmergency ? "immediate" : undefined);
  const keyPoints = topic.keyPoints ?? [];
  const readingTime = formatReadingTime(
    estimateReadingMinutes(topic.blocks, keyPoints, locale),
    locale,
  );
  const hasAudio = hasTopicAudioGuide(raw.id);
  const printLabel = printLeafletLabel(locale);

  return (
    <article className="min-w-0">
      <MedicalWebPageJsonLd
        path={path}
        locale={locale}
        name={topic.title}
        description={jsonLdDescription}
      />
      {/* Desktop: keep icon back; mobile uses collapsed breadcrumb 「返回分類」. */}
      <div className="hidden items-center px-2 pt-3 sm:flex layout-lg:px-6">
        <SpaHref
          href={hrefWithLang(`/c/${raw.category}`, locale)}
          className="grid size-11 place-items-center rounded-md text-navy no-underline"
          aria-label={t("backCat")}
        >
          <ArrowLeft className="size-5" />
        </SpaHref>
      </div>
      <header className="px-4 pb-3 pt-3 sm:pt-1 layout-lg:px-6">
        <p className="text-[0.75rem] text-steel">
          {t(CAT_TITLE[raw.category])} · {topic.num}
        </p>
        <div className="mt-1 flex flex-wrap items-start gap-x-2.5 gap-y-2 sm:flex-nowrap sm:gap-3">
          <TopicLogo
            topicId={raw.id}
            categoryId={raw.category}
            size={84}
            className="topic-logo-hero mt-0.5 shrink-0"
          />
          <h1 className="min-w-[10rem] flex-1 text-[1.2rem] font-semibold leading-snug text-navy sm:text-[1.35rem] layout-lg:text-[1.5rem]">
            {topic.title}
          </h1>
          <div className="flex min-w-0 max-w-full flex-wrap items-center gap-1.5 sm:mt-0.5 sm:shrink-0">
            <SaveButton saveId={topicSaveKey(raw.id)} />
            <ShareButton path={path} pageTitle={topic.title} />
            <button
              type="button"
              onClick={() => window.print()}
              aria-label={printLabel}
              className="no-print inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-full border-2 border-navy bg-card px-3 text-[0.78rem] font-semibold text-navy transition-colors sm:px-3.5 sm:text-[0.85rem]"
            >
              <Printer className="size-4 shrink-0" aria-hidden />
              <span>{printLabel}</span>
            </button>
          </div>
        </div>
        <TopicAudioToggleButton
          topicId={raw.id}
          expanded={audioOpen}
          onToggle={() => setAudioOpen((open) => !open)}
          controlsId={`topic-audio-panel-${raw.id}`}
          className="mt-3"
        />
        {topic.meta ? (
          <p className="mt-1 text-[0.85rem] text-muted layout-lg:text-[0.9rem]">{topic.meta}</p>
        ) : null}
        <p className="mt-1.5 flex flex-wrap items-center gap-x-1.5 gap-y-1 text-[0.75rem] leading-snug text-faint">
          <span>
            {t("topicLastReviewed")}
            {locale === "en" ? ": " : "："}
            {editorial.lastReviewed}
            {" · "}
            {editorialBits(locale).name}
            {" · "}
            {readingTime}
          </span>
          {hasAudio ? (
            <span className="no-print inline-flex items-center gap-1 rounded-full border border-line bg-iris/55 px-2 py-0.5 text-[0.68rem] font-medium text-navy">
              <span aria-hidden="true">🎧</span>
              <span>{audioGuideLabel(locale)}</span>
            </span>
          ) : null}
        </p>
        {showLocaleFallback ? (
          <p
            className="mt-2 rounded-lg border border-line bg-line/30 px-3 py-2 text-[0.8rem] leading-snug text-muted"
            role="status"
          >
            {t("localeTopicFallback")}
          </p>
        ) : null}
        <TopicToc entries={tocEntries} includeRefs={hasRefs} />
      </header>
      {/* TopicAudioPlayer mounts here, directly below the topic header. */}
      {/* Exact A&E banner for acute topics (shared with home /urgent). */}
      {raw.isAcuteEmergency ? (
        <div className="mx-4 mb-4 layout-lg:mx-6">
          <EmergencyShell />
        </div>
      ) : null}
      {/* Collapsed until the header toggle opens it. Unmounting stops playback. */}
      {audioOpen ? (
        <TopicAudioPlayer
          id={`topic-audio-panel-${raw.id}`}
          topicId={raw.id}
          onClose={() => setAudioOpen(false)}
        />
      ) : null}
      <div className="min-w-0 px-4 pb-6 layout-lg:px-6">
        {/* Skip duplicate immediate callout when EmergencyShell already covers A&E. */}
        {seekCareLevel &&
        !(raw.isAcuteEmergency && seekCareLevel === "immediate") ? (
          <SeekCareCallout
            level={seekCareLevel}
            routineBodyKey={
              raw.id === "t-pal-stairs" ? "seekCarePalStairsBody" : undefined
            }
          />
        ) : null}
        {keyPoints.length > 0 ? <KeyPointsCard points={keyPoints} /> : null}
        <TopicBody blocks={topic.blocks} topicId={raw.id} />
        <HkosVideoCard topicId={raw.id} />
        {/* Related chips before bibliography so siblings are reachable without scrolling past refs. */}
        <TopicRelated items={tools} />
        <TopicRefs ids={raw.refs} />
        <p className="mt-5 text-[0.82rem] leading-relaxed text-muted">
          {legal.topicFooter}
        </p>
        <EditorialFooter />
      </div>
    </article>
  );
}

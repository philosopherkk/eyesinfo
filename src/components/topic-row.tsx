import { ChevronRight } from "lucide-react";
import type { Topic } from "@/data/topics";
import { topicCardTitle } from "@/data/topics";
import { TopicLogo } from "@/components/topic-logo";
import { LocaleHrefLink } from "@/components/locale-href";
import { useI18n, useLocalizedTopic } from "@/i18n";
import { audioGuideLabel, hasTopicAudioGuide } from "@/lib/audio-badge";
import { cn } from "@/lib/utils";

export function TopicRow({
  topic,
  className,
}: {
  topic: Topic;
  className?: string;
}) {
  const { locale } = useI18n();
  const loc = useLocalizedTopic(topic);
  const cardTitle = topicCardTitle(loc.title, topic.id);
  const sub = loc.meta || loc.tag;
  const hasAudio = hasTopicAudioGuide(topic.id);

  return (
    <LocaleHrefLink
      path={`/t/${topic.id}`}
      className={cn(
        "flex items-center gap-3 border-b border-line px-4 py-3.5 no-underline last:border-b-0",
        "layout-lg:rounded-xl layout-lg:border layout-lg:border-line layout-lg:bg-card layout-lg:last:border-b",
        className,
      )}
    >
      <TopicLogo
        topicId={topic.id}
        categoryId={topic.category}
        size={40}
        className="shrink-0"
      />
      <span className="min-w-0 flex-1">
        <span className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
          <span className="font-semibold leading-snug text-ink">{cardTitle}</span>
          {hasAudio ? (
            <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-line bg-iris/55 px-2 py-0.5 text-[0.68rem] font-medium text-navy">
              <span aria-hidden="true">🎧</span>
              <span>{audioGuideLabel(locale)}</span>
            </span>
          ) : null}
        </span>
        <span className="mt-0.5 block text-[0.78rem] leading-snug text-muted">
          {loc.num}
          {sub ? ` · ${sub}` : ""}
        </span>
      </span>
      {loc.tag ? (
        <span className="hidden max-w-24 truncate rounded-full bg-paper px-2 py-0.5 text-[0.68rem] text-steel sm:inline">
          {loc.tag}
        </span>
      ) : null}
      <ChevronRight className="size-4 shrink-0 text-faint" aria-hidden />
    </LocaleHrefLink>
  );
}

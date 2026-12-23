import type { Block } from "@/data/topics";
import type { Locale } from "@/i18n/locale";

const CJK_RE = /[\u3040-\u30ff\u3400-\u9fff\uf900-\ufaff]/g;
const WORD_RE = /[A-Za-z0-9]+(?:['’-][A-Za-z0-9]+)*/g;

function collectReadableText(blocks: Block[], keyPoints?: string[]): string[] {
  const out: string[] = [];
  if (keyPoints) out.push(...keyPoints);
  for (const block of blocks) {
    if (
      block.type === "h" ||
      block.type === "p" ||
      block.type === "warn" ||
      block.type === "note"
    ) {
      out.push(block.text);
    } else if (block.type === "ul" || block.type === "ol") {
      out.push(...block.items);
    } else if (block.type === "table") {
      for (const row of block.rows) {
        out.push(...row);
      }
    } else if (block.type === "frames") {
      for (const frame of block.frames) {
        out.push(frame.title, frame.caption);
      }
    }
  }
  return out;
}

/**
 * Estimates calm patient-education reading duration in whole minutes (>= 1).
 * Uses deliberate accessible reading speeds (260 CJK chars/min, 180 words/min).
 */
export function estimateReadingMinutes(
  blocks: Block[],
  keyPoints: string[] | undefined,
  locale: Locale,
): number {
  const joined = collectReadableText(blocks, keyPoints).join(" ");
  if (!joined.trim()) return 1;
  if (locale === "en") {
    const words = joined.match(WORD_RE)?.length ?? 0;
    return Math.max(1, Math.round(words / 180));
  }
  const cjkChars = joined.match(CJK_RE)?.length ?? 0;
  const latinWords = joined.match(WORD_RE)?.length ?? 0;
  const minutes = cjkChars / 260 + latinWords / 180;
  return Math.max(1, Math.round(minutes));
}

export function formatReadingTime(minutes: number, locale: Locale): string {
  const n = Math.max(1, Math.round(minutes));
  switch (locale) {
    case "zh-Hant":
      return `約 ${n} 分鐘`;
    case "zh-Hans":
      return `约 ${n} 分钟`;
    case "en":
      return `~${n} min read`;
    case "ja":
      return `約 ${n} 分`;
    default: {
      const _never: never = locale;
      return _never;
    }
  }
}

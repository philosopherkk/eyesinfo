import { toHans } from "../i18n/hans.ts";

/**
 * Small ranking helpers for education site search.
 * Priority: exact title > title includes > SEARCH_SYNONYMS boost > tag/meta field > keyPoints / h headings.
 */

const NORM_CACHE = new Map<string, string>();
const NORM_CACHE_MAX = 4000;

/**
 * Normalize query and indexed fields via toHans() so Traditional and Simplified
 * Chinese queries match seamlessly across all locales.
 */
export function normalizeSearchText(s: string): string {
  const trimmed = s.trim();
  if (!trimmed) return "";
  const cached = NORM_CACHE.get(trimmed);
  if (cached !== undefined) return cached;
  const normalized = toHans(trimmed).toLowerCase().replace(/\s+/g, " ");
  if (NORM_CACHE.size >= NORM_CACHE_MAX) NORM_CACHE.clear();
  NORM_CACHE.set(trimmed, normalized);
  return normalized;
}

function matchNormalized(hay: string, normalizedNeedle: string): number {
  const h = normalizeSearchText(hay);
  if (!normalizedNeedle || !h) return 0;
  if (h === normalizedNeedle) return 100;
  if (h.startsWith(normalizedNeedle)) return 80;
  if (h.includes(normalizedNeedle)) return 50;
  return 0;
}

/** Raw field match: exact / prefix / includes (normalizes both hay and needle). */
export function scoreFieldMatch(hay: string, needle: string): number {
  const n = normalizeSearchText(needle);
  if (!n) return 0;
  return matchNormalized(hay, n);
}

export const SEARCH_RANK = {
  TITLE_EXACT: 1000,
  TITLE_STARTS: 900,
  TITLE_INCLUDES: 800,
  SYNONYM_EXACT: 600,
  SYNONYM_PARTIAL: 500,
  FIELD_EXACT: 400,
  FIELD_STARTS: 350,
  FIELD_INCLUDES: 300,
  CONTENT_EXACT: 250,
  CONTENT_STARTS: 200,
  CONTENT_INCLUDES: 150,
} as const;

export function scoreTitleRank(title: string, needle: string): number {
  const s = scoreFieldMatch(title, needle);
  if (s >= 100) return SEARCH_RANK.TITLE_EXACT;
  if (s >= 80) return SEARCH_RANK.TITLE_STARTS;
  if (s >= 50) return SEARCH_RANK.TITLE_INCLUDES;
  return 0;
}

export function scoreSynonymRank(keywords: string[], needle: string): number {
  const n = normalizeSearchText(needle);
  if (!n) return 0;
  let best = 0;
  for (const k of keywords) {
    const s = matchNormalized(k, n);
    if (s >= 100) best = Math.max(best, SEARCH_RANK.SYNONYM_EXACT);
    else if (s > 0) best = Math.max(best, SEARCH_RANK.SYNONYM_PARTIAL);
  }
  return best;
}

/** Tag / meta / other keyword fields — below synonym boost. */
export function scoreFieldRank(fields: string[], needle: string): number {
  const n = normalizeSearchText(needle);
  if (!n) return 0;
  let best = 0;
  for (const f of fields) {
    const s = matchNormalized(f, n);
    if (s >= 100) best = Math.max(best, SEARCH_RANK.FIELD_EXACT);
    else if (s >= 80) best = Math.max(best, SEARCH_RANK.FIELD_STARTS);
    else if (s >= 50) best = Math.max(best, SEARCH_RANK.FIELD_INCLUDES);
  }
  return best;
}

/** Topic keyPoints and section `h` headings — ranked below title, synonyms, and tag/meta. */
export function scoreContentRank(fields: string[], needle: string): number {
  const n = normalizeSearchText(needle);
  if (!n) return 0;
  let best = 0;
  for (const f of fields) {
    const s = matchNormalized(f, n);
    if (s >= 100) best = Math.max(best, SEARCH_RANK.CONTENT_EXACT);
    else if (s >= 80) best = Math.max(best, SEARCH_RANK.CONTENT_STARTS);
    else if (s >= 50) best = Math.max(best, SEARCH_RANK.CONTENT_INCLUDES);
  }
  return best;
}

/** Extract searchable topic `keyPoints` and `h` block headings. */
export function collectTopicIndexTexts(topic: {
  keyPoints?: string[];
  blocks: { type: string; text?: string }[];
}): string[] {
  const out: string[] = [];
  if (topic.keyPoints) {
    for (const kp of topic.keyPoints) {
      if (kp) out.push(kp);
    }
  }
  for (const block of topic.blocks) {
    if (block.type === "h" && block.text) out.push(block.text);
  }
  return out;
}

/**
 * Acute red-flag terms (normalized via toHans + lowercase) that surface
 * <EmergencyShell /> at the top of /search results (educational link to /urgent only).
 */
const ACUTE_SEARCH_TERMS = [
  "突然盲",
  "突然失明",
  "突然看不见",
  "突然睇唔到",
  "突然视力下降",
  "突然视力急降",
  "视力急降",
  "化学",
  "眼痛",
  "剧痛",
  "闪光",
  "帘幕",
  "黑幕",
  "穿通伤",
  "眼球破裂",
  "999",
  "sudden vision loss",
  "sudden blindness",
  "chemical burn",
  "chemical splash",
  "eye pain",
  "severe pain",
  "penetrating injury",
  "ruptured globe",
  "突然の视力低下",
  "突然の失明",
  "药品",
  "激痛",
  "光视",
  "カーテン",
].map(normalizeSearchText);

const ACUTE_WORD_PATTERNS = [/\bflash(?:es)?\b/, /\bcurtain\b/];

export function hasAcuteSearchRedFlag(query: string): boolean {
  const n = normalizeSearchText(query);
  if (!n) return false;
  if (ACUTE_SEARCH_TERMS.some((term) => term && n.includes(term))) return true;
  return ACUTE_WORD_PATTERNS.some((re) => re.test(n));
}

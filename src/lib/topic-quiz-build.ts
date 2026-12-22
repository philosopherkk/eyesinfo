/**
 * Same-topic learning checks. Every option is an already-approved sentence
 * from this page (key points or body blocks). Myth prompts, when used, come
 * only from extractMythFacts. Nothing here invents a medical claim.
 */
import { extractMythFacts } from "./myth-facts.ts";

/** Body blocks the quiz may quote. Headings, tables and frames are skipped. */
export type QuizSourceBlock =
  | { type: "p" | "warn" | "note"; text: string }
  | { type: "ul" | "ol"; items: string[] }
  | { type: string; text?: string; items?: string[] };

export type TopicQuizQuestion = {
  promptKey: string;
  /** Optional myth restated from this page; empty for a key-point check. */
  myth: string | null;
  correct: string;
  options: string[];
};

export function collectApprovedSentences(
  blocks: QuizSourceBlock[],
  keyPoints: string[],
): string[] {
  const sentences = [...keyPoints];
  for (const block of blocks) {
    if (
      (block.type === "p" || block.type === "warn" || block.type === "note") &&
      "text" in block &&
      typeof block.text === "string"
    ) {
      sentences.push(block.text);
    }
    if (
      (block.type === "ul" || block.type === "ol") &&
      "items" in block &&
      Array.isArray(block.items)
    ) {
      sentences.push(...block.items);
    }
  }
  return sentences.map((s) => s.trim()).filter(Boolean);
}

function unique(items: string[]): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const item of items) {
    if (seen.has(item)) continue;
    seen.add(item);
    out.push(item);
  }
  return out;
}

function hashSeed(text: string): number {
  let h = 2166136261;
  for (let i = 0; i < text.length; i += 1) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function shuffleStable<T>(items: T[], seed: string): T[] {
  const next = items.slice();
  let state = hashSeed(seed) || 1;
  for (let i = next.length - 1; i > 0; i -= 1) {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    const j = state % (i + 1);
    const tmp = next[i];
    next[i] = next[j] as T;
    next[j] = tmp as T;
  }
  return next;
}

function pickDistractors(
  pool: string[],
  avoid: Set<string>,
  seed: string,
  count: number,
): string[] {
  const candidates = unique(pool).filter((item) => !avoid.has(item));
  return shuffleStable(candidates, seed).slice(0, count);
}

function makeQuestion(
  promptKey: string,
  myth: string | null,
  correct: string,
  pool: string[],
  seed: string,
): TopicQuizQuestion | null {
  const distractors = pickDistractors(pool, new Set([correct]), seed, 2);
  if (distractors.length < 2) return null;
  return {
    promptKey,
    myth,
    correct,
    options: shuffleStable([correct, ...distractors], `${seed}:opts`),
  };
}

/**
 * Up to three same-topic checks. Prefers myth/fact cards already extracted
 * from this page, then key-point recognition against other sentences on
 * the same page.
 */
export function buildTopicQuizQuestions(input: {
  topicId: string;
  locale: string;
  keyPoints: string[];
  blocks: QuizSourceBlock[];
}): TopicQuizQuestion[] {
  const keyPoints = unique(input.keyPoints.map((s) => s.trim()).filter(Boolean));
  const approved = unique(collectApprovedSentences(input.blocks, keyPoints));
  if (approved.length < 3) return [];

  const questions: TopicQuizQuestion[] = [];
  const usedCorrect = new Set<string>();
  const myths = extractMythFacts(approved);

  for (const [index, card] of myths.entries()) {
    if (questions.length >= 3) break;
    if (!approved.includes(card.fact) || usedCorrect.has(card.fact)) continue;
    const question = makeQuestion(
      `${input.topicId}-myth-${index}`,
      card.myth,
      card.fact,
      approved,
      `${input.topicId}:${input.locale}:myth:${index}`,
    );
    if (!question) continue;
    questions.push(question);
    usedCorrect.add(card.fact);
  }

  const bodyOnly = approved.filter((sentence) => !keyPoints.includes(sentence));
  for (const [index, point] of keyPoints.entries()) {
    if (questions.length >= 3) break;
    if (usedCorrect.has(point) || bodyOnly.length < 2) continue;
    const question = makeQuestion(
      `${input.topicId}-key-${index}`,
      null,
      point,
      bodyOnly,
      `${input.topicId}:${input.locale}:key:${index}`,
    );
    if (!question) continue;
    questions.push(question);
    usedCorrect.add(point);
  }

  return questions;
}

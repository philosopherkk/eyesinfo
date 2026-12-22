/**
 * Same-topic learning checks. Every option is a verbatim key-point
 * sentence from this page. Myth-card wording, body paragraphs, warnings
 * and notes are not used. Emergency instructions are never distractors.
 */

export type TopicQuizQuestion = {
  promptKey: string;
  correct: string;
  options: string[];
};

const EMERGENCY_INSTRUCTION =
  /立即急症室|立即急诊室|致電\s*999|致电\s*999|999\s*[／/]\s*急症室|999\s*[／/]\s*急诊室|\b999\b|A&E|call\s*999|直ちに救急|救急外来|救急室/i;

export function isEmergencyInstruction(sentence: string): boolean {
  return EMERGENCY_INSTRUCTION.test(sentence);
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
  const candidates = unique(pool).filter(
    (item) => !avoid.has(item) && !isEmergencyInstruction(item),
  );
  return shuffleStable(candidates, seed).slice(0, count);
}

function makeQuestion(
  promptKey: string,
  correct: string,
  keyPoints: string[],
  seed: string,
): TopicQuizQuestion | null {
  const distractors = pickDistractors(keyPoints, new Set([correct]), seed, 2);
  if (distractors.length < 2) return null;
  return {
    promptKey,
    correct,
    options: shuffleStable([correct, ...distractors], `${seed}:opts`),
  };
}

/**
 * Up to three same-topic checks. Prompts stay as quiz chrome; every
 * option is a verbatim key point from this page. If two non-emergency
 * distractors cannot be formed, that question is skipped. An empty
 * list hides the quiz.
 */
export function buildTopicQuizQuestions(input: {
  topicId: string;
  locale: string;
  keyPoints: string[];
}): TopicQuizQuestion[] {
  const keyPoints = unique(input.keyPoints.map((s) => s.trim()).filter(Boolean));
  if (keyPoints.length < 3) return [];

  const questions: TopicQuizQuestion[] = [];
  const usedCorrect = new Set<string>();

  for (const [index, point] of keyPoints.entries()) {
    if (questions.length >= 3) break;
    if (usedCorrect.has(point)) continue;
    const question = makeQuestion(
      `${input.topicId}-key-${index}`,
      point,
      keyPoints,
      `${input.topicId}:${input.locale}:key:${index}`,
    );
    if (!question) continue;
    questions.push(question);
    usedCorrect.add(point);
  }

  return questions;
}

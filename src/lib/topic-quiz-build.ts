/**
 * Same-topic learning checks. Every option is a verbatim non-emergency
 * key-point sentence from this page. Myth-card wording, body paragraphs,
 * warnings and notes are not used. Emergency instructions, including
 * 立即急症室 and 999 lines, are not quiz choices.
 */

export type TopicQuizQuestion = {
  promptKey: string;
  options: string[];
};

const EMERGENCY_INSTRUCTION =
  /立即急症室|立即急诊室|致電\s*999|致电\s*999|999\s*[／/]\s*急症室|999\s*[／/]\s*急诊室|\b999\b|A&E|call\s*999|直ちに救急|救急外来|救急室/i;

export function isEmergencyInstruction(sentence: string): boolean {
  return EMERGENCY_INSTRUCTION.test(sentence);
}

export function isPageKeyPoint(sentence: string, keyPoints: string[]): boolean {
  const picked = sentence.trim();
  if (!picked) return false;
  return keyPoints.some((point) => point.trim() === picked);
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

/**
 * One recognition check. Options are verbatim non-emergency key points
 * from this page. Any of those key points matches the page. An empty
 * list hides the quiz.
 */
export function buildTopicQuizQuestions(input: {
  topicId: string;
  locale: string;
  keyPoints: string[];
}): TopicQuizQuestion[] {
  const offered = unique(
    input.keyPoints
      .map((s) => s.trim())
      .filter((s) => s && !isEmergencyInstruction(s)),
  );
  if (offered.length === 0) return [];

  return [
    {
      promptKey: `${input.topicId}-keypoints`,
      options: shuffleStable(offered, `${input.topicId}:${input.locale}:keypoints`).slice(
        0,
        3,
      ),
    },
  ];
}

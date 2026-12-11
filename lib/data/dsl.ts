/**
 * Compact authoring helpers for curriculum content.
 *
 *   q(type, difficulty, stem, [A, B, C, D], answerIndex, "step 1 | step 2", code?)
 *   ar(difficulty, assertion, reason, answerIndex, "steps")   // Assertion–Reason with standard options
 *   ch(id, title, summary, [badgeName, icon], concept, cards, quiz, boss)
 *
 * Type codes: M = MCQ, N = Numerical, C = Competency, A = Assertion-Reason, O = Output, S = Source-Based
 * Difficulty: e = easy, m = medium, h = hard
 */
import type { Chapter, Difficulty, Question, QuestionType } from "../types";

const TYPES = { M: "MCQ", N: "Numerical", C: "Competency", A: "Assertion-Reason", O: "Output", S: "Source-Based" } as const;
const DIFFS = { e: "easy", m: "medium", h: "hard" } as const;

type T = keyof typeof TYPES;
type D = keyof typeof DIFFS;
type Opts = [string, string, string, string];
type Ans = 0 | 1 | 2 | 3;

export interface RawQ {
  type: QuestionType;
  d: Difficulty;
  q: string;
  o: Opts;
  a: Ans;
  e: string[];
  code?: string;
}

export const q = (t: T, d: D, stem: string, o: Opts, a: Ans, e: string, code?: string): RawQ => ({
  type: TYPES[t],
  d: DIFFS[d],
  q: stem,
  o,
  a,
  e: e.split(" | "),
  ...(code ? { code } : {}),
});

export const AR_OPTIONS: Opts = [
  "Both A and R are true and R is the correct explanation of A",
  "Both A and R are true but R is not the correct explanation of A",
  "A is true but R is false",
  "A is false but R is true",
];

/** Assertion–Reason. a: 0 = both true & R explains, 1 = both true not explains, 2 = A true R false, 3 = A false R true */
export const ar = (d: D, assertion: string, reason: string, a: Ans, e: string): RawQ =>
  q("A", d, `Assertion (A): ${assertion}\nReason (R): ${reason}`, AR_OPTIONS, a, e);

/** [heading, points, formulas?, tip?] */
export type Sec = [string, string[], string[]?, string?];

export function ch(
  id: string,
  title: string,
  summary: string,
  badge: [string, string],
  concept: Sec[],
  cards: [string, string][],
  quiz: RawQ[],
  boss: RawQ[],
): Chapter {
  const withId = (list: RawQ[], tag: string): Question[] => list.map((r, i) => ({ id: `${id}-${tag}${i + 1}`, ...r }));
  return {
    id,
    title,
    summary,
    badge: { id: `${id}-badge`, name: badge[0], desc: `Defeated the ${title} boss`, icon: badge[1] },
    concept: concept.map(([heading, points, formulas, tip]) => ({ heading, points, ...(formulas ? { formulas } : {}), ...(tip ? { tip } : {}) })),
    flashcards: cards.map(([front, back]) => ({ front, back })),
    quiz: withId(quiz, "q"),
    boss: withId(boss, "b"),
  };
}

/** Append extra quiz questions to an existing (hand-written) chapter. */
export function extend(chapter: Chapter, quiz: RawQ[], boss: RawQ[] = []): Chapter {
  const n = chapter.quiz.length;
  const m = chapter.boss.length;
  return {
    ...chapter,
    quiz: [...chapter.quiz, ...quiz.map((r, i) => ({ id: `${chapter.id}-xq${n + i + 1}`, ...r }))],
    boss: [...chapter.boss, ...boss.map((r, i) => ({ id: `${chapter.id}-xb${m + i + 1}`, ...r }))],
  };
}

/** Re-home a chapter under another subject (shared syllabus) with subject-scoped badge ids. */
export const rehome = (c: Chapter, prefix: string): Chapter => ({ ...c, badge: { ...c.badge, id: `${prefix}-${c.badge.id}` } });

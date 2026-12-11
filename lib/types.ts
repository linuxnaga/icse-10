export type Group = "I" | "II" | "III";
export type Difficulty = "easy" | "medium" | "hard";
export type QuestionType = "MCQ" | "Numerical" | "Competency" | "Assertion-Reason" | "Output" | "Source-Based";
export type NodeKey = "concept" | "flashcards" | "quiz" | "boss";

export const NODE_ORDER: NodeKey[] = ["concept", "flashcards", "quiz", "boss"];

export const NODE_META: Record<NodeKey, { label: string; blurb: string }> = {
  concept: { label: "Concept Byte", blurb: "Bite-sized revision notes & formulas" },
  flashcards: { label: "Flashcard Blitz", blurb: "Timed swipeable memory cards" },
  quiz: { label: "Board-Pattern Quiz", blurb: "ICSE specimen-style MCQs & CBQs" },
  boss: { label: "Boss Battle", blurb: "10 questions · 5 min · score 7+ to win" },
};

export interface ConceptSection {
  heading: string;
  points: string[];
  formulas?: string[];
  tip?: string;
}

export interface Flashcard {
  front: string;
  back: string;
}

export interface Question {
  id: string;
  type: QuestionType;
  d: Difficulty;
  q: string;
  /** optional code block or source passage shown under the stem */
  code?: string;
  o: [string, string, string, string];
  /** index of the correct option */
  a: 0 | 1 | 2 | 3;
  /** step-by-step explanation */
  e: string[];
}

export interface ChapterBadge {
  id: string;
  name: string;
  desc: string;
  icon: string; // lucide icon name (see components/Icon.tsx)
}

export interface Chapter {
  id: string;
  title: string;
  summary: string;
  concept: ConceptSection[];
  flashcards: Flashcard[];
  quiz: Question[];
  /** extra boss-only questions; boss battle draws 10 from quiz + boss pool */
  boss: Question[];
  badge: ChapterBadge;
}

export interface Subject {
  id: string;
  name: string;
  short: string;
  group: Group;
  color: string; // hex accent
  icon: string;
  tagline: string;
  /** full playable chapters */
  chapters: Chapter[];
  /** remaining syllabus chapter titles shown as "coming soon" */
  upcoming: string[];
}

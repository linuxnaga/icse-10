import { SUBJECTS } from "./data/subjects";

export type Rarity = "common" | "rare" | "epic" | "legendary";

export interface BadgeDef {
  id: string;
  name: string;
  desc: string;
  icon: string;
  rarity: Rarity;
  /** subject accent, if subject-specific */
  color?: string;
  /** subject this badge belongs to (chapter + mastery badges) */
  subjectId?: string;
  kind: "milestone" | "chapter" | "mastery";
}

const GENERAL: BadgeDef[] = [
  { id: "first-steps", name: "First Steps", desc: "Complete your first Concept Byte", icon: "Footprints", rarity: "common", kind: "milestone" },
  { id: "card-shark", name: "Card Shark", desc: "Finish a Flashcard Blitz", icon: "Layers", rarity: "common", kind: "milestone" },
  { id: "sharp-shooter", name: "Sharp Shooter", desc: "Score 100% in a Board-Pattern Quiz", icon: "Target", rarity: "rare", kind: "milestone" },
  { id: "combo-king", name: "Combo King", desc: "Hit a 5-answer combo", icon: "Flame", rarity: "rare", kind: "milestone" },
  { id: "flawless-victory", name: "Flawless Victory", desc: "Defeat a boss with 10/10", icon: "Crown", rarity: "legendary", kind: "milestone" },
  { id: "practice-rookie", name: "Practice Rookie", desc: "Finish a Practice Arena round", icon: "Dices", rarity: "common", kind: "milestone" },
  { id: "practice-pro", name: "Practice Pro", desc: "Answer 100 Practice Arena questions", icon: "Infinity", rarity: "epic", kind: "milestone" },
  { id: "polymath", name: "Polymath", desc: "Defeat a boss in 5 different subjects", icon: "Sparkles", rarity: "epic", kind: "milestone" },
  { id: "streak-3", name: "3-Day Streak", desc: "Study 3 days in a row", icon: "CalendarCheck", rarity: "common", kind: "milestone" },
  { id: "streak-7", name: "7-Day Streak", desc: "Study 7 days in a row", icon: "CalendarHeart", rarity: "epic", kind: "milestone" },
  { id: "level-5", name: "Concept Knight", desc: "Reach Level 5", icon: "Award", rarity: "rare", kind: "milestone" },
  { id: "level-10", name: "Double Digits", desc: "Reach Level 10", icon: "Medal", rarity: "epic", kind: "milestone" },
  { id: "level-20", name: "ICSE Centurion", desc: "Reach Level 20", icon: "Crown", rarity: "legendary", kind: "milestone" },
  { id: "coin-hoarder", name: "Coin Hoarder", desc: "Hold 500 Scholar Coins at once", icon: "Coins", rarity: "rare", kind: "milestone" },
  { id: "shopper", name: "Window Shopper", desc: "Buy your first item in the Streak Shop", icon: "ShoppingBag", rarity: "common", kind: "milestone" },
];

const MASTERY_NAMES: Record<string, string> = {
  "english-language": "Grammar Grandmaster",
  "english-literature": "Bard Scholar",
  "history-civics": "Civics Champion",
  geography: "Geo Guru",
  mathematics: "Maths Maestro",
  physics: "Physics Phenom",
  chemistry: "Chemistry Conqueror",
  biology: "Bio Boss",
  "commercial-studies": "Commerce Captain",
  economics: "Econ Emperor",
  "computer-applications": "Code Sensei",
  "economic-applications": "Applied Economist",
  "commercial-applications": "Business Builder",
};

const SUBJECT_MASTERY: BadgeDef[] = SUBJECTS.map((s) => ({
  id: `${s.id}-mastery`,
  name: MASTERY_NAMES[s.id] ?? `${s.name} Master`,
  desc: `Defeat every ${s.name} boss`,
  icon: s.icon,
  rarity: "legendary" as Rarity,
  color: s.color,
  subjectId: s.id,
  kind: "mastery" as const,
}));

export const MASTERY_BY_SUBJECT: Record<string, string> = Object.fromEntries(SUBJECT_MASTERY.map((b) => [b.subjectId!, b.id]));

const CHAPTER_BADGES: BadgeDef[] = SUBJECTS.flatMap((s) =>
  s.chapters.map((c) => ({ ...c.badge, rarity: "rare" as Rarity, color: s.color, subjectId: s.id, kind: "chapter" as const })),
);

export const ALL_BADGES: BadgeDef[] = [...GENERAL, ...SUBJECT_MASTERY, ...CHAPTER_BADGES];

const BY_ID = new Map(ALL_BADGES.map((b) => [b.id, b]));
export const badgeById = (id: string) => BY_ID.get(id);

export const RARITY_STYLE: Record<Rarity, { from: string; to: string; label: string }> = {
  common: { from: "#64748B", to: "#94A3B8", label: "Common" },
  rare: { from: "#0EA5E9", to: "#6366F1", label: "Rare" },
  epic: { from: "#A855F7", to: "#EC4899", label: "Epic" },
  legendary: { from: "#F59E0B", to: "#EF4444", label: "Legendary" },
};

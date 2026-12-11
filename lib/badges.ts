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
  /** if the world isn't playable yet, show as "coming soon" */
  comingSoon?: boolean;
}

const GENERAL: BadgeDef[] = [
  { id: "first-steps", name: "First Steps", desc: "Complete your first Concept Byte", icon: "Footprints", rarity: "common" },
  { id: "card-shark", name: "Card Shark", desc: "Finish a Flashcard Blitz", icon: "Layers", rarity: "common" },
  { id: "sharp-shooter", name: "Sharp Shooter", desc: "Score 100% in a Board-Pattern Quiz", icon: "Target", rarity: "rare" },
  { id: "combo-king", name: "Combo King", desc: "Hit a 5-answer combo", icon: "Flame", rarity: "rare" },
  { id: "flawless-victory", name: "Flawless Victory", desc: "Defeat a boss with 10/10", icon: "Crown", rarity: "legendary" },
  { id: "streak-3", name: "3-Day Streak", desc: "Study 3 days in a row", icon: "CalendarCheck", rarity: "common" },
  { id: "streak-7", name: "7-Day Streak", desc: "Study 7 days in a row", icon: "CalendarHeart", rarity: "epic" },
  { id: "level-5", name: "Concept Knight", desc: "Reach Level 5", icon: "Award", rarity: "rare" },
  { id: "level-10", name: "Double Digits", desc: "Reach Level 10", icon: "Medal", rarity: "epic" },
  { id: "coin-hoarder", name: "Coin Hoarder", desc: "Hold 500 Scholar Coins at once", icon: "Coins", rarity: "rare" },
  { id: "shopper", name: "Window Shopper", desc: "Buy your first item in the Streak Shop", icon: "ShoppingBag", rarity: "common" },
];

const SUBJECT_MASTERY: BadgeDef[] = [
  { id: "physics-phenom", name: "Physics Phenom", desc: "Defeat every Physics boss", icon: "Atom", rarity: "epic", color: "#38BDF8" },
  { id: "code-sensei", name: "Code Sensei", desc: "Defeat every Computer Applications boss", icon: "Code2", rarity: "epic", color: "#A3E635" },
  { id: "civics-champion", name: "Civics Champion", desc: "Defeat every History & Civics boss", icon: "Landmark", rarity: "epic", color: "#F59E0B" },
  { id: "toposheet-master", name: "Toposheet Master", desc: "Master Topographical Maps", icon: "Map", rarity: "epic", color: "#2DD4BF", comingSoon: true },
  { id: "organic-wizard", name: "Organic Wizard", desc: "Master Organic Chemistry", icon: "FlaskConical", rarity: "epic", color: "#F472B6", comingSoon: true },
  { id: "bard-scholar", name: "Bard Scholar", desc: "Master Julius Caesar", icon: "BookOpen", rarity: "epic", color: "#E879F9", comingSoon: true },
];

export const MASTERY_BY_SUBJECT: Record<string, string> = {
  physics: "physics-phenom",
  "computer-applications": "code-sensei",
  "history-civics": "civics-champion",
};

const CHAPTER_BADGES: BadgeDef[] = SUBJECTS.flatMap((s) =>
  s.chapters.map((c) => ({ ...c.badge, rarity: "rare" as Rarity, color: s.color })),
);

export const ALL_BADGES: BadgeDef[] = [...GENERAL, ...CHAPTER_BADGES, ...SUBJECT_MASTERY];

export const badgeById = (id: string) => ALL_BADGES.find((b) => b.id === id);

export const RARITY_STYLE: Record<Rarity, { from: string; to: string; label: string }> = {
  common: { from: "#64748B", to: "#94A3B8", label: "Common" },
  rare: { from: "#0EA5E9", to: "#6366F1", label: "Rare" },
  epic: { from: "#A855F7", to: "#EC4899", label: "Epic" },
  legendary: { from: "#F59E0B", to: "#EF4444", label: "Legendary" },
};

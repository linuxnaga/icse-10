/** Pure game-rule helpers: levels, ranks, combos, rewards. No React, no storage. */

export const RANKS = [
  { minLevel: 1, title: "Novice Cadet" },
  { minLevel: 3, title: "Syllabus Scout" },
  { minLevel: 5, title: "Concept Knight" },
  { minLevel: 8, title: "Formula Fighter" },
  { minLevel: 12, title: "Board Scholar" },
  { minLevel: 16, title: "Topper Elite" },
  { minLevel: 20, title: "ICSE Centurion" },
] as const;

/** XP needed to go from `level` to `level + 1`. */
export const xpForLevel = (level: number) => 100 + (level - 1) * 50;

export function levelFromXp(totalXp: number) {
  let level = 1;
  let remaining = totalXp;
  while (remaining >= xpForLevel(level)) {
    remaining -= xpForLevel(level);
    level++;
  }
  const needed = xpForLevel(level);
  return { level, into: remaining, needed, pct: remaining / needed };
}

export function rankFor(level: number) {
  let r: (typeof RANKS)[number] = RANKS[0];
  for (const rank of RANKS) if (level >= rank.minLevel) r = rank;
  return r.title;
}

export function nextRank(level: number) {
  return RANKS.find((r) => r.minLevel > level);
}

/** Combo multiplier: 1x, then +0.5x every 2 consecutive correct answers, capped at 3x. */
export function comboMultiplier(combo: number) {
  return Math.min(3, 1 + 0.5 * Math.floor(combo / 2));
}

export const REWARDS = {
  concept: { xp: 25, coins: 5 },
  flashcardKnown: 5,
  flashcardComplete: { xp: 15, coins: 5 },
  quizCorrect: 10,
  bossCorrect: 15,
  bossWin: { xp: 100, coins: 50 },
  quizCoinsPerCorrect: 2,
  practiceCorrect: 6,
  practiceCoinsPerCorrect: 1,
  replayFactor: 0.5,
  dailyGoal: 100,
};

export const BOSS_PASS = 7;
export const BOSS_QUESTIONS = 10;
export const BOSS_SECONDS = 300;
export const BOSS_HEARTS = 3;
export const QUIZ_SECONDS_PER_Q = 45;
export const FLASH_SECONDS = 90;

export const todayKey = (d = new Date()) => {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
};

export function daysBetween(a: string, b: string) {
  const da = new Date(a + "T00:00:00");
  const db = new Date(b + "T00:00:00");
  return Math.round((db.getTime() - da.getTime()) / 86_400_000);
}

/** ISO-ish week key (Monday start) for weekly leaderboard resets. */
export function weekKey(d = new Date()) {
  const day = (d.getDay() + 6) % 7; // Mon = 0
  const monday = new Date(d);
  monday.setDate(d.getDate() - day);
  return todayKey(monday);
}

export function shuffle<T>(arr: T[], seed?: number): T[] {
  const a = [...arr];
  let s = seed ?? Math.floor(Math.random() * 1e9);
  const rand = () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

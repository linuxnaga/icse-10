import { weekKey } from "./game";

/** Simulated peers. Weekly XP is seeded by week so it is stable across reloads and grows through the week. */
const PEERS = [
  { name: "Aarav K.", school: "Kolkata", avatar: "Rocket", color: "#F472B6" },
  { name: "Ishita R.", school: "Lucknow", avatar: "Brain", color: "#34D399" },
  { name: "Kabir S.", school: "Bengaluru", avatar: "Ghost", color: "#E2E8F0" },
  { name: "Ananya M.", school: "Darjeeling", avatar: "Crown", color: "#FBBF24" },
  { name: "Vihaan P.", school: "Mumbai", avatar: "Bird", color: "#A78BFA" },
  { name: "Saanvi D.", school: "Pune", avatar: "Rocket", color: "#38BDF8" },
  { name: "Reyansh G.", school: "Chennai", avatar: "Brain", color: "#FB923C" },
  { name: "Meera J.", school: "Shillong", avatar: "Bird", color: "#2DD4BF" },
  { name: "Arjun N.", school: "New Delhi", avatar: "Ghost", color: "#A3E635" },
];

function hash(str: string) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export interface LeaderRow {
  name: string;
  school: string;
  avatar: string;
  color: string;
  xp: number;
  isYou?: boolean;
}

export function weeklyLeaderboard(you: { name: string; xp: number; avatar: string; color: string }): LeaderRow[] {
  const wk = weekKey();
  const dayOfWeek = ((new Date().getDay() + 6) % 7) + 1; // Mon=1 … Sun=7
  const rows: LeaderRow[] = PEERS.map((p) => {
    const target = 180 + (hash(wk + p.name) % 900); // full-week target 180–1080
    const xp = Math.round((target * dayOfWeek) / 7);
    return { ...p, xp };
  });
  rows.push({ name: you.name, school: "Your city", avatar: you.avatar, color: you.color, xp: you.xp, isYou: true });
  return rows.sort((a, b) => b.xp - a.xp);
}

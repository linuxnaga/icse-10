"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { playerStorage, STORAGE_KEY } from "./storage";
import { REWARDS, daysBetween, levelFromXp, todayKey, weekKey } from "./game";
import { SUBJECTS, chapterKey } from "./data/subjects";
import { MASTERY_BY_SUBJECT, badgeById } from "./badges";
import { shopItem } from "./shop";
import type { NodeKey } from "./types";

export interface ChapterProgress {
  concept?: boolean;
  flashcards?: boolean;
  quiz?: boolean;
  boss?: boolean;
  bestQuiz?: number; // correct out of quiz length
  bestBoss?: number; // correct out of 10
}

export interface SubjectStats {
  attempted: number;
  correct: number;
  xp: number;
}

export interface Toast {
  id: number;
  kind: "xp" | "coin" | "badge" | "info" | "freeze";
  text: string;
  sub?: string;
  icon?: string;
}

export interface ActivityLog {
  ts: number;
  label: string;
  xp: number;
  coins: number;
  color: string;
}

export interface ActivityInput {
  subjectId: string;
  chapterId: string;
  node: NodeKey;
  label: string;
  /** raw XP before replay penalty */
  xp: number;
  coins: number;
  correct?: number;
  total?: number;
  maxCombo?: number;
  passed?: boolean;
}

export interface PracticeInput {
  subjectId: string;
  correct: number;
  total: number;
  xp: number;
  coins: number;
  maxCombo: number;
}

export interface ActivityResult {
  firstClear: boolean;
  xpGained: number;
  coinsGained: number;
  xpBefore: number;
  xpAfter: number;
  levelBefore: number;
  levelAfter: number;
  newBadges: string[];
  unlockedNextChapter: boolean;
}

interface PersistedState {
  profile: { name: string; avatar: string; theme: string };
  xp: number;
  coins: number;
  streak: { count: number; best: number; lastActive: string | null };
  daily: { date: string; xp: number };
  weekly: { week: string; xp: number };
  inventory: Record<string, number>;
  owned: string[];
  progress: Record<string, ChapterProgress>;
  stats: Record<string, SubjectStats>;
  badges: Record<string, number>;
  last: { subjectId: string; chapterId: string } | null;
  bestCombo: number;
  log: ActivityLog[];
  practiceAnswered: number;
}

interface TransientState {
  toasts: Toast[];
  levelUp: number | null;
}

interface Actions {
  completeActivity: (input: ActivityInput) => ActivityResult;
  completePractice: (input: PracticeInput) => ActivityResult;
  recordVisit: (subjectId: string, chapterId: string) => void;
  buy: (itemId: string) => { ok: boolean; reason?: string };
  equip: (itemId: string) => void;
  consumeFiftyFifty: () => boolean;
  setName: (name: string) => void;
  checkStreakOnLoad: () => void;
  pushToast: (t: Omit<Toast, "id">) => void;
  dismissToast: (id: number) => void;
  dismissLevelUp: () => void;
  resetAll: () => void;
}

export type GameState = PersistedState & TransientState & Actions;

const initial = (): PersistedState => ({
  profile: { name: "Scholar", avatar: "avatar-owl", theme: "theme-cyber" },
  xp: 0,
  coins: 100,
  streak: { count: 0, best: 0, lastActive: null },
  daily: { date: todayKey(), xp: 0 },
  weekly: { week: weekKey(), xp: 0 },
  inventory: { "streak-freeze": 1, "fifty-fifty": 2 },
  owned: ["avatar-owl", "theme-cyber"],
  progress: {},
  stats: {},
  badges: {},
  last: null,
  bestCombo: 0,
  log: [],
  practiceAnswered: 0,
});

let toastSeq = 1;

export const useGame = create<GameState>()(
  persist(
    (set, get) => {
      /** grant badges not yet owned; returns newly granted ids */
      const grant = (ids: string[], draft: PersistedState): string[] => {
        const fresh = ids.filter((id) => !draft.badges[id]);
        fresh.forEach((id) => (draft.badges[id] = Date.now()));
        return fresh;
      };

      const evaluateBadges = (d: PersistedState, extra: { quizPerfect?: boolean; bossPerfect?: boolean; combo?: number }) => {
        const ids: string[] = [];
        const anyNode = (k: NodeKey) => Object.values(d.progress).some((p) => p[k]);
        if (anyNode("concept")) ids.push("first-steps");
        if (anyNode("flashcards")) ids.push("card-shark");
        if (extra.quizPerfect) ids.push("sharp-shooter");
        if (extra.bossPerfect) ids.push("flawless-victory");
        if ((extra.combo ?? 0) >= 5 || d.bestCombo >= 5) ids.push("combo-king");
        if (d.streak.count >= 3) ids.push("streak-3");
        if (d.streak.count >= 7) ids.push("streak-7");
        const lvl = levelFromXp(d.xp).level;
        if (lvl >= 5) ids.push("level-5");
        if (lvl >= 10) ids.push("level-10");
        if (lvl >= 20) ids.push("level-20");
        if (d.practiceAnswered > 0) ids.push("practice-rookie");
        if (d.practiceAnswered >= 100) ids.push("practice-pro");
        const subjectsWithBoss = SUBJECTS.filter((s) => s.chapters.some((c) => d.progress[chapterKey(s.id, c.id)]?.boss)).length;
        if (subjectsWithBoss >= 5) ids.push("polymath");
        if (d.coins >= 500) ids.push("coin-hoarder");
        for (const s of SUBJECTS) {
          for (const c of s.chapters) if (d.progress[chapterKey(s.id, c.id)]?.boss) ids.push(c.badge.id);
          const mastery = MASTERY_BY_SUBJECT[s.id];
          if (mastery && s.chapters.length && s.chapters.every((c) => d.progress[chapterKey(s.id, c.id)]?.boss)) ids.push(mastery);
        }
        return grant(ids, d);
      };

      /** advance streak for activity today; returns updated streak */
      const touchStreak = (d: PersistedState) => {
        const today = todayKey();
        const { lastActive, count, best } = d.streak;
        let next = count;
        if (!lastActive) next = 1;
        else {
          const gap = daysBetween(lastActive, today);
          if (gap === 0) next = Math.max(1, count);
          else if (gap === 1) next = count + 1;
          else next = 1;
        }
        d.streak = { count: next, best: Math.max(best, next), lastActive: today };
      };

      const rollPeriods = (d: PersistedState) => {
        const t = todayKey();
        const w = weekKey();
        if (d.daily.date !== t) d.daily = { date: t, xp: 0 };
        if (d.weekly.week !== w) d.weekly = { week: w, xp: 0 };
      };

      return {
        ...initial(),
        toasts: [],
        levelUp: null,

        completeActivity: (input) => {
          const s = get();
          const d: PersistedState = structuredClone(pick(s));
          const key = chapterKey(input.subjectId, input.chapterId);
          const prog: ChapterProgress = { ...(d.progress[key] ?? {}) };
          const subject = SUBJECTS.find((x) => x.id === input.subjectId);
          const chIdx = subject?.chapters.findIndex((c) => c.id === input.chapterId) ?? -1;

          const wasDone = !!prog[input.node];
          // a node counts as "cleared" for unlock purposes only on a pass
          const clears =
            input.node === "boss" ? !!input.passed : input.node === "quiz" ? (input.correct ?? 0) * 2 >= (input.total ?? 1) : true;
          const firstClear = clears && !wasDone;
          const factor = wasDone ? REWARDS.replayFactor : 1;
          const xpGained = Math.round(input.xp * factor);
          const coinsGained = Math.round(input.coins * factor);

          const levelBefore = levelFromXp(d.xp).level;
          const xpBefore = d.xp;

          rollPeriods(d);
          touchStreak(d);
          d.xp += xpGained;
          d.coins += coinsGained;
          d.daily.xp += xpGained;
          d.weekly.xp += xpGained;

          if (clears) prog[input.node] = true;
          if (input.node === "quiz" && input.correct != null) prog.bestQuiz = Math.max(prog.bestQuiz ?? 0, input.correct);
          if (input.node === "boss" && input.correct != null) prog.bestBoss = Math.max(prog.bestBoss ?? 0, input.correct);
          d.progress[key] = prog;

          if (input.total) {
            const st = d.stats[input.subjectId] ?? { attempted: 0, correct: 0, xp: 0 };
            d.stats[input.subjectId] = { attempted: st.attempted + input.total, correct: st.correct + (input.correct ?? 0), xp: st.xp + xpGained };
          } else {
            const st = d.stats[input.subjectId] ?? { attempted: 0, correct: 0, xp: 0 };
            d.stats[input.subjectId] = { ...st, xp: st.xp + xpGained };
          }
          d.bestCombo = Math.max(d.bestCombo, input.maxCombo ?? 0);
          d.last = { subjectId: input.subjectId, chapterId: input.chapterId };
          d.log = [{ ts: Date.now(), label: input.label, xp: xpGained, coins: coinsGained, color: subject?.color ?? "#22D3EE" }, ...d.log].slice(0, 25);

          const newBadges = evaluateBadges(d, {
            quizPerfect: input.node === "quiz" && input.total != null && input.correct === input.total,
            bossPerfect: input.node === "boss" && input.correct === 10,
            combo: input.maxCombo,
          });

          const levelAfter = levelFromXp(d.xp).level;
          const unlockedNextChapter =
            input.node === "boss" && firstClear && !!subject && chIdx >= 0 && chIdx < subject.chapters.length - 1;

          const toasts: Toast[] = [];
          if (xpGained) toasts.push({ id: toastSeq++, kind: "xp", text: `+${xpGained} XP`, sub: wasDone ? "Replay bonus (50%)" : input.label });
          if (coinsGained) toasts.push({ id: toastSeq++, kind: "coin", text: `+${coinsGained} Scholar Coins` });
          newBadges.forEach((b) => toasts.push({ id: toastSeq++, kind: "badge", text: `Badge unlocked: ${badgeById(b)?.name}`, sub: badgeById(b)?.desc, icon: badgeById(b)?.icon }));

          set({
            ...d,
            toasts: [...get().toasts, ...toasts],
            levelUp: levelAfter > levelBefore ? levelAfter : get().levelUp,
          });

          return { firstClear, xpGained, coinsGained, xpBefore, xpAfter: d.xp, levelBefore, levelAfter, newBadges, unlockedNextChapter };
        },

        completePractice: (input) => {
          const s = get();
          const d: PersistedState = structuredClone(pick(s));
          const subject = SUBJECTS.find((x) => x.id === input.subjectId);
          const levelBefore = levelFromXp(d.xp).level;
          const xpBefore = d.xp;
          rollPeriods(d);
          touchStreak(d);
          d.xp += input.xp;
          d.coins += input.coins;
          d.daily.xp += input.xp;
          d.weekly.xp += input.xp;
          d.practiceAnswered += input.total;
          const st = d.stats[input.subjectId] ?? { attempted: 0, correct: 0, xp: 0 };
          d.stats[input.subjectId] = { attempted: st.attempted + input.total, correct: st.correct + input.correct, xp: st.xp + input.xp };
          d.bestCombo = Math.max(d.bestCombo, input.maxCombo);
          d.log = [{ ts: Date.now(), label: `${subject?.name ?? "Practice"} · Practice Arena`, xp: input.xp, coins: input.coins, color: subject?.color ?? "#22D3EE" }, ...d.log].slice(0, 25);
          const newBadges = evaluateBadges(d, { combo: input.maxCombo });
          const levelAfter = levelFromXp(d.xp).level;
          const toasts: Toast[] = [];
          if (input.xp) toasts.push({ id: toastSeq++, kind: "xp", text: `+${input.xp} XP`, sub: "Practice Arena" });
          if (input.coins) toasts.push({ id: toastSeq++, kind: "coin", text: `+${input.coins} Scholar Coins` });
          newBadges.forEach((b) => toasts.push({ id: toastSeq++, kind: "badge", text: `Badge unlocked: ${badgeById(b)?.name}`, sub: badgeById(b)?.desc, icon: badgeById(b)?.icon }));
          set({ ...d, toasts: [...get().toasts, ...toasts], levelUp: levelAfter > levelBefore ? levelAfter : get().levelUp });
          return { firstClear: true, xpGained: input.xp, coinsGained: input.coins, xpBefore, xpAfter: d.xp, levelBefore, levelAfter, newBadges, unlockedNextChapter: false };
        },

        recordVisit: (subjectId, chapterId) => set({ last: { subjectId, chapterId } }),

        buy: (itemId) => {
          const item = shopItem(itemId);
          const s = get();
          if (!item) return { ok: false, reason: "Unknown item" };
          if (item.kind !== "consumable" && s.owned.includes(itemId)) return { ok: false, reason: "Already owned" };
          if (s.coins < item.price) return { ok: false, reason: `Need ${item.price - s.coins} more coins` };
          const d: PersistedState = structuredClone(pick(s));
          d.coins -= item.price;
          if (item.kind === "consumable") d.inventory[itemId] = (d.inventory[itemId] ?? 0) + 1;
          else d.owned.push(itemId);
          const fresh = grant(["shopper"], d);
          const toasts: Toast[] = [{ id: toastSeq++, kind: "info", text: `Purchased ${item.name}`, sub: `−${item.price} coins`, icon: item.icon }];
          fresh.forEach((b) => toasts.push({ id: toastSeq++, kind: "badge", text: `Badge unlocked: ${badgeById(b)?.name}`, sub: badgeById(b)?.desc, icon: badgeById(b)?.icon }));
          set({ ...d, toasts: [...s.toasts, ...toasts] });
          return { ok: true };
        },

        equip: (itemId) => {
          const item = shopItem(itemId);
          const s = get();
          if (!item || !s.owned.includes(itemId)) return;
          if (item.kind === "avatar") set({ profile: { ...s.profile, avatar: itemId } });
          if (item.kind === "theme") set({ profile: { ...s.profile, theme: itemId } });
        },

        consumeFiftyFifty: () => {
          const s = get();
          const n = s.inventory["fifty-fifty"] ?? 0;
          if (n <= 0) return false;
          set({ inventory: { ...s.inventory, "fifty-fifty": n - 1 } });
          return true;
        },

        setName: (name) => set({ profile: { ...get().profile, name: name.trim().slice(0, 20) || "Scholar" } }),

        checkStreakOnLoad: () => {
          const s = get();
          const d: PersistedState = structuredClone(pick(s));
          rollPeriods(d);
          const today = todayKey();
          const { lastActive, count } = d.streak;
          const toasts: Toast[] = [];
          if (lastActive && count > 0) {
            const gap = daysBetween(lastActive, today);
            const missed = gap - 1;
            if (missed > 0) {
              const freezes = d.inventory["streak-freeze"] ?? 0;
              if (freezes >= missed) {
                d.inventory["streak-freeze"] = freezes - missed;
                const y = new Date();
                y.setDate(y.getDate() - 1);
                d.streak.lastActive = todayKey(y);
                toasts.push({ id: toastSeq++, kind: "freeze", text: `Streak Freeze used ×${missed}`, sub: `Your ${count}-day streak is safe!`, icon: "Snowflake" });
              } else {
                d.streak.count = 0;
                toasts.push({ id: toastSeq++, kind: "info", text: "Streak reset", sub: "Complete any activity to start a new one.", icon: "Flame" });
              }
            }
          }
          set({ ...d, toasts: [...s.toasts, ...toasts] });
        },

        pushToast: (t) => set({ toasts: [...get().toasts, { ...t, id: toastSeq++ }] }),
        dismissToast: (id) => set({ toasts: get().toasts.filter((t) => t.id !== id) }),
        dismissLevelUp: () => set({ levelUp: null }),
        resetAll: () => set({ ...initial(), toasts: [], levelUp: null }),
      };
    },
    {
      name: STORAGE_KEY,
      storage: playerStorage,
      version: 2,
      partialize: (s) => pick(s),
      migrate: (persisted) => ({ ...initial(), ...(persisted as Partial<PersistedState>) }),
    },
  ),
);

function pick(s: GameState): PersistedState {
  return {
    profile: s.profile,
    xp: s.xp,
    coins: s.coins,
    streak: s.streak,
    daily: s.daily,
    weekly: s.weekly,
    inventory: s.inventory,
    owned: s.owned,
    progress: s.progress,
    stats: s.stats,
    badges: s.badges,
    last: s.last,
    bestCombo: s.bestCombo,
    log: s.log,
    practiceAnswered: s.practiceAnswered ?? 0,
  };
}

/* ── selectors / derived helpers ── */

export function chapterUnlocked(progress: Record<string, ChapterProgress>, subjectId: string, index: number) {
  if (index === 0) return true;
  const s = SUBJECTS.find((x) => x.id === subjectId);
  const prev = s?.chapters[index - 1];
  return !!prev && !!progress[chapterKey(subjectId, prev.id)]?.boss;
}

export function nodeUnlocked(p: ChapterProgress | undefined, node: NodeKey) {
  switch (node) {
    case "concept":
      return true;
    case "flashcards":
      return !!p?.concept;
    case "quiz":
      return !!p?.flashcards;
    case "boss":
      return !!p?.quiz;
  }
}

export function chapterCompletion(p: ChapterProgress | undefined) {
  if (!p) return 0;
  return [p.concept, p.flashcards, p.quiz, p.boss].filter(Boolean).length / 4;
}

export function subjectCompletion(progress: Record<string, ChapterProgress>, subjectId: string) {
  const s = SUBJECTS.find((x) => x.id === subjectId);
  if (!s || !s.chapters.length) return 0;
  const sum = s.chapters.reduce((acc, c) => acc + chapterCompletion(progress[chapterKey(subjectId, c.id)]), 0);
  return sum / s.chapters.length;
}

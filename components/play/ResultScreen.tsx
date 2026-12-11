"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Coins, RotateCcw, Sparkles, Unlock } from "lucide-react";
import type { ActivityResult } from "@/lib/store";
import { levelFromXp } from "@/lib/game";
import { badgeById } from "@/lib/badges";
import { BadgeMedal } from "../ui";
import { fireConfetti } from "@/lib/confetti";

export interface ResultProps {
  title: string;
  subtitle: string;
  success: boolean;
  accent: string;
  stats: { label: string; value: string }[];
  breakdown: { label: string; xp: number }[];
  result: ActivityResult;
  next?: { href: string; label: string };
  backHref: string;
  onRetry: () => void;
  retryLabel?: string;
  secondary?: { label: string; onClick: () => void };
  children?: React.ReactNode;
}

export function ResultScreen({ title, subtitle, success, accent, stats, breakdown, result, next, backHref, onRetry, retryLabel, secondary, children }: ResultProps) {
  const before = levelFromXp(result.xpBefore);
  const after = levelFromXp(result.xpAfter);
  const [barPct, setBarPct] = useState(before.pct);

  useEffect(() => {
    if (success) fireConfetti(result.newBadges.length ? "big" : "small");
    const t = setTimeout(() => setBarPct(after.level > before.level ? 1 : after.pct), 350);
    const t2 = after.level > before.level ? setTimeout(() => setBarPct(after.pct), 1300) : undefined;
    return () => {
      clearTimeout(t);
      if (t2) clearTimeout(t2);
    };
  }, [success, after.level, after.pct, before.level, result.newBadges.length]);

  const raw = breakdown.reduce((a, b) => a + b.xp, 0);

  return (
    <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} className="mx-auto max-w-xl space-y-5">
      <div className="glass relative overflow-hidden p-6 text-center">
        <div className="absolute inset-x-0 -top-24 mx-auto h-48 w-48 rounded-full blur-3xl" style={{ background: success ? `${accent}55` : "#ef444433" }} />
        <motion.h1
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 12 }}
          className="relative font-display text-4xl font-bold"
          style={{ color: success ? accent : "#FCA5A5" }}
        >
          {title}
        </motion.h1>
        <p className="relative mt-1 text-sm text-slate-300">{subtitle}</p>

        <div className="relative mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="rounded-xl bg-white/5 p-2.5">
              <div className="font-display text-lg font-semibold tabular-nums text-white">{s.value}</div>
              <div className="text-[11px] text-slate-400">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="glass p-5">
        <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-white">
          <Sparkles size={16} className="text-cyan-300" /> XP breakdown
        </div>
        <ul className="space-y-1.5 text-sm">
          {breakdown.filter((b) => b.xp > 0).map((b) => (
            <li key={b.label} className="flex justify-between text-slate-300">
              <span>{b.label}</span>
              <span className="tabular-nums">+{b.xp}</span>
            </li>
          ))}
          {!result.firstClear && result.xpGained < raw && (
            <li className="flex justify-between text-slate-500">
              <span>Replay (50%)</span>
              <span className="tabular-nums">−{raw - result.xpGained}</span>
            </li>
          )}
          <li className="flex justify-between border-t border-white/10 pt-2 font-semibold text-white">
            <span>Total</span>
            <span className="flex items-center gap-3 tabular-nums">
              <span className="text-cyan-300">+{result.xpGained} XP</span>
              <span className="flex items-center gap-1 text-yellow-300">
                <Coins size={14} />+{result.coinsGained}
              </span>
            </span>
          </li>
        </ul>

        <div className="mt-4">
          <div className="mb-1 flex justify-between text-xs text-slate-400">
            <span>Level {after.level}</span>
            <span className="tabular-nums">
              {after.into} / {after.needed} XP
            </span>
          </div>
          <div className="h-3 overflow-hidden rounded-full bg-white/10">
            <motion.div className="brand-bg h-full rounded-full" animate={{ width: `${barPct * 100}%` }} transition={{ duration: 0.8, ease: "easeOut" }} />
          </div>
          {after.level > before.level && <div className="mt-2 text-center text-sm font-semibold text-emerald-300">Level up! {before.level} → {after.level}</div>}
        </div>
      </div>

      {(result.newBadges.length > 0 || result.unlockedNextChapter) && (
        <div className="glass space-y-3 p-5">
          {result.unlockedNextChapter && (
            <div className="flex items-center gap-2 text-sm font-semibold text-emerald-300">
              <Unlock size={16} /> Next chapter unlocked!
            </div>
          )}
          {result.newBadges.length > 0 && (
            <div className="flex flex-wrap justify-center gap-4">
              {result.newBadges.map((id, i) => {
                const b = badgeById(id);
                if (!b) return null;
                return (
                  <motion.div key={id} initial={{ scale: 0, rotate: -20 }} animate={{ scale: 1, rotate: 0 }} transition={{ delay: 0.3 + i * 0.15, type: "spring" }} className="flex w-28 flex-col items-center text-center">
                    <BadgeMedal badge={b} earned size={72} />
                    <div className="mt-1 text-xs font-semibold text-white">{b.name}</div>
                    <div className="text-[10px] text-slate-400">{b.desc}</div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {children}

      <div className="flex flex-col gap-2 sm:flex-row">
        <button onClick={onRetry} className="btn-ghost flex-1">
          <RotateCcw size={16} /> {retryLabel ?? "Try again"}
        </button>
        {secondary && (
          <button onClick={secondary.onClick} className="btn-ghost flex-1">
            {secondary.label}
          </button>
        )}
        {next ? (
          <Link href={next.href} className="btn-primary flex-1">
            {next.label}
          </Link>
        ) : (
          <Link href={backHref} className="btn-primary flex-1">
            Back to world
          </Link>
        )}
      </div>
    </motion.div>
  );
}

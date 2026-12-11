"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Award, ChevronRight, Lock, Play, Target, Trophy, Zap } from "lucide-react";
import { useGame, subjectCompletion } from "@/lib/store";
import { SUBJECTS, GROUP_LABEL } from "@/lib/data/subjects";
import { REWARDS, levelFromXp, rankFor } from "@/lib/game";
import { continueTarget, playHref } from "@/lib/progress";
import { NODE_META, type Group } from "@/lib/types";
import { weeklyLeaderboard } from "@/lib/leaderboard";
import { shopItem } from "@/lib/shop";
import { Icon } from "@/components/Icon";
import { Avatar, ProgressBar, ProgressRing, SectionTitle } from "@/components/ui";
import { ALL_BADGES } from "@/lib/badges";

export default function Dashboard() {
  const s = useGame();
  const { level } = levelFromXp(s.xp);
  const target = continueTarget(s.progress, s.last);
  const totals = Object.values(s.stats).reduce((a, b) => ({ att: a.att + b.attempted, cor: a.cor + b.correct }), { att: 0, cor: 0 });
  const accuracy = totals.att ? Math.round((totals.cor / totals.att) * 100) : null;
  const daily = s.daily.xp;
  const board = weeklyLeaderboard({ name: s.profile.name, xp: s.weekly.xp, avatar: shopItem(s.profile.avatar).icon, color: shopItem(s.profile.avatar).accent });
  const myRank = board.findIndex((r) => r.isYou) + 1;

  return (
    <div className="space-y-8">
      {/* Greeting + daily goal */}
      <section className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm text-slate-400">Welcome back,</p>
          <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {s.profile.name} <span className="brand-text">· {rankFor(level)}</span>
          </h1>
          <p className="mt-1 text-sm text-slate-400">ICSE Class 10 · Board exams are a boss battle. Train daily.</p>
        </div>
        <div className="glass flex items-center gap-4 p-3 pr-5">
          <ProgressRing value={daily / REWARDS.dailyGoal} color="#22D3EE" size={58}>
            <Target size={18} className="text-cyan-300" />
          </ProgressRing>
          <div>
            <div className="text-xs uppercase tracking-wider text-slate-400">Daily goal</div>
            <div className="font-display text-xl font-semibold tabular-nums">
              {Math.min(daily, REWARDS.dailyGoal)}
              <span className="text-sm text-slate-500"> / {REWARDS.dailyGoal} XP</span>
            </div>
            {daily >= REWARDS.dailyGoal && <div className="text-xs font-medium text-emerald-300">Goal crushed! 🔥</div>}
          </div>
        </div>
      </section>

      {/* Continue banner */}
      {target ? (
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative overflow-hidden rounded-3xl border border-white/10 p-5 sm:p-7"
          style={{ background: `linear-gradient(120deg, ${target.subject.color}33, #0f172a 60%)` }}
        >
          <div className="absolute -right-10 -top-10 opacity-10">
            <Icon name={target.subject.icon} size={220} color={target.subject.color} />
          </div>
          <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="chip mb-2" style={{ color: target.subject.color, borderColor: `${target.subject.color}55` }}>
                <Play size={11} /> Continue learning
              </div>
              <h2 className="font-display text-2xl font-bold text-white">{target.chapter.title}</h2>
              <p className="text-sm text-slate-300">
                {target.subject.name} · Next up: <span className="font-semibold text-white">{NODE_META[target.node].label}</span>
              </p>
            </div>
            <Link href={playHref(target.subject.id, target.chapter.id, target.node)} className="btn-primary self-start px-6 py-3 text-base sm:self-auto">
              {target.node === "boss" ? "Enter Boss Arena" : "Resume"} <ArrowRight size={18} />
            </Link>
          </div>
        </motion.section>
      ) : (
        <section className="glass p-6 text-center">
          <Trophy className="mx-auto text-yellow-300" />
          <p className="mt-2 font-semibold">Every available chapter conquered! New worlds are on the way.</p>
        </section>
      )}

      {/* Stats */}
      <section className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { label: "Total XP", value: s.xp.toLocaleString("en-IN"), icon: Zap, color: "#22D3EE" },
          { label: "Level", value: level, icon: Trophy, color: "#A78BFA" },
          { label: "Badges", value: `${Object.keys(s.badges).length}/${ALL_BADGES.filter((b) => !b.comingSoon).length}`, icon: Award, color: "#F472B6" },
          { label: "Accuracy", value: accuracy == null ? "—" : `${accuracy}%`, icon: Target, color: "#34D399" },
        ].map(({ label, value, icon: I, color }) => (
          <div key={label} className="glass flex items-center gap-3 p-4">
            <div className="grid h-10 w-10 place-items-center rounded-xl" style={{ background: `${color}22` }}>
              <I size={20} color={color} />
            </div>
            <div>
              <div className="text-xs text-slate-400">{label}</div>
              <div className="font-display text-xl font-semibold tabular-nums text-white">{value}</div>
            </div>
          </div>
        ))}
      </section>

      <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
        {/* Worlds */}
        <div className="space-y-8">
          {(["I", "II", "III"] as Group[]).map((g) => (
            <section key={g}>
              <SectionTitle>{GROUP_LABEL[g]}</SectionTitle>
              <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                {SUBJECTS.filter((sub) => sub.group === g).map((sub, i) => {
                  const pct = subjectCompletion(s.progress, sub.id);
                  const playable = sub.chapters.length > 0;
                  const xp = s.stats[sub.id]?.xp ?? 0;
                  return (
                    <motion.div key={sub.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }} whileHover={{ y: -3 }}>
                      <Link
                        href={`/subject/${sub.id}`}
                        className="glass group flex items-center gap-4 p-4 transition hover:border-white/25"
                        style={{ boxShadow: playable ? `inset 0 1px 0 ${sub.color}22` : undefined }}
                      >
                        <ProgressRing value={pct} color={sub.color} size={60}>
                          <Icon name={sub.icon} size={22} color={playable ? sub.color : "#64748B"} />
                        </ProgressRing>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2">
                            <h3 className={`truncate font-semibold ${playable ? "text-white" : "text-slate-400"}`}>{sub.name}</h3>
                            {!playable && (
                              <span className="chip shrink-0">
                                <Lock size={10} /> Soon
                              </span>
                            )}
                          </div>
                          <p className="truncate text-xs text-slate-400">{sub.tagline}</p>
                          <div className="mt-1.5 flex flex-wrap gap-x-3 whitespace-nowrap text-[11px] text-slate-500">
                            {playable ? (
                              <>
                                <span style={{ color: sub.color }}>{Math.round(pct * 100)}% complete</span>
                                <span>{xp} XP</span>
                                <span>{sub.chapters.length} live chapters</span>
                              </>
                            ) : (
                              <span>{sub.upcoming.length} chapters mapped</span>
                            )}
                          </div>
                        </div>
                        <ChevronRight size={18} className="text-slate-500 transition group-hover:translate-x-0.5 group-hover:text-white" />
                      </Link>
                    </motion.div>
                  );
                })}
              </div>
            </section>
          ))}
        </div>

        {/* Side rail */}
        <aside className="space-y-6">
          <section className="glass p-4">
            <SectionTitle action={<Link href="/profile?tab=leaderboard" className="text-xs text-slate-400 hover:text-white">View all</Link>}>
              Weekly league
            </SectionTitle>
            <ol className="space-y-1.5">
              {board.slice(0, 5).map((r, i) => (
                <li key={r.name} className={`flex items-center gap-3 rounded-xl px-2 py-1.5 ${r.isYou ? "bg-white/10" : ""}`}>
                  <span className={`w-5 text-center text-sm font-bold ${i < 3 ? "text-yellow-300" : "text-slate-500"}`}>{i + 1}</span>
                  <div className="grid h-7 w-7 place-items-center rounded-full" style={{ background: `${r.color}22` }}>
                    <Icon name={r.avatar} size={14} color={r.color} />
                  </div>
                  <span className="flex-1 truncate text-sm">{r.isYou ? `${r.name} (you)` : r.name}</span>
                  <span className="text-xs tabular-nums text-slate-400">{r.xp} XP</span>
                </li>
              ))}
            </ol>
            {myRank > 5 && (
              <div className="mt-2 flex items-center gap-3 rounded-xl bg-white/10 px-2 py-1.5">
                <span className="w-5 text-center text-sm font-bold text-slate-300">{myRank}</span>
                <Avatar id={s.profile.avatar} size={28} />
                <span className="flex-1 truncate text-sm">{s.profile.name} (you)</span>
                <span className="text-xs tabular-nums text-slate-400">{s.weekly.xp} XP</span>
              </div>
            )}
          </section>

          <section className="glass p-4">
            <SectionTitle>Recent activity</SectionTitle>
            {s.log.length === 0 ? (
              <p className="text-sm text-slate-400">No activity yet — start a Concept Byte to earn your first XP.</p>
            ) : (
              <ul className="space-y-2">
                {s.log.slice(0, 6).map((l) => (
                  <li key={l.ts} className="flex items-center gap-2 text-sm">
                    <span className="h-2 w-2 shrink-0 rounded-full" style={{ background: l.color }} />
                    <span className="flex-1 truncate text-slate-300">{l.label}</span>
                    <span className="text-xs tabular-nums text-cyan-300">+{l.xp}</span>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section className="glass p-4">
            <div className="mb-2 flex items-center justify-between text-xs text-slate-400">
              <span>Weekly XP</span>
              <span className="tabular-nums">{s.weekly.xp} XP</span>
            </div>
            <ProgressBar value={s.weekly.xp / 700} />
            <p className="mt-2 text-xs text-slate-500">Hit 700 XP this week to stay in the top tier.</p>
          </section>
        </aside>
      </div>
    </div>
  );
}

"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft, BookOpen, Check, Dices, Layers, ListChecks, Lock, Skull, Star } from "lucide-react";
import { getSubject, chapterKey } from "@/lib/data/subjects";
import { useGame, chapterUnlocked, nodeUnlocked, chapterCompletion, subjectCompletion } from "@/lib/store";
import { NODE_META, NODE_ORDER, type NodeKey } from "@/lib/types";
import { playHref } from "@/lib/progress";
import { BOSS_PASS } from "@/lib/game";
import { badgeById } from "@/lib/badges";
import { Icon } from "@/components/Icon";
import { BadgeMedal, ProgressBar, ProgressRing } from "@/components/ui";

const NODE_ICON: Record<NodeKey, typeof BookOpen> = { concept: BookOpen, flashcards: Layers, quiz: ListChecks, boss: Skull };
const OFFSETS = [0, 52, 0, -52];

export default function SubjectPage() {
  const { id } = useParams<{ id: string }>();
  const subject = getSubject(id);
  const progress = useGame((s) => s.progress);
  const stats = useGame((s) => s.stats[id]);
  const badges = useGame((s) => s.badges);

  if (!subject) {
    return (
      <div className="glass p-8 text-center">
        <p>World not found.</p>
        <Link href="/" className="btn-ghost mt-4">Back to worlds</Link>
      </div>
    );
  }
  const pct = subjectCompletion(progress, subject.id);
  const acc = stats?.attempted ? Math.round((stats.correct / stats.attempted) * 100) : null;
  const c = subject.color;

  return (
    <div className="space-y-6">
      <Link href="/" className="inline-flex items-center gap-1 text-sm text-slate-400 hover:text-white">
        <ArrowLeft size={16} /> All worlds
      </Link>

      <header className="relative overflow-hidden rounded-3xl border border-white/10 p-6" style={{ background: `linear-gradient(135deg, ${c}30, #0f172a 65%)` }}>
        <div className="absolute -right-6 -top-6 opacity-10">
          <Icon name={subject.icon} size={200} color={c} />
        </div>
        <div className="relative flex flex-wrap items-center gap-5">
          <ProgressRing value={pct} color={c} size={84} stroke={7}>
            <span className="font-display text-lg font-bold">{Math.round(pct * 100)}%</span>
          </ProgressRing>
          <div className="min-w-0 flex-1">
            <div className="chip mb-1">Group {subject.group}</div>
            <h1 className="font-display text-3xl font-bold text-white">{subject.name}</h1>
            <p className="text-sm text-slate-300">{subject.tagline}</p>
          </div>
          {subject.chapters.length > 0 && (
            <div className="flex gap-6 text-sm">
              <div>
                <div className="text-xs text-slate-400">XP earned</div>
                <div className="font-display text-xl font-semibold">{stats?.xp ?? 0}</div>
              </div>
              <div>
                <div className="text-xs text-slate-400">Accuracy</div>
                <div className="font-display text-xl font-semibold">{acc == null ? "—" : `${acc}%`}</div>
              </div>
            </div>
          )}
        </div>
      </header>

      <Link
        href={`/practice/${subject.id}`}
        className="glass group flex items-center gap-4 p-4 transition hover:border-white/25"
        style={{ boxShadow: `inset 0 1px 0 ${c}33` }}
      >
        <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl" style={{ background: `${c}22` }}>
          <Dices color={c} />
        </div>
        <div className="min-w-0 flex-1">
          <div className="font-semibold text-white">Practice Arena</div>
          <div className="text-xs text-slate-400">
            {subject.chapters.reduce((n, ch) => n + ch.quiz.length + ch.boss.length, 0)} questions across {subject.chapters.length} chapters · unlimited rounds · never locked
          </div>
        </div>
        <span className="btn-primary px-4 py-2 text-xs">Practise</span>
      </Link>

      {subject.chapters.length === 0 && (
        <div className="glass p-5">
          <div className="flex items-center gap-2 text-sm text-slate-300">
            <Lock size={16} /> This world is under construction. Here&apos;s the ICSE syllabus map we&apos;re building:
          </div>
        </div>
      )}

      {/* Skill tree */}
      <div className="space-y-5">
        {subject.chapters.map((ch, idx) => {
          const unlocked = chapterUnlocked(progress, subject.id, idx);
          const p = progress[chapterKey(subject.id, ch.id)];
          const done = chapterCompletion(p);
          const badge = badgeById(ch.badge.id)!;
          return (
            <motion.section
              key={ch.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.06 }}
              className={`glass relative grid gap-6 p-5 md:grid-cols-[1fr_300px] ${unlocked ? "" : "opacity-60"}`}
            >
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider" style={{ color: c }}>
                  Chapter {idx + 1}
                </div>
                <h2 className="font-display text-xl font-semibold text-white">{ch.title}</h2>
                <p className="mt-1 text-sm text-slate-400">{ch.summary}</p>
                <div className="mt-4 flex items-center gap-3">
                  <ProgressBar value={done} color={c} className="max-w-[220px]" />
                  <span className="text-xs tabular-nums text-slate-400">{Math.round(done * 100)}%</span>
                </div>
                <div className="mt-4 flex items-center gap-3 rounded-xl border border-white/5 bg-white/[0.03] p-3">
                  <BadgeMedal badge={badge} earned={!!badges[badge.id]} size={52} />
                  <div className="text-sm">
                    <div className="font-semibold text-white">{badge.name}</div>
                    <div className="text-xs text-slate-400">
                      {badges[badge.id] ? "Earned!" : `Rare badge · score ${BOSS_PASS}/10 in the Boss Battle`}
                    </div>
                    {p?.bestBoss != null && (
                      <div className="mt-0.5 flex items-center gap-1 text-xs text-yellow-300">
                        <Star size={12} className="fill-yellow-300" /> Best boss score {p.bestBoss}/10
                      </div>
                    )}
                  </div>
                </div>
                {!unlocked && (
                  <div className="mt-4 inline-flex items-center gap-2 rounded-lg bg-white/5 px-3 py-2 text-xs text-slate-300">
                    <Lock size={14} /> Defeat the Chapter {idx} boss to unlock
                  </div>
                )}
              </div>

              {/* zig-zag node path */}
              <div className="relative mx-auto flex w-full max-w-[300px] flex-col items-center gap-5 py-2">
                {NODE_ORDER.map((node, ni) => {
                  const N = NODE_ICON[node];
                  const isDone = !!p?.[node];
                  const open = unlocked && nodeUnlocked(p, node);
                  const isNext = open && !isDone;
                  const inner = (
                    <motion.div
                      whileHover={open ? { scale: 1.06 } : {}}
                      whileTap={open ? { scale: 0.95 } : {}}
                      className="relative flex flex-col items-center"
                      style={{ x: OFFSETS[ni] }}
                    >
                      {isNext && (
                        <motion.span
                          className="absolute top-0 h-[72px] w-[72px] rounded-full"
                          style={{ border: `3px solid ${c}` }}
                          animate={{ scale: [1, 1.25], opacity: [0.8, 0] }}
                          transition={{ repeat: Infinity, duration: 1.4 }}
                        />
                      )}
                      <div
                        className={`relative grid h-[72px] w-[72px] place-items-center rounded-full border-b-4 ${node === "boss" ? "h-[80px] w-[80px]" : ""}`}
                        style={{
                          background: isDone ? c : open ? `${c}33` : "#1e293b",
                          borderColor: isDone ? `${c}99` : open ? c : "#0f172a",
                          boxShadow: open ? `0 0 28px -6px ${c}` : undefined,
                        }}
                      >
                        {isDone ? (
                          <Check size={30} strokeWidth={3} className="text-slate-950" />
                        ) : open ? (
                          <N size={28} color={c} />
                        ) : (
                          <Lock size={22} className="text-slate-500" />
                        )}
                      </div>
                      <div className="mt-1.5 text-center">
                        <div className={`text-xs font-semibold ${open ? "text-white" : "text-slate-500"}`}>{NODE_META[node].label}</div>
                        {isNext && <div className="text-[10px]" style={{ color: c }}>START</div>}
                      </div>
                    </motion.div>
                  );
                  return open ? (
                    <Link key={node} href={playHref(subject.id, ch.id, node)} aria-label={`${NODE_META[node].label} — ${ch.title}`} className="relative z-10 rounded-full">
                      {inner}
                    </Link>
                  ) : (
                    <div key={node} className="relative z-10 cursor-not-allowed" aria-disabled title="Complete the previous node to unlock">
                      {inner}
                    </div>
                  );
                })}
              </div>
            </motion.section>
          );
        })}

        {subject.upcoming.length > 0 && (
          <section className="glass p-5">
            <h3 className="mb-3 text-sm font-semibold text-slate-300">{subject.chapters.length ? "More chapters coming soon" : "Syllabus map"}</h3>
            <ul className="grid gap-2 sm:grid-cols-2">
              {subject.upcoming.map((t) => (
                <li key={t} className="flex items-center gap-2 rounded-lg bg-white/[0.03] px-3 py-2 text-sm text-slate-400">
                  <Lock size={13} className="shrink-0 text-slate-600" /> {t}
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </div>
  );
}

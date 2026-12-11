"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import { Dices, Infinity as InfinityIcon, Play, X } from "lucide-react";
import { getSubject, subjectQuestionBank } from "@/lib/data/subjects";
import { QUIZ_SECONDS_PER_Q, REWARDS } from "@/lib/game";
import type { Difficulty } from "@/lib/types";
import { QuizArena } from "@/components/play/QuizArena";
import { Icon } from "@/components/Icon";

const COUNTS = [10, 20, 30] as const;
const DIFFS: { id: Difficulty | "all"; label: string }[] = [
  { id: "all", label: "Mixed" },
  { id: "easy", label: "Easy" },
  { id: "medium", label: "Medium" },
  { id: "hard", label: "Hard" },
];

export default function PracticePage() {
  const { subject: subjectId } = useParams<{ subject: string }>();
  const subject = getSubject(subjectId);
  const bank = useMemo(() => subjectQuestionBank(subjectId), [subjectId]);
  const [chapterId, setChapterId] = useState<string>("all");
  const [diff, setDiff] = useState<Difficulty | "all">("all");
  const [count, setCount] = useState<number>(10);
  const [session, setSession] = useState(0); // >0 while playing

  const pool = useMemo(
    () => bank.filter((qn) => (chapterId === "all" || qn.chapterId === chapterId) && (diff === "all" || qn.d === diff)),
    [bank, chapterId, diff],
  );

  if (!subject) {
    return (
      <div className="glass mx-auto max-w-md p-8 text-center">
        <p>Subject not found.</p>
        <Link href="/" className="btn-ghost mt-4">Back to worlds</Link>
      </div>
    );
  }
  const c = subject.color;

  return (
    <div>
      <div className="mb-5 flex items-center gap-3">
        <Link href={`/subject/${subject.id}`} aria-label="Exit to world map" className="grid h-9 w-9 place-items-center rounded-full bg-white/5 text-slate-400 hover:bg-white/10 hover:text-white">
          <X size={18} />
        </Link>
        <div className="min-w-0">
          <div className="text-xs font-semibold uppercase tracking-wider" style={{ color: c }}>
            {subject.name} · Practice Arena
          </div>
          <div className="truncate font-display text-lg font-semibold text-white">Unlimited mixed practice</div>
        </div>
      </div>

      {session > 0 ? (
        <QuizArena
          key={session}
          subject={subject}
          chapter={subject.chapters[0]}
          mode="practice"
          pool={pool}
          count={Math.min(count, pool.length)}
          onExit={() => setSession(0)}
        />
      ) : (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mx-auto max-w-2xl space-y-5">
          <div className="glass relative overflow-hidden p-6">
            <div className="absolute -right-8 -top-8 opacity-10">
              <Icon name={subject.icon} size={180} color={c} />
            </div>
            <div className="relative flex items-center gap-3">
              <div className="grid h-12 w-12 place-items-center rounded-2xl" style={{ background: `${c}22` }}>
                <Dices color={c} />
              </div>
              <div>
                <h1 className="font-display text-2xl font-bold text-white">Practice Arena</h1>
                <p className="text-sm text-slate-400">
                  {bank.length} questions from {subject.chapters.length} chapters · never locked · options shuffled every round
                </p>
              </div>
            </div>
            <ul className="relative mt-4 grid gap-1.5 text-sm text-slate-300 sm:grid-cols-2">
              <li className="flex items-center gap-2"><InfinityIcon size={14} color={c} /> Play as many rounds as you like</li>
              <li className="flex items-center gap-2"><Play size={14} color={c} /> {QUIZ_SECONDS_PER_Q}s per question, combos count</li>
              <li className="flex items-center gap-2"><Dices size={14} color={c} /> +{REWARDS.practiceCorrect} XP & +{REWARDS.practiceCoinsPerCorrect} coin per correct answer</li>
              <li className="flex items-center gap-2"><Icon name="Target" size={14} color={c} /> Counts towards subject accuracy</li>
            </ul>
          </div>

          <div className="glass space-y-5 p-5">
            <label className="block">
              <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-400">Chapter</span>
              <select
                value={chapterId}
                onChange={(e) => setChapterId(e.target.value)}
                className="w-full rounded-xl border border-white/15 bg-slate-900 px-3 py-2.5 text-sm text-white outline-none focus:border-white/40"
              >
                <option value="all">All chapters (mixed revision)</option>
                {subject.chapters.map((ch, i) => (
                  <option key={ch.id} value={ch.id}>
                    {i + 1}. {ch.title}
                  </option>
                ))}
              </select>
            </label>

            <div>
              <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-400">Difficulty</span>
              <div className="grid grid-cols-4 gap-2">
                {DIFFS.map((d) => (
                  <button
                    key={d.id}
                    onClick={() => setDiff(d.id)}
                    className={`rounded-xl border px-2 py-2 text-sm transition ${diff === d.id ? "text-slate-950" : "border-white/10 bg-white/5 text-slate-300 hover:bg-white/10"}`}
                    style={diff === d.id ? { background: c, borderColor: c } : undefined}
                  >
                    {d.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-400">Questions per round</span>
              <div className="grid grid-cols-3 gap-2">
                {COUNTS.map((n) => (
                  <button
                    key={n}
                    onClick={() => setCount(n)}
                    className={`rounded-xl border px-2 py-2 text-sm transition ${count === n ? "text-slate-950" : "border-white/10 bg-white/5 text-slate-300 hover:bg-white/10"}`}
                    style={count === n ? { background: c, borderColor: c } : undefined}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 border-t border-white/10 pt-4">
              <span className="text-sm text-slate-400">
                {pool.length} matching question{pool.length === 1 ? "" : "s"}
                {pool.length < count && pool.length > 0 && ` · round will use all ${pool.length}`}
              </span>
              <button className="btn-primary px-6" disabled={pool.length === 0} onClick={() => setSession((s) => s + 1)}>
                <Play size={16} /> Start round
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}

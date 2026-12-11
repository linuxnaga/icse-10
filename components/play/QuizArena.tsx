"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronRight, Flame, Heart, Skull, Split, Swords, Timer, X } from "lucide-react";
import type { Chapter, Question, Subject } from "@/lib/types";
import { useGame, type ActivityResult } from "@/lib/store";
import {
  BOSS_HEARTS, BOSS_PASS, BOSS_QUESTIONS, BOSS_SECONDS, QUIZ_SECONDS_PER_Q, REWARDS, comboMultiplier, shuffle,
} from "@/lib/game";
import { ResultScreen } from "./ResultScreen";
import { playHref } from "@/lib/progress";

type Mode = "quiz" | "boss" | "practice";
export type PoolQuestion = Question & { chapterTitle?: string };

/** Shuffle answer options so the correct letter is random. Assertion–Reason keeps its standard order. */
function shuffleOptions(q: PoolQuestion): PoolQuestion {
  if (q.type === "Assertion-Reason") return q;
  const perm = shuffle([0, 1, 2, 3]);
  return { ...q, o: perm.map((i) => q.o[i]) as Question["o"], a: perm.indexOf(q.a) as Question["a"] };
}
interface Answer {
  q: PoolQuestion;
  picked: number | null; // null = timed out
  correct: boolean;
  xp: number;
}

const DIFF_COLOR = { easy: "#34D399", medium: "#FBBF24", hard: "#F87171" } as const;

export function QuizArena({
  subject,
  chapter,
  mode,
  pool,
  count = 10,
  onExit,
}: {
  subject: Subject;
  chapter: Chapter;
  mode: Mode;
  /** practice mode: question pool to draw from */
  pool?: PoolQuestion[];
  count?: number;
  /** practice mode: return to the setup screen */
  onExit?: () => void;
}) {
  const [round, setRound] = useState(0);
  const [intro, setIntro] = useState(mode === "boss");
  const questions = useMemo<PoolQuestion[]>(() => {
    if (mode === "practice") return shuffle(pool ?? []).slice(0, count).map(shuffleOptions);
    if (mode === "quiz") return shuffle(chapter.quiz).map(shuffleOptions);
    // boss: mixed difficulty — 10 drawn from quiz + boss pools, ordered easy → hard for a rising fight
    const bossPool = shuffle([...chapter.quiz, ...chapter.boss]).slice(0, BOSS_QUESTIONS);
    const rank = { easy: 0, medium: 1, hard: 2 };
    return bossPool.sort((a, b) => rank[a.d] - rank[b.d]).map(shuffleOptions);
  }, [chapter, mode, round, pool, count]); // eslint-disable-line react-hooks/exhaustive-deps

  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [combo, setCombo] = useState(0);
  const [maxCombo, setMaxCombo] = useState(0);
  const [hidden, setHidden] = useState<number[]>([]);
  const [hearts, setHearts] = useState(BOSS_HEARTS);
  const [time, setTime] = useState(mode === "boss" ? BOSS_SECONDS : QUIZ_SECONDS_PER_Q);
  const [result, setResult] = useState<ActivityResult | null>(null);
  const [ended, setEnded] = useState<null | "complete" | "timeout" | "hearts">(null);
  const [shake, setShake] = useState(0);
  const fifty = useGame((s) => s.inventory["fifty-fifty"] ?? 0);
  const consumeFifty = useGame((s) => s.consumeFiftyFifty);
  const complete = useGame((s) => s.completeActivity);
  const completePractice = useGame((s) => s.completePractice);
  const startTs = useRef(Date.now());
  const deadline = useRef(Date.now() + QUIZ_SECONDS_PER_Q * 1000);
  const armClock = (seconds: number) => {
    deadline.current = Date.now() + seconds * 1000;
    setTime(seconds);
  };
  const c = subject.color;
  const q = questions[idx];
  const isBoss = mode === "boss";
  const isPractice = mode === "practice";

  const reset = () => {
    setRound((r) => r + 1);
    setIdx(0);
    setPicked(null);
    setRevealed(false);
    setAnswers([]);
    setCombo(0);
    setMaxCombo(0);
    setHidden([]);
    setHearts(BOSS_HEARTS);
    armClock(isBoss ? BOSS_SECONDS : QUIZ_SECONDS_PER_Q);
    setResult(null);
    setEnded(null);
    setIntro(isBoss);
    startTs.current = Date.now();
  };

  const finish = useCallback(
    (all: Answer[], why: "complete" | "timeout" | "hearts", timeLeft: number, mc: number) => {
      setEnded(why);
      const correct = all.filter((a) => a.correct).length;
      const answerXp = all.reduce((s, a) => s + a.xp, 0);
      const total = isBoss ? BOSS_QUESTIONS : questions.length;
      if (isPractice) {
        setResult(completePractice({ subjectId: subject.id, correct, total, xp: answerXp, coins: correct * REWARDS.practiceCoinsPerCorrect, maxCombo: mc }));
        return;
      }
      let xp = answerXp;
      let coins = correct * REWARDS.quizCoinsPerCorrect;
      const passed = isBoss ? correct >= BOSS_PASS && why !== "hearts" : correct * 2 >= total;
      if (isBoss && passed) {
        xp += REWARDS.bossWin.xp + Math.floor(timeLeft / 10);
        coins += REWARDS.bossWin.coins;
      }
      setResult(
        complete({
          subjectId: subject.id,
          chapterId: chapter.id,
          node: mode,
          label: `${chapter.title} · ${isBoss ? "Boss Battle" : "Board Quiz"}`,
          xp,
          coins,
          correct,
          total,
          maxCombo: mc,
          passed,
        }),
      );
    },
    [isBoss, isPractice, questions.length, complete, completePractice, subject.id, chapter.id, chapter.title, mode],
  );

  const reveal = useCallback(
    (choice: number | null) => {
      if (revealed || !q) return;
      const ok = choice === q.a;
      const newCombo = ok ? combo + 1 : 0;
      const mult = comboMultiplier(newCombo);
      const base = isBoss ? REWARDS.bossCorrect : isPractice ? REWARDS.practiceCorrect : REWARDS.quizCorrect;
      const xp = ok ? Math.round(base * mult) : 0;
      setPicked(choice);
      setRevealed(true);
      setCombo(newCombo);
      setMaxCombo((m) => Math.max(m, newCombo));
      if (!ok) {
        setShake((s) => s + 1);
        if (isBoss) setHearts((h) => h - 1);
      }
      setAnswers((a) => [...a, { q, picked: choice, correct: ok, xp }]);
    },
    [revealed, q, combo, isBoss],
  );

  const next = useCallback(() => {
    if (!revealed) return;
    const lastQ = idx >= questions.length - 1;
    // hearts: BOSS_HEARTS lives → the (BOSS_HEARTS+1)-th wrong answer ends the fight
    const outOfHearts = isBoss && hearts < 0;
    if (lastQ || outOfHearts) {
      finish(answers, outOfHearts ? "hearts" : "complete", time, maxCombo);
      return;
    }
    setIdx((i) => i + 1);
    setPicked(null);
    setRevealed(false);
    setHidden([]);
    if (!isBoss) armClock(QUIZ_SECONDS_PER_Q);
  }, [revealed, idx, questions.length, isBoss, hearts, finish, answers, time, maxCombo]);

  // timer: deadline-based so answering quickly never resets the clock.
  // Per-question in quiz mode (paused while the explanation shows); one battle clock in boss mode.
  useEffect(() => {
    if (intro || result || ended) return;
    if (!isBoss && revealed) return;
    const id = setInterval(() => {
      setTime(Math.max(0, Math.ceil((deadline.current - Date.now()) / 1000)));
    }, 250);
    return () => clearInterval(id);
  }, [intro, result, ended, isBoss, revealed, idx]);

  useEffect(() => {
    if (time > 0 || intro || result || ended) return;
    if (isBoss) finish(answers, "timeout", 0, maxCombo); // unanswered questions count as not correct
    else if (!revealed) reveal(null);
  }, [time, intro, result, ended, isBoss, revealed, reveal, finish, answers, maxCombo]);

  // keyboard: 1-4 / A-D pick, Enter next
  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if (intro || result) return;
      const k = e.key.toLowerCase();
      const map: Record<string, number> = { "1": 0, "2": 1, "3": 2, "4": 3, a: 0, b: 1, c: 2, d: 3 };
      if (!revealed && k in map && !hidden.includes(map[k])) reveal(map[k]);
      if (revealed && (e.key === "Enter" || e.key === " ")) {
        e.preventDefault();
        next();
      }
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [intro, result, revealed, hidden, reveal, next]);

  const applyFifty = () => {
    if (revealed || hidden.length || !q) return;
    if (!consumeFifty()) return;
    const wrong = shuffle([0, 1, 2, 3].filter((i) => i !== q.a)).slice(0, 2);
    setHidden(wrong);
  };

  /* ───────── intro ───────── */
  if (intro) {
    return (
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="mx-auto max-w-md text-center">
        <div className="glass relative overflow-hidden p-8">
          <div className="absolute inset-0 opacity-30" style={{ background: `radial-gradient(circle at 50% 0%, ${c}, transparent 70%)` }} />
          <motion.div animate={{ y: [0, -8, 0] }} transition={{ repeat: Infinity, duration: 2 }} className="relative mx-auto grid h-24 w-24 place-items-center rounded-3xl border-2 bg-slate-950" style={{ borderColor: c }}>
            <Skull size={48} color={c} />
          </motion.div>
          <h1 className="relative mt-5 font-display text-3xl font-bold text-white">Boss Battle</h1>
          <p className="relative text-sm text-slate-300">{chapter.title}</p>
          <ul className="relative mt-6 space-y-2 text-left text-sm text-slate-300">
            <li className="flex gap-2"><Swords size={16} color={c} /> {BOSS_QUESTIONS} mixed-difficulty questions, easy → hard</li>
            <li className="flex gap-2"><Timer size={16} color={c} /> {BOSS_SECONDS / 60} minutes on the battle clock</li>
            <li className="flex gap-2"><Heart size={16} color={c} /> {BOSS_HEARTS} hearts — a 4th wrong answer means defeat</li>
            <li className="flex gap-2"><Check size={16} color={c} /> Score {BOSS_PASS}+ to win the rare badge & unlock the next chapter</li>
            <li className="flex gap-2"><Flame size={16} color={c} /> Combos multiply XP up to 3×</li>
          </ul>
          <button className="btn-primary relative mt-7 w-full py-3 text-base" onClick={() => { setIntro(false); startTs.current = Date.now(); armClock(BOSS_SECONDS); }}>
            <Swords size={18} /> Fight!
          </button>
        </div>
      </motion.div>
    );
  }

  /* ───────── result ───────── */
  if (result) {
    const correct = answers.filter((a) => a.correct).length;
    const total = isBoss ? BOSS_QUESTIONS : questions.length;
    const won = isBoss ? correct >= BOSS_PASS && ended !== "hearts" : correct * 2 >= total;
    const answerXp = answers.reduce((s, a) => s + a.xp, 0);
    const perQ = isBoss ? REWARDS.bossCorrect : isPractice ? REWARDS.practiceCorrect : REWARDS.quizCorrect;
    const baseXp = correct * perQ;
    const idxInSubject = subject.chapters.findIndex((x) => x.id === chapter.id);
    const nextChapter = subject.chapters[idxInSubject + 1];
    const elapsed = Math.round((Date.now() - startTs.current) / 1000);
    const nextLink = isPractice
      ? undefined
      : isBoss
      ? won
        ? nextChapter
          ? { href: playHref(subject.id, nextChapter.id, "concept"), label: `Next: ${nextChapter.title} →` }
          : { href: `/subject/${subject.id}`, label: "World complete! Back to map →" }
        : undefined
      : won
        ? { href: playHref(subject.id, chapter.id, "boss"), label: "Enter the Boss Arena →" }
        : undefined;

    return (
      <ResultScreen
        title={isPractice ? (won ? "Round complete!" : "Keep practising") : isBoss ? (won ? "VICTORY!" : ended === "timeout" ? "Time's up!" : "Defeated") : won ? "Quiz cleared!" : "Keep practising"}
        subtitle={
          isPractice
            ? `${correct}/${total} correct across ${new Set(answers.map((a) => a.q.chapterTitle)).size} chapter(s). Practice never locks — go again!`
            : isBoss
            ? won
              ? `You crushed the ${chapter.title} boss with ${correct}/10.`
              : `You scored ${correct}/10 — need ${BOSS_PASS} to win. Review the explanations and strike back!`
            : won
              ? `${correct}/${total} correct — the Boss Battle is unlocked.`
              : `${correct}/${total} correct. Score at least ${Math.ceil(total / 2)} to unlock the Boss Battle.`
        }
        success={won}
        accent={c}
        stats={[
          { label: "Score", value: `${correct}/${total}` },
          { label: "Accuracy", value: `${Math.round((correct / Math.max(1, answers.length)) * 100)}%` },
          { label: "Best combo", value: `×${maxCombo}` },
          { label: "Time", value: `${Math.floor(elapsed / 60)}:${String(elapsed % 60).padStart(2, "0")}` },
        ]}
        breakdown={[
          { label: `${correct} correct × ${perQ} XP`, xp: baseXp },
          { label: "Combo multiplier bonus", xp: answerXp - baseXp },
          { label: "Boss defeated", xp: isBoss && won ? REWARDS.bossWin.xp : 0 },
          { label: "Time bonus", xp: isBoss && won ? Math.floor(time / 10) : 0 },
        ]}
        result={result}
        next={nextLink}
        backHref={`/subject/${subject.id}`}
        onRetry={reset}
        retryLabel={isPractice ? "New round" : undefined}
        secondary={isPractice && onExit ? { label: "Change settings", onClick: onExit } : undefined}
      >
        <Review answers={answers} />
      </ResultScreen>
    );
  }

  if (!q) return null;
  const mult = comboMultiplier(combo);
  const correctSoFar = answers.filter((a) => a.correct).length;
  const bossHp = Math.max(0, 100 - correctSoFar * 10);

  /* ───────── arena ───────── */
  return (
    <div className="mx-auto max-w-2xl">
      {/* status row */}
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <span className="chip">
          Q {idx + 1}/{questions.length}
        </span>
        <span className={`chip tabular-nums ${time <= (isBoss ? 30 : 10) ? "border-red-400/50 text-red-300" : ""}`}>
          <Timer size={12} /> {isBoss ? `${Math.floor(time / 60)}:${String(time % 60).padStart(2, "0")}` : `${time}s`}
        </span>
        <AnimatePresence>
          {combo >= 2 && (
            <motion.span key={combo} initial={{ scale: 1.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="chip border-orange-400/50 text-orange-200">
              <Flame size={12} className="fill-orange-400 text-orange-400" /> Combo {combo} · {mult}×
            </motion.span>
          )}
        </AnimatePresence>
        {isBoss && (
          <span className="chip ml-auto gap-0.5">
            {Array.from({ length: BOSS_HEARTS }).map((_, i) => (
              <motion.span key={i} animate={i >= hearts ? { scale: [1, 1.4, 0.9] } : {}}>
                <Heart size={14} className={i < hearts ? "fill-rose-500 text-rose-500" : "text-slate-600"} />
              </motion.span>
            ))}
          </span>
        )}
        <button
          onClick={applyFifty}
          disabled={revealed || hidden.length > 0 || fifty <= 0}
          className={`chip transition hover:bg-white/10 disabled:opacity-40 ${isBoss ? "" : "ml-auto"}`}
          title={fifty > 0 ? "Remove two wrong options" : "Buy 50-50 hints in the Streak Shop"}
        >
          <Split size={12} className="text-yellow-300" /> 50-50 ×{fifty}
        </button>
      </div>

      {/* progress / boss HP */}
      {isBoss ? (
        <div className="mb-5">
          <div className="mb-1 flex justify-between text-[11px] text-slate-400">
            <span className="flex items-center gap-1"><Skull size={12} /> Boss HP</span>
            <span>Win at ≤ 30 HP ({BOSS_PASS} hits)</span>
          </div>
          <div className="relative h-3 overflow-hidden rounded-full bg-white/10">
            <motion.div className="h-full rounded-full bg-gradient-to-r from-rose-500 to-orange-400" animate={{ width: `${bossHp}%` }} transition={{ type: "spring", stiffness: 120 }} />
            <div className="absolute inset-y-0 left-[30%] w-0.5 bg-white/60" />
          </div>
        </div>
      ) : (
        <div className="mb-5 flex gap-1">
          {questions.map((_, i) => {
            const a = answers[i];
            return <div key={i} className="h-1.5 flex-1 rounded-full" style={{ background: a ? (a.correct ? "#34D399" : "#F87171") : i === idx ? c : "rgba(255,255,255,0.1)" }} />;
          })}
        </div>
      )}

      <AnimatePresence mode="wait">
        <motion.div key={idx + "-" + round} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.2 }}>
          <motion.div key={shake} animate={shake ? { x: [0, -10, 10, -6, 6, 0] } : {}} transition={{ duration: 0.35 }} className="glass p-5 sm:p-6">
            <div className="mb-2 flex gap-2">
              <span className="chip" style={{ color: c, borderColor: `${c}55` }}>{q.type}</span>
              <span className="chip" style={{ color: DIFF_COLOR[q.d], borderColor: `${DIFF_COLOR[q.d]}55` }}>{q.d}</span>
              {isPractice && q.chapterTitle && <span className="chip truncate">{q.chapterTitle}</span>}
            </div>
            <h2 className="whitespace-pre-line text-lg font-semibold leading-relaxed text-white">{q.q}</h2>
            {q.code && (
              <pre className="mt-3 overflow-x-auto rounded-xl border border-white/10 bg-slate-950 p-4 font-mono text-[13px] leading-relaxed text-lime-200">{q.code}</pre>
            )}

            <div className="mt-5 grid gap-2.5">
              {q.o.map((opt, i) => {
                const isHidden = hidden.includes(i);
                const isCorrect = revealed && i === q.a;
                const isWrongPick = revealed && picked === i && i !== q.a;
                return (
                  <motion.button
                    key={i}
                    disabled={revealed || isHidden}
                    onClick={() => reveal(i)}
                    whileTap={!revealed ? { scale: 0.98 } : {}}
                    animate={{ opacity: isHidden ? 0.25 : 1 }}
                    className={`flex items-center gap-3 rounded-xl border px-4 py-3 text-left text-[15px] transition ${
                      isCorrect
                        ? "border-emerald-400 bg-emerald-500/15 text-emerald-50"
                        : isWrongPick
                          ? "border-red-400 bg-red-500/15 text-red-50"
                          : "border-white/10 bg-white/[0.03] text-slate-200 hover:border-white/30 hover:bg-white/[0.07]"
                    } ${isHidden ? "line-through" : ""}`}
                  >
                    <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-lg text-xs font-bold ${isCorrect ? "bg-emerald-400 text-slate-950" : isWrongPick ? "bg-red-400 text-slate-950" : "bg-white/10 text-slate-300"}`}>
                      {isCorrect ? <Check size={14} /> : isWrongPick ? <X size={14} /> : String.fromCharCode(65 + i)}
                    </span>
                    <span className="flex-1 whitespace-pre-line">{opt}</span>
                  </motion.button>
                );
              })}
            </div>
          </motion.div>

          <AnimatePresence>
            {revealed && (
              <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mt-4 space-y-3">
                <div className={`glass border p-4 ${picked === q.a ? "border-emerald-400/40" : "border-red-400/40"}`}>
                  <div className="mb-2 flex items-center justify-between">
                    <span className={`font-semibold ${picked === q.a ? "text-emerald-300" : "text-red-300"}`}>
                      {picked === q.a ? "Correct!" : picked === null ? "Time ran out" : "Not quite"}
                    </span>
                    {picked === q.a && <span className="text-sm font-semibold text-cyan-300">+{answers[answers.length - 1]?.xp} XP</span>}
                  </div>
                  <ol className="space-y-1.5 text-sm text-slate-300">
                    {q.e.map((step, k) => (
                      <motion.li key={k} initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.08 * k }} className="flex gap-2">
                        <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-white/10 text-[10px] font-bold">{k + 1}</span>
                        <span>{step}</span>
                      </motion.li>
                    ))}
                  </ol>
                </div>
                <button className="btn-primary w-full py-3" onClick={next} autoFocus>
                  {idx >= questions.length - 1 || (isBoss && hearts < 0) ? "See results" : "Next question"} <ChevronRight size={16} />
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </AnimatePresence>
      <p className="mt-4 hidden text-center text-xs text-slate-500 sm:block">Keys: 1–4 or A–D to answer · Enter for next</p>
    </div>
  );
}

function Review({ answers }: { answers: Answer[] }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="glass p-4">
      <button className="flex w-full items-center justify-between text-sm font-semibold text-white" onClick={() => setOpen((o) => !o)}>
        Review answers ({answers.filter((a) => !a.correct).length} to revisit)
        <ChevronRight size={16} className={`transition ${open ? "rotate-90" : ""}`} />
      </button>
      {open && (
        <ul className="mt-3 space-y-3">
          {answers.map((a, i) => (
            <li key={i} className="rounded-xl bg-white/[0.03] p-3 text-sm">
              <div className="flex gap-2">
                {a.correct ? <Check size={16} className="shrink-0 text-emerald-400" /> : <X size={16} className="shrink-0 text-red-400" />}
                <span className="whitespace-pre-line text-slate-200">{a.q.q}</span>
              </div>
              {!a.correct && (
                <div className="mt-1.5 pl-6 text-xs text-slate-400">
                  Correct: <span className="text-emerald-300">{a.q.o[a.q.a]}</span> — {a.q.e[a.q.e.length - 1]}
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

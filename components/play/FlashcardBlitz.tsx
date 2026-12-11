"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useTransform } from "framer-motion";
import { Check, RotateCcw, Timer, X } from "lucide-react";
import type { Chapter, Flashcard, Subject } from "@/lib/types";
import { useGame, type ActivityResult } from "@/lib/store";
import { FLASH_SECONDS, REWARDS, shuffle } from "@/lib/game";
import { ResultScreen } from "./ResultScreen";
import { playHref } from "@/lib/progress";

type Card = Flashcard & { key: number };

export function FlashcardBlitz({ subject, chapter }: { subject: Subject; chapter: Chapter }) {
  const [round, setRound] = useState(0);
  const deck = useMemo<Card[]>(() => shuffle(chapter.flashcards.map((f, i) => ({ ...f, key: i }))), [chapter, round]); // eslint-disable-line react-hooks/exhaustive-deps
  const [queue, setQueue] = useState<Card[]>(deck);
  const [flipped, setFlipped] = useState(false);
  const [known, setKnown] = useState(0);
  const [misses, setMisses] = useState(0);
  const [time, setTime] = useState(FLASH_SECONDS);
  const [started, setStarted] = useState(false);
  const [result, setResult] = useState<ActivityResult | null>(null);
  const [finishedAll, setFinishedAll] = useState(false);
  const complete = useGame((s) => s.completeActivity);
  const c = subject.color;

  useEffect(() => {
    setQueue(deck);
    setKnown(0);
    setMisses(0);
    setTime(FLASH_SECONDS);
    setFlipped(false);
    setResult(null);
    setStarted(false);
  }, [deck]);

  const finish = useCallback(
    (knownCount: number, all: boolean) => {
      setFinishedAll(all);
      const xp = knownCount * REWARDS.flashcardKnown + (all ? REWARDS.flashcardComplete.xp : 0);
      setResult(
        complete({
          subjectId: subject.id,
          chapterId: chapter.id,
          node: "flashcards",
          label: `${chapter.title} · Flashcard Blitz`,
          xp,
          coins: all ? REWARDS.flashcardComplete.coins : 2,
        }),
      );
    },
    [complete, subject.id, chapter.id, chapter.title],
  );

  // timer: deadline-based; starts on the first flip or answer
  const deadline = useRef(0);
  useEffect(() => {
    if (started) deadline.current = Date.now() + FLASH_SECONDS * 1000;
  }, [started]);
  useEffect(() => {
    if (!started || result) return;
    const id = setInterval(() => setTime(Math.max(0, Math.ceil((deadline.current - Date.now()) / 1000))), 250);
    return () => clearInterval(id);
  }, [started, result]);
  useEffect(() => {
    if (started && !result && time <= 0) finish(known, false);
  }, [time, started, result, known, finish]);

  const answer = useCallback(
    (gotIt: boolean) => {
      if (!queue.length || result) return;
      if (!started) setStarted(true);
      const [head, ...rest] = queue;
      setFlipped(false);
      if (gotIt) {
        const k = known + 1;
        setKnown(k);
        setQueue(rest);
        if (rest.length === 0) finish(k, true);
      } else {
        setMisses((m) => m + 1);
        setQueue([...rest, head]);
      }
    },
    [queue, known, result, started, finish],
  );

  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if (e.key === " ") {
        e.preventDefault();
        setFlipped((f) => !f);
        setStarted(true);
      }
      if (e.key === "ArrowRight") answer(true);
      if (e.key === "ArrowLeft") answer(false);
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [answer]);

  if (result) {
    const total = chapter.flashcards.length;
    return (
      <ResultScreen
        title={finishedAll ? "Deck cleared!" : "Time's up!"}
        subtitle={finishedAll ? `You mastered all ${total} cards with ${time}s to spare.` : `You recalled ${known} of ${total} cards. Run it back to clear the deck!`}
        success={finishedAll}
        accent={c}
        stats={[
          { label: "Known", value: `${known}/${total}` },
          { label: "Retries", value: String(misses) },
          { label: "Time left", value: `${time}s` },
          { label: "Recall", value: `${Math.round((known / Math.max(1, known + misses)) * 100)}%` },
        ]}
        breakdown={[
          { label: `${known} cards × ${REWARDS.flashcardKnown} XP`, xp: known * REWARDS.flashcardKnown },
          { label: "Deck clear bonus", xp: finishedAll ? REWARDS.flashcardComplete.xp : 0 },
        ]}
        result={result}
        next={{ href: playHref(subject.id, chapter.id, "quiz"), label: "Take the Board Quiz →" }}
        backHref={`/subject/${subject.id}`}
        onRetry={() => setRound((r) => r + 1)}
      />
    );
  }

  const card = queue[0];
  return (
    <div className="mx-auto max-w-md">
      <div className="mb-4 flex items-center justify-between text-sm">
        <span className="chip">
          <Check size={12} className="text-emerald-300" /> {known}/{chapter.flashcards.length} known
        </span>
        <span className={`chip tabular-nums ${time <= 15 ? "border-red-400/50 text-red-300" : ""}`}>
          <Timer size={12} /> {started ? `${time}s` : `${FLASH_SECONDS}s · starts on first flip`}
        </span>
      </div>
      <div className="mb-6 h-1.5 overflow-hidden rounded-full bg-white/10">
        <motion.div className="h-full" style={{ background: c }} animate={{ width: `${(time / FLASH_SECONDS) * 100}%` }} transition={{ ease: "linear", duration: 1 }} />
      </div>

      <div className="relative h-[340px]">
        {queue.slice(1, 3).map((q, i) => (
          <div key={q.key + "-bg"} className="glass absolute inset-0" style={{ transform: `translateY(${(i + 1) * 10}px) scale(${1 - (i + 1) * 0.04})`, opacity: 0.5 - i * 0.2 }} />
        ))}
        <AnimatePresence mode="popLayout">
          {card && (
            <SwipeCard
              key={card.key + "-" + misses + "-" + known}
              card={card}
              flipped={flipped}
              color={c}
              onFlip={() => {
                setFlipped((f) => !f);
                setStarted(true);
              }}
              onSwipe={answer}
            />
          )}
        </AnimatePresence>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3">
        <button className="btn-ghost border-red-400/30 py-3 text-red-200" onClick={() => answer(false)}>
          <RotateCcw size={16} /> Review again
        </button>
        <button className="btn py-3 text-slate-950" style={{ background: c }} onClick={() => answer(true)}>
          <Check size={16} /> Got it
        </button>
      </div>
      <p className="mt-3 text-center text-xs text-slate-500">Tap card to flip · swipe right = got it · left = again · Space / ← →</p>
    </div>
  );
}

function SwipeCard({ card, flipped, color, onFlip, onSwipe }: { card: Card; flipped: boolean; color: string; onFlip: () => void; onSwipe: (gotIt: boolean) => void }) {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-14, 14]);
  const okOpacity = useTransform(x, [20, 120], [0, 1]);
  const noOpacity = useTransform(x, [-120, -20], [1, 0]);

  return (
    <motion.div
      className="absolute inset-0 cursor-grab touch-pan-y active:cursor-grabbing"
      style={{ x, rotate, perspective: 1000 }}
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.9}
      onDragEnd={(_, info) => {
        if (info.offset.x > 110) onSwipe(true);
        else if (info.offset.x < -110) onSwipe(false);
      }}
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ x: x.get() >= 0 ? 320 : -320, opacity: 0, transition: { duration: 0.2 } }}
      onTap={onFlip}
    >
      <motion.div className="relative h-full w-full" style={{ transformStyle: "preserve-3d" }} animate={{ rotateY: flipped ? 180 : 0 }} transition={{ duration: 0.45 }}>
        <Face color={color}>
          <div className="text-xs font-semibold uppercase tracking-wider" style={{ color }}>Question</div>
          <p className="mt-3 font-display text-2xl font-semibold leading-snug text-white">{card.front}</p>
          <p className="mt-auto text-xs text-slate-500">Tap to reveal</p>
        </Face>
        <Face color={color} back>
          <div className="text-xs font-semibold uppercase tracking-wider" style={{ color }}>Answer</div>
          <p className="mt-3 text-xl leading-relaxed text-white">{card.back}</p>
          <p className="mt-auto text-xs text-slate-500">Swipe → if you knew it</p>
        </Face>
      </motion.div>
      <motion.div style={{ opacity: okOpacity }} className="pointer-events-none absolute left-4 top-4 rotate-[-12deg] rounded-lg border-2 border-emerald-400 px-3 py-1 font-bold text-emerald-300">GOT IT</motion.div>
      <motion.div style={{ opacity: noOpacity }} className="pointer-events-none absolute right-4 top-4 rotate-[12deg] rounded-lg border-2 border-red-400 px-3 py-1 font-bold text-red-300">
        <X size={14} className="mr-1 inline" />AGAIN
      </motion.div>
    </motion.div>
  );
}

function Face({ children, back, color }: { children: React.ReactNode; back?: boolean; color: string }) {
  return (
    <div
      className="absolute inset-0 flex flex-col rounded-3xl border bg-slate-900 p-6 shadow-2xl"
      style={{ backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden", transform: back ? "rotateY(180deg)" : undefined, borderColor: `${color}55`, boxShadow: `0 20px 60px -20px ${color}55` }}
    >
      {children}
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Lightbulb, Sigma } from "lucide-react";
import type { Chapter, Subject } from "@/lib/types";
import { useGame, type ActivityResult } from "@/lib/store";
import { REWARDS } from "@/lib/game";
import { ResultScreen } from "./ResultScreen";
import { playHref } from "@/lib/progress";

export function ConceptByte({ subject, chapter }: { subject: Subject; chapter: Chapter }) {
  const [i, setI] = useState(0);
  const [dir, setDir] = useState(1);
  const [result, setResult] = useState<ActivityResult | null>(null);
  const complete = useGame((s) => s.completeActivity);
  const sec = chapter.concept[i];
  const last = i === chapter.concept.length - 1;
  const c = subject.color;

  const go = (d: number) => {
    setDir(d);
    setI((x) => Math.max(0, Math.min(chapter.concept.length - 1, x + d)));
  };

  if (result) {
    return (
      <ResultScreen
        title="Concept locked in!"
        subtitle={`You revised all ${chapter.concept.length} concept bytes of ${chapter.title}.`}
        success
        accent={c}
        stats={[
          { label: "Bytes read", value: String(chapter.concept.length) },
          { label: "Formulas", value: String(chapter.concept.reduce((a, s) => a + (s.formulas?.length ?? 0), 0)) },
          { label: "Exam tips", value: String(chapter.concept.filter((s) => s.tip).length) },
          { label: "Next", value: "Flashcards" },
        ]}
        breakdown={[{ label: "Concept Byte complete", xp: REWARDS.concept.xp }]}
        result={result}
        next={{ href: playHref(subject.id, chapter.id, "flashcards"), label: "Start Flashcard Blitz →" }}
        backHref={`/subject/${subject.id}`}
        onRetry={() => {
          setResult(null);
          setI(0);
        }}
      />
    );
  }

  return (
    <div className="mx-auto max-w-2xl">
      <div className="mb-4 flex gap-1.5">
        {chapter.concept.map((_, k) => (
          <button key={k} aria-label={`Go to byte ${k + 1}`} onClick={() => { setDir(k > i ? 1 : -1); setI(k); }} className="h-1.5 flex-1 rounded-full transition" style={{ background: k <= i ? c : "rgba(255,255,255,0.1)" }} />
        ))}
      </div>

      <AnimatePresence mode="wait" custom={dir}>
        <motion.article
          key={i}
          custom={dir}
          initial={{ opacity: 0, x: 40 * dir }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -40 * dir }}
          transition={{ duration: 0.22 }}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.2}
          onDragEnd={(_, info) => {
            if (info.offset.x < -80 && !last) go(1);
            if (info.offset.x > 80 && i > 0) go(-1);
          }}
          className="glass min-h-[340px] touch-pan-y p-6"
        >
          <div className="text-xs font-semibold uppercase tracking-wider" style={{ color: c }}>
            Byte {i + 1} of {chapter.concept.length}
          </div>
          <h2 className="mt-1 font-display text-2xl font-semibold text-white">{sec.heading}</h2>
          <ul className="mt-4 space-y-3">
            {sec.points.map((p, k) => (
              <motion.li key={k} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 * k }} className="flex gap-3 text-[15px] leading-relaxed text-slate-200">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: c }} />
                <span>{p}</span>
              </motion.li>
            ))}
          </ul>
          {sec.formulas && (
            <div className="mt-5 rounded-xl border p-4" style={{ borderColor: `${c}44`, background: `${c}10` }}>
              <div className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider" style={{ color: c }}>
                <Sigma size={14} /> Formula box
              </div>
              <div className="space-y-1.5">
                {sec.formulas.map((f) => (
                  <code key={f} className="block font-mono text-[15px] text-white">{f}</code>
                ))}
              </div>
            </div>
          )}
          {sec.tip && (
            <div className="mt-4 flex gap-2 rounded-xl bg-yellow-400/10 p-3 text-sm text-yellow-100">
              <Lightbulb size={18} className="shrink-0 text-yellow-300" /> <span><b>Exam tip:</b> {sec.tip}</span>
            </div>
          )}
        </motion.article>
      </AnimatePresence>

      <div className="mt-5 flex items-center justify-between gap-3">
        <button className="btn-ghost" onClick={() => go(-1)} disabled={i === 0}>
          <ChevronLeft size={16} /> Prev
        </button>
        <span className="hidden text-xs text-slate-500 sm:block">Swipe or use ← → keys</span>
        {last ? (
          <button
            className="btn-primary"
            onClick={() =>
              setResult(
                complete({ subjectId: subject.id, chapterId: chapter.id, node: "concept", label: `${chapter.title} · Concept Byte`, xp: REWARDS.concept.xp, coins: REWARDS.concept.coins }),
              )
            }
          >
            Claim +{REWARDS.concept.xp} XP
          </button>
        ) : (
          <button className="btn-primary" onClick={() => go(1)}>
            Next <ChevronRight size={16} />
          </button>
        )}
      </div>
      <KeyNav onLeft={() => go(-1)} onRight={() => !last && go(1)} />
    </div>
  );
}

function KeyNav({ onLeft, onRight }: { onLeft: () => void; onRight: () => void }) {
  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") onLeft();
      if (e.key === "ArrowRight") onRight();
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [onLeft, onRight]);
  return null;
}

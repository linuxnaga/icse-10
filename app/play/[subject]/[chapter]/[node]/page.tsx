"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Lock, X } from "lucide-react";
import { getChapter, chapterKey } from "@/lib/data/subjects";
import { useGame, chapterUnlocked, nodeUnlocked } from "@/lib/store";
import { NODE_META, NODE_ORDER, type NodeKey } from "@/lib/types";
import { ConceptByte } from "@/components/play/ConceptByte";
import { FlashcardBlitz } from "@/components/play/FlashcardBlitz";
import { QuizArena } from "@/components/play/QuizArena";

export default function PlayPage() {
  const params = useParams<{ subject: string; chapter: string; node: string }>();
  const found = getChapter(params.subject, params.chapter);
  const node = params.node as NodeKey;
  const progress = useGame((s) => s.progress);
  const recordVisit = useGame((s) => s.recordVisit);

  useEffect(() => {
    if (found) recordVisit(found.subject.id, found.chapter.id);
  }, [found?.subject.id, found?.chapter.id]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!found || !NODE_ORDER.includes(node)) {
    return (
      <div className="glass mx-auto max-w-md p-8 text-center">
        <p>That level doesn&apos;t exist.</p>
        <Link href="/" className="btn-ghost mt-4">Back to worlds</Link>
      </div>
    );
  }

  const { subject, chapter, index } = found;
  const p = progress[chapterKey(subject.id, chapter.id)];
  const open = chapterUnlocked(progress, subject.id, index) && nodeUnlocked(p, node);

  return (
    <div>
      <div className="mb-5 flex items-center gap-3">
        <Link href={`/subject/${subject.id}`} aria-label="Exit to world map" className="grid h-9 w-9 place-items-center rounded-full bg-white/5 text-slate-400 hover:bg-white/10 hover:text-white">
          <X size={18} />
        </Link>
        <div className="min-w-0">
          <div className="text-xs font-semibold uppercase tracking-wider" style={{ color: subject.color }}>
            {subject.name} · {NODE_META[node].label}
          </div>
          <div className="truncate font-display text-lg font-semibold text-white">{chapter.title}</div>
        </div>
      </div>

      {!open ? (
        <div className="glass mx-auto max-w-md p-8 text-center">
          <Lock className="mx-auto text-slate-400" />
          <p className="mt-3 font-semibold">This node is still locked.</p>
          <p className="mt-1 text-sm text-slate-400">Clear the previous node in the skill tree first.</p>
          <Link href={`/subject/${subject.id}`} className="btn-primary mt-5">Open skill tree</Link>
        </div>
      ) : node === "concept" ? (
        <ConceptByte key={chapter.id} subject={subject} chapter={chapter} />
      ) : node === "flashcards" ? (
        <FlashcardBlitz key={chapter.id} subject={subject} chapter={chapter} />
      ) : (
        <QuizArena key={`${chapter.id}-${node}`} subject={subject} chapter={chapter} mode={node} />
      )}
    </div>
  );
}

import { SUBJECTS, chapterKey } from "./data/subjects";
import { chapterUnlocked, type ChapterProgress } from "./store";
import { NODE_ORDER, type Chapter, type NodeKey, type Subject } from "./types";

export interface ContinueTarget {
  subject: Subject;
  chapter: Chapter;
  node: NodeKey;
}

function firstOpenNode(p: ChapterProgress | undefined): NodeKey | null {
  for (const n of NODE_ORDER) if (!p?.[n]) return n;
  return null;
}

/** Where should "Continue Learning" take the student? Prefers the last chapter they touched. */
export function continueTarget(progress: Record<string, ChapterProgress>, last: { subjectId: string; chapterId: string } | null): ContinueTarget | null {
  const playable = SUBJECTS.filter((s) => s.chapters.length);
  const order = last ? [...playable.filter((s) => s.id === last.subjectId), ...playable.filter((s) => s.id !== last.subjectId)] : playable;

  if (last) {
    const s = playable.find((x) => x.id === last.subjectId);
    const c = s?.chapters.find((x) => x.id === last.chapterId);
    if (s && c) {
      const n = firstOpenNode(progress[chapterKey(s.id, c.id)]);
      if (n) return { subject: s, chapter: c, node: n };
    }
  }
  for (const s of order) {
    for (let i = 0; i < s.chapters.length; i++) {
      if (!chapterUnlocked(progress, s.id, i)) break;
      const n = firstOpenNode(progress[chapterKey(s.id, s.chapters[i].id)]);
      if (n) return { subject: s, chapter: s.chapters[i], node: n };
    }
  }
  return null;
}

export const playHref = (subjectId: string, chapterId: string, node: NodeKey) => `/play/${subjectId}/${chapterId}/${node}`;

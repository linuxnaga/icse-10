import type { Chapter, Group, Subject } from "../types";
import { extend, rehome } from "./dsl";
import { EXTRA_QUIZ } from "./extras";
import { physics } from "./physics";
import { machines, refractionPlane, lenses, spectrum, sound, household, electromagnetism, calorimetry, radioactivity } from "./physics2";
import { computer } from "./computer";
import { javaBasics, conditionals, loops, classBasis, methods, libraryClasses, encapsulation } from "./computer2";
import { history } from "./history";
import {
  president, pmCouncil, supremeCourt, highCourts, nationalism, firstPhase, secondPhase, gandhiEra, forwardBloc,
  independence, dictatorships, ww2, unitedNations, unAgencies, nam,
} from "./history2";
import { englishChapters } from "./english";
import { literatureChapters } from "./literature";
import { geographyChapters } from "./geography";
import { mathsChapters1 } from "./maths1";
import { mathsChapters2 } from "./maths2";
import { chemistryChapters } from "./chemistry";
import { biologyChapters } from "./biology";
import { commercialChapters } from "./commercial";
import { economicsChapters } from "./economics";

/** Original hand-written chapters, topped up to 10 quiz questions each. */
const x = (c: Chapter) => extend(c, EXTRA_QUIZ[c.id] ?? []);
const [force, wep, currentElec] = physics.chapters.map(x);
const [constructors, arrays, strings] = computer.chapters.map(x);
const [parliament, revolt1857, ww1] = history.chapters.map(x);

type Meta = Omit<Subject, "chapters" | "upcoming">;
const subject = (meta: Meta, chapters: Chapter[]): Subject => ({ ...meta, chapters, upcoming: [] });

export const SUBJECTS: Subject[] = [
  // ── Group I ──
  subject({ id: "english-language", name: "English Language", short: "ENG", group: "I", color: "#FB7185", icon: "PenLine", tagline: "Grammar, composition & comprehension" }, englishChapters),
  subject({ id: "english-literature", name: "Literature in English", short: "LIT", group: "I", color: "#E879F9", icon: "BookOpen", tagline: "Julius Caesar & Treasure Chest" }, literatureChapters),
  subject(
    { id: history.id, name: history.name, short: history.short, group: history.group, color: history.color, icon: history.icon, tagline: "Civics, freedom struggle & the contemporary world" },
    [parliament, president, pmCouncil, supremeCourt, highCourts, revolt1857, nationalism, firstPhase, secondPhase, gandhiEra, forwardBloc, independence, ww1, dictatorships, ww2, unitedNations, unAgencies, nam],
  ),
  subject({ id: "geography", name: "Geography", short: "GEO", group: "I", color: "#2DD4BF", icon: "Map", tagline: "Toposheets, climate & resources of India" }, geographyChapters),

  // ── Group II ──
  subject({ id: "mathematics", name: "Mathematics", short: "MATH", group: "II", color: "#A78BFA", icon: "Sigma", tagline: "Commercial maths, algebra, geometry & statistics" }, [...mathsChapters1, ...mathsChapters2]),
  subject(
    { id: physics.id, name: physics.name, short: physics.short, group: physics.group, color: physics.color, icon: physics.icon, tagline: physics.tagline },
    [force, wep, machines, refractionPlane, lenses, spectrum, sound, currentElec, household, electromagnetism, calorimetry, radioactivity],
  ),
  subject({ id: "chemistry", name: "Chemistry", short: "CHEM", group: "II", color: "#F472B6", icon: "FlaskConical", tagline: "Bonds, moles, compounds & organic chemistry" }, chemistryChapters),
  subject({ id: "biology", name: "Biology", short: "BIO", group: "II", color: "#34D399", icon: "Leaf", tagline: "Cells, plants & human systems" }, biologyChapters),
  subject({ id: "commercial-studies", name: "Commercial Studies", short: "COM", group: "II", color: "#FACC15", icon: "Briefcase", tagline: "Marketing, finance, banking & HR" }, commercialChapters),
  subject({ id: "economics", name: "Economics", short: "ECO", group: "II", color: "#60A5FA", icon: "TrendingUp", tagline: "Production, markets, money & public finance" }, economicsChapters),

  // ── Group III ──
  subject(
    { id: computer.id, name: computer.name, short: computer.short, group: computer.group, color: computer.color, icon: computer.icon, tagline: computer.tagline },
    [javaBasics, conditionals, loops, classBasis, methods, constructors, libraryClasses, encapsulation, arrays, strings],
  ),
  // Economic Applications and Commercial Applications follow the same ICSE theory syllabus as
  // Economics and Commercial Studies, so they reuse those chapters with their own progress & badges.
  subject({ id: "economic-applications", name: "Economic Applications", short: "EA", group: "III", color: "#FDBA74", icon: "PieChart", tagline: "Applied economics — demand, markets, money" }, economicsChapters.map((c) => rehome(c, "ea"))),
  subject({ id: "commercial-applications", name: "Commercial Applications", short: "CMA", group: "III", color: "#C4B5FD", icon: "Store", tagline: "Commerce in action — marketing to HR" }, commercialChapters.map((c) => rehome(c, "cma"))),
];

export const GROUP_LABEL: Record<Group, string> = {
  I: "Group I · Compulsory",
  II: "Group II · Electives",
  III: "Group III · Skill Electives",
};

export function getSubject(id: string) {
  return SUBJECTS.find((s) => s.id === id);
}

export function getChapter(subjectId: string, chapterId: string) {
  const s = getSubject(subjectId);
  const idx = s?.chapters.findIndex((c) => c.id === chapterId) ?? -1;
  if (!s || idx < 0) return undefined;
  return { subject: s, chapter: s.chapters[idx], index: idx };
}

export const chapterKey = (subjectId: string, chapterId: string) => `${subjectId}/${chapterId}`;

/** All questions of a subject, tagged with their chapter — used by the Practice Arena. */
export function subjectQuestionBank(subjectId: string) {
  const s = getSubject(subjectId);
  if (!s) return [];
  return s.chapters.flatMap((c, index) => [...c.quiz, ...c.boss].map((qn) => ({ ...qn, chapterId: c.id, chapterTitle: c.title, chapterIndex: index })));
}

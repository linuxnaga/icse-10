import type { Group, Subject } from "../types";
import { physics } from "./physics";
import { computer } from "./computer";
import { history } from "./history";

/** Subjects whose worlds are mapped but whose chapter content is not authored yet. */
const stub = (s: Omit<Subject, "chapters">): Subject => ({ ...s, chapters: [] });

export const SUBJECTS: Subject[] = [
  // ── Group I ──
  stub({
    id: "english-language", name: "English Language", short: "ENG", group: "I", color: "#FB7185", icon: "PenLine",
    tagline: "Grammar, précis & composition",
    upcoming: ["Composition (Narrative, Descriptive, Argumentative)", "Letter Writing", "Notice & E-mail Writing", "Comprehension & Précis", "Grammar: Tenses & Voice", "Grammar: Transformation of Sentences", "Prepositions & Phrasal Verbs"],
  }),
  stub({
    id: "english-literature", name: "Literature in English", short: "LIT", group: "I", color: "#E879F9", icon: "BookOpen",
    tagline: "Julius Caesar & Treasure Chest",
    upcoming: ["Julius Caesar — Act III", "Julius Caesar — Act IV", "Julius Caesar — Act V", "Treasure Chest: The Heart of the Tree", "Treasure Chest: The Cold Within", "Treasure Chest: The Bangle Sellers", "Treasure Chest: With the Photographer", "Treasure Chest: The Elevator", "Treasure Chest: The Girl Who Can"],
  }),
  history,
  stub({
    id: "geography", name: "Geography", short: "GEO", group: "I", color: "#2DD4BF", icon: "Map",
    tagline: "Toposheets, climate & resources",
    upcoming: ["Interpretation of Topographical Maps", "Map of India", "Climate", "Soil Resources", "Natural Vegetation", "Water Resources", "Mineral & Energy Resources", "Agriculture", "Manufacturing Industries", "Transport", "Waste Management"],
  }),
  // ── Group II ──
  stub({
    id: "mathematics", name: "Mathematics", short: "MATH", group: "II", color: "#A78BFA", icon: "Sigma",
    tagline: "Algebra, geometry & statistics",
    upcoming: ["GST", "Banking (Recurring Deposits)", "Linear Inequations", "Quadratic Equations", "Ratio & Proportion", "Factorisation of Polynomials", "Matrices", "Arithmetic Progression", "Geometric Progression", "Coordinate Geometry", "Similarity", "Circles", "Mensuration", "Trigonometry", "Statistics", "Probability"],
  }),
  physics,
  stub({
    id: "chemistry", name: "Chemistry", short: "CHEM", group: "II", color: "#F472B6", icon: "FlaskConical",
    tagline: "Bonds, moles & organic magic",
    upcoming: ["Periodic Properties", "Chemical Bonding", "Acids, Bases & Salts", "Analytical Chemistry", "Mole Concept & Stoichiometry", "Electrolysis", "Metallurgy", "Study of Compounds (HCl, NH₃, HNO₃, H₂SO₄)", "Organic Chemistry"],
  }),
  stub({
    id: "biology", name: "Biology", short: "BIO", group: "II", color: "#34D399", icon: "Leaf",
    tagline: "Cells, genes & human systems",
    upcoming: ["Cell Cycle & Cell Division", "Genetics", "Absorption by Roots", "Transpiration", "Photosynthesis", "Circulatory System", "Excretory System", "Nervous System & Sense Organs", "Endocrine System", "Reproductive System", "Human Evolution", "Pollution"],
  }),
  stub({
    id: "commercial-studies", name: "Commercial Studies", short: "COM", group: "II", color: "#FACC15", icon: "Briefcase",
    tagline: "Business, marketing & finance",
    upcoming: ["Stakeholders in Commercial Organisations", "Marketing & Sales", "Advertising & Sales Promotion", "Consumer Protection", "Capital & Revenue Expenditure", "Final Accounts", "Budgeting", "Banking", "Insurance"],
  }),
  stub({
    id: "economics", name: "Economics", short: "ECO", group: "II", color: "#60A5FA", icon: "TrendingUp",
    tagline: "Production, money & markets",
    upcoming: ["Factors of Production", "Theory of Demand", "Theory of Supply", "Market", "Banking in India", "Inflation", "Public Finance", "Consumer Awareness"],
  }),
  // ── Group III ──
  computer,
  stub({
    id: "economic-applications", name: "Economic Applications", short: "EA", group: "III", color: "#FDBA74", icon: "PieChart",
    tagline: "Applied economics projects",
    upcoming: ["Demand & Supply in Practice", "Market Structures", "Money & Banking", "Public Finance", "Inflation & Consumer Awareness"],
  }),
  stub({
    id: "commercial-applications", name: "Commercial Applications", short: "CMA", group: "III", color: "#C4B5FD", icon: "Store",
    tagline: "Commerce in action",
    upcoming: ["Marketing & Advertising", "Communication in Business", "Finance & Accounts", "Banking & Insurance", "Human Resource Management"],
  }),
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

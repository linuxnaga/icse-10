# ICSE Arcade — Class 10 revision, gamified

A dark-mode "EdTech Arcade" study app for ICSE Class 10. It has subject worlds, skill trees modelled on Duolingo, timed boss battles, XP and levels, streaks, Scholar Coins, a shop, badges and a weekly league.

**Stack:** Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS · Framer Motion · Zustand (persisted) · lucide-react · canvas-confetti

```bash
npm install
npm run dev        # http://localhost:3123  (override with PORT=xxxx)
npm run build && npm start
```

## What's playable

All 13 ICSE Class 10 subjects are playable: **174 chapters and 2,784 questions**. Every chapter has:

- concept notes with formula boxes and exam tips
- 8 flashcards
- a 10-question Board Quiz
- a Boss Battle that draws 10 questions from a pool of 16

| Group | Subject | Chapters |
|---|---|---|
| I | English Language | 9 — tenses, voice, narration, transformation, prepositions, letters, notice & e-mail, composition, comprehension |
| I | Literature in English | 13 — Julius Caesar Acts III–V and all 10 Treasure Chest poems & stories |
| I | History & Civics | 18 — Parliament, President/VP, PM & CoM, Supreme Court, High Courts; 1857 to Independence; WWI, dictatorships, WWII, UN, UN agencies, NAM |
| I | Geography | 14 — toposheets, map of India, climate, soil, vegetation, water, minerals, energy, agriculture ×2, industries, transport, waste management ×2 |
| II | Mathematics | 22 — GST, banking, inequations, quadratics ×2, ratio, factorisation, matrices, AP, GP, reflection, section formula, equation of a line, similarity, loci, circles, tangents, mensuration, trig identities, heights & distances, statistics, probability |
| II | Physics | 12 — force, work-energy-power, machines, refraction (plane & lens), spectrum, sound, current electricity, household circuits, electromagnetism, calorimetry, radioactivity |
| II | Chemistry | 13 — periodic table, bonding, acids/bases/salts, analytical chemistry, mole concept, electrolysis, metallurgy, HCl, NH₃, HNO₃, H₂SO₄, organic ×2 |
| II | Biology | 15 — cell division, genetics, absorption, transpiration, photosynthesis, plant hormones, circulatory, excretory, nervous, sense organs, endocrine, reproductive, evolution, population, pollution |
| II | Commercial Studies | 12 |
| II | Economics | 12 |
| III | Computer Applications | 10 — data types & operators, conditionals, loops, class basis, methods, constructors, library classes, encapsulation, arrays, strings |
| III | Economic Applications / Commercial Applications | 12 each. They follow the same theory syllabus as Economics / Commercial Studies, so they reuse those chapters but keep their own progress and badges. |

**Practice Arena** (`/practice/<subject>`): unlimited rounds drawn from a subject's whole question bank. You can filter by chapter and difficulty and pick 10, 20 or 30 questions. It is never locked. Answer options are shuffled every time, except Assertion–Reason questions, which keep the standard option order.

## Game rules (`lib/game.ts`)

- **Nodes per chapter:** Concept Byte → Flashcard Blitz → Board Quiz → Boss Battle. Each one unlocks the next.
- **Unlocking:** a quiz score of at least 50% unlocks the boss. A boss score of 7/10 or more unlocks the next chapter and awards that chapter's rare badge.
- **XP:** concept +25, each flashcard you know +5 (+15 for clearing the deck), each quiz answer +10, each boss answer +15.
- **Combo multiplier:** +0.5× for every 2 correct answers in a row, up to 3×.
- **Boss win:** +100 XP, +50 coins, and a time bonus of 1 XP per 10 seconds left.
- **Replays:** you earn 50% of the XP and coins.
- **Boss battle format:** 10 questions from easy to hard, a 5-minute clock and 3 hearts. A 4th wrong answer means defeat.
- **Levels:** the step from level L to L+1 costs `100 + 50·(L−1)` XP. Rank titles run from Novice Cadet up to ICSE Centurion (Lv 20).
- **Streak:** goes up on each day you study. Streak Freezes are used automatically to cover days you miss.

## Project layout

```
app/                     routes: / (dashboard), /subject/[id], /play/[subject]/[chapter]/[node], /profile?tab=
components/AppShell.tsx  HUD, mobile bottom nav, toasts, level-up modal, theme vars
components/play/         ConceptByte, FlashcardBlitz, QuizArena (quiz + boss), ResultScreen
lib/data/                curriculum (one file per subject); dsl.ts = compact authoring helpers; subjects.ts = registry
lib/store.ts             Zustand store — all XP/coin/badge/streak transactions
lib/storage.ts           persistence adapter (localStorage today)
lib/badges.ts, shop.ts, leaderboard.ts, game.ts
```

## Plugging in a backend

The store reads and writes only through `lib/storage.ts`. To use a backend, swap `localAdapter` for a Supabase or Firebase implementation of `getItem`, `setItem` and `removeItem`, keyed by the user's id. The comments in that file show the queries. Nothing else needs to change. Leaderboard peers are simulated in `lib/leaderboard.ts`; replace `weeklyLeaderboard()` with a query when you go live.

## Adding content

Write chapters with the helpers in `lib/data/dsl.ts`: `ch()` builds a chapter, `q()` a question and `ar()` an Assertion–Reason question. Then add the chapter to its subject in `lib/data/subjects.ts`. Badges, progress, unlocking and the Practice Arena all pick it up automatically.

To validate the data, compile `lib/data/subjects.ts` and check the following:

- question IDs are unique
- every question has 4 distinct options
- every answer index is in range
- every chapter has at least 10 quiz and 6 boss questions

The answer key was written by hand. Have a subject teacher review it before students rely on it.

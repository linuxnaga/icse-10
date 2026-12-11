# ICSE Arcade — Class 10 revision, gamified

A dark-mode "EdTech Arcade" study app for ICSE Class 10. It has subject worlds, skill trees modelled on Duolingo, timed boss battles, XP and levels, streaks, Scholar Coins, a shop, badges and a weekly league.

**Stack:** Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS · Framer Motion · Zustand (persisted) · lucide-react · canvas-confetti

```bash
npm install
npm run dev        # http://localhost:3123  (override with PORT=xxxx)
npm run build && npm start
```

## What's playable

| World | Chapters with full content (notes · 8 flashcards · 6 quiz Qs · 12-Q boss pool) |
|---|---|
| Physics | Force · Work, Energy & Power · Current Electricity |
| Computer Applications | Constructors · Arrays · String Handling |
| History & Civics | The Union Parliament · First War of Independence 1857 · The First World War |

The other 10 subjects (English, Literature, Geography, Maths, Chemistry, Biology, Commercial Studies, Economics, Economic Applications and Commercial Applications) are mapped worlds. Each lists its ICSE syllabus chapters as "coming soon".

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
lib/data/                curriculum: physics.ts, computer.ts, history.ts, subjects.ts
lib/store.ts             Zustand store — all XP/coin/badge/streak transactions
lib/storage.ts           persistence adapter (localStorage today)
lib/badges.ts, shop.ts, leaderboard.ts, game.ts
```

## Plugging in a backend

The store reads and writes only through `lib/storage.ts`. To use a backend, swap `localAdapter` for a Supabase or Firebase implementation of `getItem`, `setItem` and `removeItem`, keyed by the user's id. The comments in that file show the queries. Nothing else needs to change. Leaderboard peers are simulated in `lib/leaderboard.ts`; replace `weeklyLeaderboard()` with a query when you go live.

## Adding content

Add a `Chapter` object (see `lib/types.ts`) to a subject's `chapters` array. Badges, progress and unlocking pick it up automatically. To turn on a "coming soon" world, give its stub in `lib/data/subjects.ts` some chapters.

# B2 Sprint

Live: https://b2sprint.vercel.app/

A personal 12-week English B2 study dashboard (45 min/day in Weeks 1–2, 65 min/day in Weeks 3–12, Monday–Friday) built with React, Vite and TypeScript.

## What is included

- **Months 1–3 (Weeks 1–12, 60 days)** fully planned with verified free resources:
  - Monday: British Council grammar lesson (explanation + 2 tests)
  - Tuesday: BBC Learning English Upper-Intermediate (Units 1–30, Session 1 + reference + vocabulary)
  - Wednesday: British Council B2 listening + long audio (Audio Zone / LearnEnglish Teens)
  - Thursday: British Council B2 reading (or LearnEnglish Teens B2 reading in Weeks 9 and 12) + Engoo Daily News article (Level 7–8) + speaking aloud
  - Friday: British Council / LearnEnglish Teens writing guide + your own 140–190 word text
  - Every day in Weeks 3–12: 45-minute base lesson + Engoo Role-play (choose one scenario, 10 min) + Anki review of earlier topics (10 min) = 65 min/day
  - Optional every day in Weeks 3–12: a 20-minute daily reading check whose minutes count as studied time (not required for completion)
  - Optional at the end of every week: a cumulative multiple-choice AI exam prompt (15–60 min, 10–30 questions) with a check to log it; its minutes count as studied time
- **Progress tracking** saved in `localStorage` (`b2-sprint-progress-v1`): task checklists, writings, notes, streaks, weekly chart, activity heatmap and badges.
- **Backup**: export/import progress as JSON from the Progress tab.
- **Week 13 final check**: British Council EnglishScore (booked via the British Council México page) with a before/test-day/after checklist in the Resources tab and a locked preview in the Plan tab.

## Run it

```bash
npm install
npm run dev      # start the dev server
npm test         # run Vitest data/stats tests
npm run lint     # oxlint
npm run typecheck
npm run build    # production build
npm run preview
```

## Project layout

- `src/data/curriculum.ts` — Months 1–3 curriculum (weeks, days, tasks, writing prompts, speaking prompts, resource links) and the locked Week 13 preview.
- `src/lib/` — storage, stats/badges, word counter, skill metadata.
- `src/hooks/` — `useProgress` (localStorage persistence) and `useHashRoute` (`#/dashboard`, `#/plan`, `#/progress`, `#/resources`).
- `src/components/` — header, dashboard, plan/day cards, writing editor, heatmap, badges, progress and resources views.
- `src/index.css` — design tokens and all styles (purple `#2D0A4E`, sky `#38BDF8`, background `#F6F4FA`).

## Week 13 final check

After all 60 lessons, take the British Council EnglishScore test (booked via the British Council México page) to confirm your B2 level. The official links and the before/test-day/after checklist are in the Resources tab. If you edit the curriculum, keep Weeks 1–2 at 45 minutes total and Weeks 3–12 at 65 minutes total, keep writing prompts at 140–190 words, and run `npm test`, `npm run lint`, `npm run typecheck` and `npm run build`.

## Link notes

British Council pages may be unreachable from some networks (they sit behind Akamai). When a deep lesson link could not be confirmed, the task links to the official category page and gives the exact lesson title to find there. All links are free; some British Council pages may invite you to create a free account to save results.

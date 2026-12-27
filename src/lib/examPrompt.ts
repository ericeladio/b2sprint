import { months } from '../data/curriculum'
import type { Week } from '../types'
import { SKILL_META } from './skills'

export interface WeeklyExamSpec {
  id: string
  week: number
  minutes: number
  questions: number
  prompt: string
}

export function weeklyExamId(weekNumber: number): string {
  return `week-${weekNumber}-exam`
}

export function weeklyExamMinutes(weekNumber: number): number {
  return Math.min(60, 15 + 5 * (weekNumber - 1))
}

export function weeklyExamQuestions(weekNumber: number): number {
  return Math.min(30, 10 + 2 * (weekNumber - 1))
}

function coveredWeeks(weekNumber: number): Week[] {
  return months.flatMap((month) => month.weeks).filter((week) => week.number <= weekNumber)
}

function formatWeekTopics(week: Week): string {
  const objectives = week.objectives.map((objective) => `  - ${objective}`).join('\n')
  const lessons = week.days
    .map(
      (day) =>
        `  - ${day.weekday} · ${SKILL_META[day.skill].label}: ${day.title} — ${day.summary}`,
    )
    .join('\n')
  return [
    `Week ${week.number} — ${week.theme}`,
    `Grammar focus: ${week.grammarFocus}`,
    'Objectives:',
    objectives,
    'Lessons:',
    lessons,
  ].join('\n')
}

export function buildWeeklyExamPrompt(weekNumber: number): string {
  const safeWeek = Math.max(1, Math.min(12, weekNumber))
  const weeks = coveredWeeks(safeWeek)
  const minutes = weeklyExamMinutes(safeWeek)
  const questions = weeklyExamQuestions(safeWeek)
  const grammar = Math.max(3, Math.round(questions * 0.4))
  const vocabulary = Math.max(2, Math.round(questions * 0.3))
  const reading = Math.max(1, questions - grammar - vocabulary)
  const topics = weeks.map(formatWeekTopics).join('\n\n')

  return `You are my B2 English exam writer and grader.

I am following B2 Sprint, a 12-week English course. I have reached the end of Week ${safeWeek}. Create a quick cumulative B2 practice exam using ONLY the topics from Weeks 1–${safeWeek} below. Do not test topics from later weeks.

Topics covered (Weeks 1–${safeWeek}):
${topics}

Exam requirements:
- Time target: about ${minutes} minutes.
- Total items: ${questions} multiple-choice questions: ${grammar} grammar questions, ${vocabulary} vocabulary questions and ${reading} reading comprehension questions.
- Every question must have exactly four options (A, B, C, D) and only one correct answer.
- For reading comprehension, include one or more short B2 texts (150–250 words total) followed by multiple-choice questions.
- Use English only and keep the difficulty at CEFR B2.
- Mix topics from all the covered weeks. Do not repeat the same structure too often.
- Present the exam clearly numbered and grouped by section.
- Do NOT show the answer key or correct answers yet.
- Wait for my answers in a later message (for example: 1B 2A 3C).
- When I send my answers, grade them immediately in this same chat without asking for confirmation or any extra instructions:
  - Give a score per section and a total score out of 100.
  - Show the correct answer for every item I got wrong.
  - Explain each mistake briefly.
  - Give 3 topics or skills I should review next.`
}

export function getWeeklyExamSpec(weekNumber: number): WeeklyExamSpec {
  const safeWeek = Math.max(1, Math.min(12, weekNumber))
  return {
    id: weeklyExamId(safeWeek),
    week: safeWeek,
    minutes: weeklyExamMinutes(safeWeek),
    questions: weeklyExamQuestions(safeWeek),
    prompt: buildWeeklyExamPrompt(safeWeek),
  }
}

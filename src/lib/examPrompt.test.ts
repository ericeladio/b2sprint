import { describe, expect, it } from 'vitest'
import { months } from '../data/curriculum'
import {
  buildWeeklyExamPrompt,
  getWeeklyExamSpec,
  weeklyExamId,
  weeklyExamMinutes,
  weeklyExamQuestions,
} from './examPrompt'

const weeks = months.flatMap((month) => month.weeks)

describe('weekly exam prompt', () => {
  it('builds a cumulative prompt for the selected week', () => {
    const prompt = buildWeeklyExamPrompt(3)
    expect(prompt).toContain('Weeks 1–3')
    expect(prompt).toContain(weeks[0].theme)
    expect(prompt).toContain(weeks[1].theme)
    expect(prompt).toContain(weeks[2].theme)
    expect(prompt).not.toContain(weeks[3].theme)
  })

  it('keeps Week 1 limited to Week 1 topics', () => {
    const prompt = buildWeeklyExamPrompt(1)
    expect(prompt).toContain(weeks[0].theme)
    expect(prompt).not.toContain(weeks[1].theme)
  })

  it('scales minutes and questions with caps', () => {
    expect(weeklyExamMinutes(1)).toBe(15)
    expect(weeklyExamQuestions(1)).toBe(10)
    expect(weeklyExamMinutes(5)).toBe(35)
    expect(weeklyExamQuestions(5)).toBe(18)
    expect(weeklyExamMinutes(12)).toBe(60)
    expect(weeklyExamQuestions(12)).toBe(30)
  })

  it('uses only multiple-choice questions with four options', () => {
    const prompt = buildWeeklyExamPrompt(2)
    expect(prompt).toContain('multiple-choice questions')
    expect(prompt).toContain('exactly four options (A, B, C, D)')
    expect(prompt).not.toContain('writing task')
  })

  it('asks the AI to grade in the same chat without extra instructions', () => {
    const prompt = buildWeeklyExamPrompt(2)
    expect(prompt).toContain('Do NOT show the answer key or correct answers yet.')
    expect(prompt).toContain('Wait for my answers')
    expect(prompt).toContain('grade them immediately in this same chat')
    expect(prompt).toContain('without asking for confirmation or any extra instructions')
  })

  it('returns the exam id and metadata', () => {
    const spec = getWeeklyExamSpec(4)
    expect(spec.id).toBe(weeklyExamId(4))
    expect(spec.id).toBe('week-4-exam')
    expect(spec.week).toBe(4)
    expect(spec.minutes).toBe(30)
    expect(spec.questions).toBe(16)
    expect(spec.prompt).toContain(weeks[3].theme)
  })
})

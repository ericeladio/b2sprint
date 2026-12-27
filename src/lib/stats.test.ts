import { describe, expect, it } from 'vitest'
import { createEmptyState, normalizeState } from './storage'
import { computeStats, evaluateBadges } from './stats'
import { weeklyExamId, weeklyExamMinutes } from './examPrompt'
import { countWords } from './words'

describe('countWords', () => {
  it('counts words separated by any whitespace', () => {
    expect(countWords('')).toBe(0)
    expect(countWords('   ')).toBe(0)
    expect(countWords('one two three')).toBe(3)
    expect(countWords('  one\ntwo\tthree  ')).toBe(3)
  })
})

describe('computeStats', () => {
  it('starts at zero with all badges locked', () => {
    const stats = computeStats(createEmptyState())
    expect(stats.percent).toBe(0)
    expect(stats.tasksDone).toBe(0)
    expect(stats.tasksTotal).toBeGreaterThan(0)
    expect(stats.minutesTotal).toBe(10 * 45 + 50 * 65)
    expect(stats.currentDay?.day.id).toBe('m1-w1-d1')
    expect(stats.badges.every((badge) => !badge.earned)).toBe(true)
  })

  it('counts optional reading minutes as studied without changing required completion', () => {
    const state = createEmptyState()
    state.completedTasks['m1-w3-d1-reading'] = true
    const stats = computeStats(state)
    const day = stats.days.find((item) => item.day.id === 'm1-w3-d1')
    expect(day?.tasksTotal).toBe(5)
    expect(day?.tasksDone).toBe(0)
    expect(day?.minutesTotal).toBe(65)
    expect(day?.optionalMinutesDone).toBe(20)
    expect(day?.minutesDone).toBe(20)
    expect(stats.tasksDone).toBe(0)
    expect(stats.minutesDone).toBe(20)
    expect(stats.optionalMinutesDone).toBe(20)
  })

  it('counts completed weekly exam minutes without changing required progress', () => {
    const state = createEmptyState()
    state.completedTasks[weeklyExamId(1)] = true
    const stats = computeStats(state)
    const week1 = stats.weeks[0]
    expect(week1.tasksDone).toBe(0)
    expect(week1.percent).toBe(0)
    expect(week1.minutesTotal).toBe(5 * 45)
    expect(week1.optionalMinutesDone).toBe(weeklyExamMinutes(1))
    expect(week1.minutesDone).toBe(weeklyExamMinutes(1))
    expect(stats.optionalMinutesDone).toBe(weeklyExamMinutes(1))
    expect(stats.minutesDone).toBe(weeklyExamMinutes(1))
    expect(stats.daysComplete).toBe(0)
  })

  it('tracks task completion, minutes and current day', () => {
    const state = createEmptyState()
    state.completedTasks['m1-w1-d1-t1'] = true
    state.completedTasks['m1-w1-d1-t2'] = true
    const stats = computeStats(state)
    expect(stats.tasksDone).toBe(2)
    expect(stats.minutesDone).toBe(40)
    expect(stats.daysStarted).toBe(1)
    expect(stats.daysComplete).toBe(0)
    expect(stats.currentDay?.day.id).toBe('m1-w1-d1')
    expect(stats.badges.find((badge) => badge.id === 'first-step')?.earned).toBe(true)
  })

  it('completes a week when all 16 tasks are ticked', () => {
    const state = createEmptyState()
    const week1 = computeStats(state).days.filter((day) => day.day.week === 1)
    for (const day of week1) {
      for (const task of day.day.tasks) state.completedTasks[task.id] = true
    }
    const stats = computeStats(state)
    expect(stats.weeks[0].tasksDone).toBe(16)
    expect(stats.weeks[0].percent).toBe(100)
    expect(stats.daysComplete).toBe(5)
    expect(stats.currentDay?.day.id).toBe('m1-w2-d1')
    expect(stats.badges.find((badge) => badge.id === 'full-week')?.earned).toBe(true)
  })

  it('counts writing words and submitted pieces', () => {
    const state = createEmptyState()
    const text = Array.from({ length: 150 }, (_, index) => `word${index}`).join(' ')
    state.writings['m1-w1-d5'] = { text, updatedAt: '2026-01-03T10:00:00.000Z' }
    state.completedTasks['m1-w1-d5-t2'] = true
    const stats = computeStats(state)
    expect(stats.totalWords).toBe(150)
    expect(stats.writingsDone).toBe(1)
    expect(stats.writingsTotal).toBe(12)
    expect(stats.days.find((day) => day.day.id === 'm1-w1-d5')?.writingWords).toBe(150)
  })

  it('tracks Month 2 days after Month 1 is finished', () => {
    const state = createEmptyState()
    const initial = computeStats(state)
    const month1Days = initial.days.filter((day) => day.day.week <= 4)
    for (const day of month1Days) {
      for (const task of day.day.tasks) state.completedTasks[task.id] = true
    }
    const stats = computeStats(state)
    expect(stats.daysComplete).toBe(20)
    expect(stats.currentDay?.day.id).toBe('m2-w5-d1')
    expect(stats.weeks).toHaveLength(12)
    expect(stats.weeks[4].week).toBe(5)
    expect(stats.badges.find((badge) => badge.id === 'month-master')?.earned).toBe(true)
    expect(stats.badges.find((badge) => badge.id === 'month2-master')?.earned).toBe(false)
  })

  it('tracks Month 3 days after Month 2 is finished', () => {
    const state = createEmptyState()
    const initial = computeStats(state)
    for (const day of initial.days.filter((item) => item.day.week <= 8)) {
      for (const task of day.day.tasks) state.completedTasks[task.id] = true
    }
    const stats = computeStats(state)
    expect(stats.daysComplete).toBe(40)
    expect(stats.currentDay?.day.id).toBe('m3-w9-d1')
    expect(stats.weeks).toHaveLength(12)
    expect(stats.weeks[8].week).toBe(9)
    expect(stats.badges.find((badge) => badge.id === 'month2-master')?.earned).toBe(true)
    expect(stats.badges.find((badge) => badge.id === 'month3-master')?.earned).toBe(false)
  })

  it('reports 100% after every task is completed', () => {
    const state = createEmptyState()
    const initial = computeStats(state)
    for (const day of initial.days) {
      for (const task of day.day.tasks) state.completedTasks[task.id] = true
    }
    const stats = computeStats(state)
    expect(stats.percent).toBe(100)
    expect(stats.daysComplete).toBe(60)
    expect(stats.currentDay).toBeNull()
    expect(stats.badges.find((badge) => badge.id === 'month-master')?.earned).toBe(true)
    expect(stats.badges.find((badge) => badge.id === 'month2-master')?.earned).toBe(true)
    expect(stats.badges.find((badge) => badge.id === 'month3-master')?.earned).toBe(true)
    expect(stats.badges.find((badge) => badge.id === 'grammar-pro')?.earned).toBe(true)
    expect(stats.badges.find((badge) => badge.id === 'grammar-guru')?.earned).toBe(true)
  })
})

describe('evaluateBadges', () => {
  const base = {
    tasksDone: 0,
    daysComplete: 0,
    weeksComplete: 0,
    writingsDone: 0,
    totalWords: 0,
    daysStarted: 0,
    grammarDaysComplete: 0,
  }

  it('requires 12 started days for the consistency badge', () => {
    expect(evaluateBadges({ ...base, daysStarted: 11 }).find((badge) => badge.id === 'consistent')?.earned).toBe(false)
    expect(
      evaluateBadges({ ...base, daysStarted: 12 }).find((badge) => badge.id === 'consistent')
        ?.earned,
    ).toBe(true)
  })

  it('unlocks grammar badges at 4 and 8 completed grammar lessons', () => {
    const four = evaluateBadges({ ...base, grammarDaysComplete: 4 })
    expect(four.find((badge) => badge.id === 'grammar-geek')?.earned).toBe(true)
    expect(four.find((badge) => badge.id === 'grammar-pro')?.earned).toBe(false)
    const eight = evaluateBadges({ ...base, grammarDaysComplete: 8 })
    expect(eight.find((badge) => badge.id === 'grammar-pro')?.earned).toBe(true)
  })

  it('unlocks the grammar guru badge at 12 completed grammar lessons', () => {
    expect(
      evaluateBadges({ ...base, grammarDaysComplete: 11 }).find((badge) => badge.id === 'grammar-guru')
        ?.earned,
    ).toBe(false)
    expect(
      evaluateBadges({ ...base, grammarDaysComplete: 12 }).find((badge) => badge.id === 'grammar-guru')
        ?.earned,
    ).toBe(true)
  })

  it('requires 20 days for the half marathon badge', () => {
    expect(evaluateBadges({ ...base, daysComplete: 19 }).find((badge) => badge.id === 'half-marathon')?.earned).toBe(false)
    expect(evaluateBadges({ ...base, daysComplete: 20 }).find((badge) => badge.id === 'half-marathon')?.earned).toBe(true)
  })
})

describe('normalizeState', () => {
  it('returns a clean empty state for garbage input', () => {
    const state = normalizeState('not an object')
    expect(state.completedTasks).toEqual({})
    expect(state.writings).toEqual({})
    expect(state.notes).toEqual({})
    expect(state.version).toBe(1)
  })

  it('keeps only valid completed tasks, writings and notes', () => {
    const state = normalizeState({
      version: 99,
      completedTasks: { a: true, b: false, c: 'yes' },
      writings: {
        d: { text: 'hello', updatedAt: '2026-01-01T00:00:00.000Z' },
        e: { nope: true },
        f: 'text',
      },
      notes: { g: 'nota', h: 42 },
    })
    expect(state.completedTasks).toEqual({ a: true })
    expect(Object.keys(state.writings)).toEqual(['d'])
    expect(state.notes).toEqual({ g: 'nota' })
    expect(state.version).toBe(1)
  })
})

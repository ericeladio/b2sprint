import { describe, expect, it } from 'vitest'
import { allDays, allTasks, finalCheckSteps, lockedMonths, month1, month2, month3, months, resourceGroups, writingDays } from './curriculum'

describe('Months 1–3 curriculum', () => {
  it('has 4 weeks with 5 days each per month', () => {
    for (const month of [month1, month2, month3]) {
      expect(month.weeks).toHaveLength(4)
      for (const week of month.weeks) {
        expect(week.days).toHaveLength(5)
      }
    }
    expect(months).toHaveLength(3)
    expect(allDays).toHaveLength(60)
  })

  it('numbers the weeks 1 to 12 in order', () => {
    const weekNumbers = months.flatMap((month) => month.weeks.map((week) => week.number))
    expect(weekNumbers).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12])
  })

  it('follows the Monday-to-Friday rhythm', () => {
    const expected = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']
    for (const month of months) {
      for (const week of month.weeks) {
        expect(week.days.map((day) => day.weekday)).toEqual(expected)
        expect(week.days.map((day) => day.skill)).toEqual([
          'grammar',
          'bbc',
          'listening',
          'reading',
          'writing',
        ])
      }
    }
  })

  it('gives 45 required minutes in Weeks 1–2 and 65 from Week 3', () => {
    for (const day of allDays) {
      const total = day.tasks
        .filter((task) => !task.optional)
        .reduce((sum, task) => sum + task.minutes, 0)
      expect(total, `${day.id} (${day.weekday})`).toBe(day.week >= 3 ? 65 : 45)
      expect(day.tasks.every((task) => task.minutes > 0)).toBe(true)
      const hasDailyPractice = day.tasks.some((task) =>
        task.id === `${day.id}-roleplay` || task.id === `${day.id}-anki`,
      )
      expect(hasDailyPractice, `${day.id} (${day.weekday})`).toBe(day.week >= 3)
    }
  })

  it('adds an optional 20-minute reading check every weekday from Week 3', () => {
    for (const day of allDays) {
      const reading = day.tasks.find((task) => task.id === `${day.id}-reading`)
      if (day.week < 3) {
        expect(reading, `${day.id} (${day.weekday})`).toBeUndefined()
      } else {
        expect(reading?.optional, `${day.id} (${day.weekday})`).toBe(true)
        expect(reading?.minutes, `${day.id} (${day.weekday})`).toBe(20)
      }
    }
  })

  it('adds Engoo Role-play and Anki checks every weekday from Week 3', () => {
    for (const day of allDays) {
      const rolePlay = day.tasks.find((task) => task.id === `${day.id}-roleplay`)
      const anki = day.tasks.find((task) => task.id === `${day.id}-anki`)
      if (day.week < 3) {
        expect(rolePlay, `${day.id} (${day.weekday})`).toBeUndefined()
        expect(anki, `${day.id} (${day.weekday})`).toBeUndefined()
      } else {
        expect(rolePlay?.minutes, `${day.id} (${day.weekday})`).toBe(10)
        expect(rolePlay?.links.map((link) => link.url)).toEqual([
          'https://engoo.com/app/role-play',
        ])
        expect(anki?.minutes, `${day.id} (${day.weekday})`).toBe(10)
      }
    }
  })

  it('has unique weekday ids and task ids', () => {
    const dayIds = allDays.map((day) => day.id)
    const taskIds = allTasks.map((task) => task.id)
    expect(new Set(dayIds).size).toBe(dayIds.length)
    expect(new Set(taskIds).size).toBe(taskIds.length)
    expect(dayIds[0]).toBe('m1-w1-d1')
    expect(dayIds.at(-1)).toBe('m3-w12-d5')
  })

  it('has at least one task per day and non-empty descriptions', () => {
    for (const day of allDays) {
      expect(day.tasks.length).toBeGreaterThanOrEqual(3)
      expect(day.title.trim().length).toBeGreaterThan(0)
      expect(day.summary.trim().length).toBeGreaterThan(0)
      for (const task of day.tasks) {
        expect(task.title.trim().length).toBeGreaterThan(0)
        expect(task.description.trim().length).toBeGreaterThan(0)
      }
    }
  })

  it('only uses https links with sensible hosts', () => {
    const allowedHosts = [
      'learnenglish.britishcouncil.org',
      'learnenglishteens.britishcouncil.org',
      'www.bbc.co.uk',
      'engoo.com',
      'www.britishcouncil.org.mx',
      'www.englishscore.com',
    ]
    const links = [
      ...allTasks.flatMap((task) => task.links),
      ...resourceGroups.flatMap((group) => group.items),
    ]
    expect(links.length).toBeGreaterThan(80)
    for (const link of links) {
      const url = new URL(link.url)
      expect(url.protocol).toBe('https:')
      expect(allowedHosts).toContain(url.hostname)
      expect(link.label.trim().length).toBeGreaterThan(0)
    }
  })

  it('provides a writing prompt every Friday', () => {
    expect(writingDays).toHaveLength(12)
    for (const day of writingDays) {
      expect(day.writing).toBeDefined()
      expect(day.writing?.minWords).toBe(140)
      expect(day.writing?.maxWords).toBe(190)
      expect(day.writing?.checklist.length).toBeGreaterThanOrEqual(4)
      expect(day.writing?.mustUse.length).toBeGreaterThanOrEqual(2)
    }
  })

  it('provides speaking prompts every Thursday', () => {
    const thursdays = allDays.filter((day) => day.weekday === 'Thursday')
    for (const day of thursdays) {
      expect(day.speakingPrompts?.length).toBeGreaterThanOrEqual(3)
    }
  })

  it('keeps only Week 13 locked', () => {
    expect(lockedMonths).toHaveLength(1)
    expect(lockedMonths.every((month) => month.locked)).toBe(true)
    expect(lockedMonths[0].title).toContain('Week 13')
    expect(month1.locked).toBe(false)
    expect(month2.locked).toBe(false)
    expect(month3.locked).toBe(false)
  })

  it('includes the British Council EnglishScore final assessment links', () => {
    const assessment = resourceGroups.find((group) => group.id === 'assessment')
    expect(assessment?.items.map((item) => item.url)).toEqual([
      'https://www.britishcouncil.org.mx/ingles/online/englishscore',
      'https://www.englishscore.com/',
    ])
    expect(finalCheckSteps.length).toBeGreaterThanOrEqual(3)
    expect(finalCheckSteps.every((step) => step.items.length > 0)).toBe(true)
  })
})

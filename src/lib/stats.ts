import { allDays, allTasks, months, writingDays } from '../data/curriculum'
import type { Day, ProgressState, Week } from '../types'
import { weeklyExamId, weeklyExamMinutes } from './examPrompt'
import { countWords } from './words'

export interface WeekStats {
  week: number
  theme: string
  tasksDone: number
  tasksTotal: number
  minutesDone: number
  minutesTotal: number
  optionalMinutesDone: number
  percent: number
  writingDone: number
  writingTotal: number
}

export interface DayStats {
  day: Day
  tasksDone: number
  tasksTotal: number
  minutesDone: number
  minutesTotal: number
  optionalMinutesDone: number
  complete: boolean
  writingWords: number
}

export interface Badge {
  id: string
  title: string
  description: string
  earned: boolean
}

export interface Stats {
  tasksDone: number
  tasksTotal: number
  minutesDone: number
  minutesTotal: number
  optionalMinutesDone: number
  percent: number
  daysComplete: number
  daysStarted: number
  daysTotal: number
  writingsDone: number
  writingsTotal: number
  totalWords: number
  weeks: WeekStats[]
  days: DayStats[]
  badges: Badge[]
  currentDay: DayStats | null
}

export interface BadgeInput {
  tasksDone: number
  daysComplete: number
  weeksComplete: number
  writingsDone: number
  totalWords: number
  daysStarted: number
  grammarDaysComplete: number
}

export function evaluateBadges(input: BadgeInput): Badge[] {
  return [
    {
      id: 'first-step',
      title: 'First step',
      description: 'Complete your first day’s task list.',
      earned: input.tasksDone >= 1,
    },
    {
      id: 'grammar-geek',
      title: 'Grammar geek',
      description: 'Finish four Monday grammar lessons.',
      earned: input.grammarDaysComplete >= 4,
    },
    {
      id: 'full-week',
      title: 'Full week',
      description: 'Complete every day of at least one week.',
      earned: input.weeksComplete >= 1,
    },
    {
      id: 'half-marathon',
      title: 'Half marathon',
      description: 'Complete 20 of the 60 planned days.',
      earned: input.daysComplete >= 20,
    },
    {
      id: 'writer',
      title: 'Writer',
      description: 'Save four 140–190 word pieces.',
      earned: input.writingsDone >= 4,
    },
    {
      id: 'wordsmith',
      title: 'Wordsmith',
      description: 'Write 600+ words across your pieces.',
      earned: input.totalWords >= 600,
    },
    {
      id: 'grammar-pro',
      title: 'Grammar pro',
      description: 'Finish all eight Monday grammar lessons.',
      earned: input.grammarDaysComplete >= 8,
    },
    {
      id: 'grammar-guru',
      title: 'Grammar guru',
      description: 'Finish all twelve Monday grammar lessons.',
      earned: input.grammarDaysComplete >= 12,
    },
    {
      id: 'month-master',
      title: 'Month 1 master',
      description: 'Finish all 20 days of Month 1.',
      earned: input.daysComplete >= 20,
    },
    {
      id: 'month2-master',
      title: 'Month 2 master',
      description: 'Finish all 20 days of Month 2.',
      earned: input.daysComplete >= 40,
    },
    {
      id: 'month3-master',
      title: 'Month 3 master',
      description: 'Finish all 20 days of Month 3.',
      earned: input.daysComplete >= 60,
    },
    {
      id: 'consistent',
      title: 'Consistent learner',
      description: 'Start at least 12 different days.',
      earned: input.daysStarted >= 12,
    },
  ]
}

function dayStats(day: Day, state: ProgressState): DayStats {
  const requiredTasks = day.tasks.filter((task) => !task.optional)
  const tasksTotal = requiredTasks.length
  const tasksDone = requiredTasks.filter((task) => state.completedTasks[task.id]).length
  const minutesTotal = requiredTasks.reduce((sum, task) => sum + task.minutes, 0)
  const optionalMinutesDone = day.tasks
    .filter((task) => task.optional && state.completedTasks[task.id])
    .reduce((sum, task) => sum + task.minutes, 0)
  const minutesDone =
    requiredTasks
      .filter((task) => state.completedTasks[task.id])
      .reduce((sum, task) => sum + task.minutes, 0) + optionalMinutesDone
  const writingWords = day.writing ? countWords(state.writings[day.id]?.text ?? '') : 0
  return {
    day,
    tasksDone,
    tasksTotal,
    minutesDone,
    minutesTotal,
    optionalMinutesDone,
    complete: tasksDone === tasksTotal,
    writingWords,
  }
}

function weekStats(week: Week, state: ProgressState): WeekStats {
  const days = week.days.map((day) => dayStats(day, state))
  const tasksTotal = days.reduce((sum, d) => sum + d.tasksTotal, 0)
  const tasksDone = days.reduce((sum, d) => sum + d.tasksDone, 0)
  const minutesTotal = days.reduce((sum, d) => sum + d.minutesTotal, 0)
  const examMinutes = state.completedTasks[weeklyExamId(week.number)]
    ? weeklyExamMinutes(week.number)
    : 0
  const optionalMinutesDone =
    days.reduce((sum, d) => sum + d.optionalMinutesDone, 0) + examMinutes
  const minutesDone = days.reduce((sum, d) => sum + d.minutesDone, 0) + examMinutes
  const writingTotal = week.days.filter((day) => day.writing).length
  const writingDone = week.days.filter(
    (day) => day.writing && state.completedTasks[`${day.id}-t2`],
  ).length
  return {
    week: week.number,
    theme: week.theme,
    tasksDone,
    tasksTotal,
    minutesDone,
    minutesTotal,
    optionalMinutesDone,
    percent: tasksTotal === 0 ? 0 : Math.round((tasksDone / tasksTotal) * 100),
    writingDone,
    writingTotal,
  }
}

export function computeStats(state: ProgressState): Stats {
  const days = allDays.map((day) => dayStats(day, state))
  const weeks = months.flatMap((month) => month.weeks).map((week) => weekStats(week, state))
  const tasksTotal = allTasks.filter((task) => !task.optional).length
  const tasksDone = days.reduce((sum, d) => sum + d.tasksDone, 0)
  const minutesTotal = days.reduce((sum, d) => sum + d.minutesTotal, 0)
  const minutesDone = weeks.reduce((sum, w) => sum + w.minutesDone, 0)
  const optionalMinutesDone = weeks.reduce((sum, w) => sum + w.optionalMinutesDone, 0)
  const daysComplete = days.filter((d) => d.complete).length
  const daysStarted = days.filter((d) => d.tasksDone > 0 || d.writingWords > 0).length
  const grammarDaysComplete = days.filter((d) => d.day.skill === 'grammar' && d.complete).length
  const totalWords = days.reduce((sum, d) => sum + d.writingWords, 0)
  const writingsDone = writingDays.filter((day) => state.completedTasks[`${day.id}-t2`]).length
  const weeksComplete = weeks.filter((w) => w.tasksDone === w.tasksTotal).length
  const currentDay = days.find((d) => !d.complete) ?? null
  return {
    tasksDone,
    tasksTotal,
    minutesDone,
    minutesTotal,
    optionalMinutesDone,
    percent: tasksTotal === 0 ? 0 : Math.round((tasksDone / tasksTotal) * 100),
    daysComplete,
    daysStarted,
    daysTotal: days.length,
    writingsDone,
    writingsTotal: writingDays.length,
    totalWords,
    weeks,
    days,
    badges: evaluateBadges({
      tasksDone,
      daysComplete,
      weeksComplete,
      writingsDone,
      totalWords,
      daysStarted,
      grammarDaysComplete,
    }),
    currentDay,
  }
}

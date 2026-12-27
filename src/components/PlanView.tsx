import { useEffect } from 'react'
import { CheckCircle2, Lock, Target } from 'lucide-react'
import { lockedMonths, months } from '../data/curriculum'
import type { ProgressState } from '../types'
import type { Stats } from '../lib/stats'
import { weeklyExamId } from '../lib/examPrompt'
import { DayCard } from './DayCard'
import { LockedMonth } from './LockedMonth'
import { WeeklyExamPrompt } from './WeeklyExamPrompt'

interface PlanViewProps {
  state: ProgressState
  stats: Stats
  focusDayId: string | null
  onToggleTask: (taskId: string) => void
  onWriting: (dayId: string, text: string) => void
  onNote: (dayId: string, note: string) => void
}

export function PlanView({
  state,
  stats,
  focusDayId,
  onToggleTask,
  onWriting,
  onNote,
}: PlanViewProps) {
  useEffect(() => {
    if (!focusDayId) return
    const target = document.getElementById(focusDayId)
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [focusDayId])

  return (
    <div className="page">
      <section className="page-hero">
        <div className="page-hero__text">
          <h1 className="page-hero__title">Your 12-week B2 study plan</h1>
          <p className="page-hero__sub">
            Months 1–3 unlocked · 12 weeks · 60 lessons · Weeks 1–2: 45 min/day (no extras) · Weeks 3–12: 65 min/day (+10 Role-play, +10 Anki)
          </p>
        </div>
        <div className="page-hero__stats">
          <div className="hero-stat">
            <span className="hero-stat__value">
              {stats.daysComplete}/{stats.daysTotal}
            </span>
            <span className="hero-stat__label">days completed</span>
          </div>
          <div className="hero-stat">
            <span className="hero-stat__value">{stats.minutesDone}</span>
            <span className="hero-stat__label">minutes studied</span>
          </div>
          <div className="hero-stat">
            <span className="hero-stat__value">{stats.percent}%</span>
            <span className="hero-stat__label">total progress</span>
          </div>
        </div>
      </section>

      <section className="plan-note">
        <Target size={18} aria-hidden="true" />
        <p>
          Weeks 1–2 are 45 minutes a day with no extra tasks: grammar on Monday, BBC video on
          Tuesday, listening on Wednesday, reading and speaking on Thursday, writing on Friday.
          Weeks 3–12 are 65 minutes a day: the same 45-minute lesson plus 10 minutes for an Engoo
          Role-play you choose and 10 minutes for an Anki review of earlier topics. You can also
          log an optional 20-minute daily reading and take an optional cumulative AI exam at the end
          of each week. Their minutes count in “minutes studied”, but they do not count towards the
          required 65 minutes or block your progress. Tick each task as you finish it — your
          progress, writings and notes are saved in this browser.
        </p>
      </section>

      {months.map((month) => (
        <div key={month.number} className="month-block">
          <header className="month-head">
            <h2 className="month-head__title">{month.title}</h2>
            <p className="month-head__sub">
              {month.subtitle} · {month.cefr}
            </p>
          </header>

          {month.weeks.map((week) => {
            const weekStat = stats.weeks.find((item) => item.week === week.number)
            const examId = weeklyExamId(week.number)
            return (
              <section
                key={week.number}
                className="week"
                aria-labelledby={`week-${week.number}-title`}
              >
                <header className="week__head">
                  <div className="week__title-wrap">
                    <h3 id={`week-${week.number}-title`} className="week__title">
                      {week.theme}
                    </h3>
                    <p className="week__grammar">
                      <span className="week__number">Week {week.number}</span>
                      {week.grammarFocus}
                    </p>
                  </div>
                  <div className="week__progress">
                    <div className="week__progress-top">
                      <span>
                        {weekStat?.tasksDone ?? 0}/{weekStat?.tasksTotal ?? 0} tasks
                      </span>
                      <span>{weekStat?.percent ?? 0}%</span>
                    </div>
                    <div className="progress-bar" aria-hidden="true">
                      <span
                        className="progress-bar__fill"
                        style={{ width: `${weekStat?.percent ?? 0}%` }}
                      />
                    </div>
                  </div>
                </header>
                {week.objectives.length > 0 ? (
                  <ul className="week__objectives">
                    {week.objectives.map((objective) => (
                      <li key={objective}>
                        <CheckCircle2 size={15} aria-hidden="true" /> {objective}
                      </li>
                    ))}
                  </ul>
                ) : null}
                <div className="week__days">
                  {week.days.map((day) => (
                    <DayCard
                      key={day.id}
                      day={day}
                      state={state}
                      onToggleTask={onToggleTask}
                      onWriting={onWriting}
                      onNote={onNote}
                      focused={focusDayId === day.id}
                      defaultOpen={Boolean(focusDayId && day.id === focusDayId)}
                    />
                  ))}
                </div>
                <WeeklyExamPrompt
                  weekNumber={week.number}
                  done={Boolean(state.completedTasks[examId])}
                  onToggleExam={() => onToggleTask(examId)}
                />
              </section>
            )
          })}
        </div>
      ))}

      <section className="plan-locked" aria-labelledby="next-months-title">
        <div className="section-heading">
          <div>
            <h2 id="next-months-title" className="section-heading__title">
              <Lock size={18} aria-hidden="true" /> Next up
            </h2>
            <p className="section-heading__sub">
              Week 13 is your final check — British Council EnglishScore, booked through the British Council México page.
            </p>
          </div>
        </div>
        <div className="locked-grid">
          {lockedMonths.map((month) => (
            <LockedMonth key={month.number} month={month} />
          ))}
        </div>
      </section>
    </div>
  )
}

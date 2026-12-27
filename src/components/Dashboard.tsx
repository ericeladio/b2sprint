import {
  ArrowRight,
  BookOpen,
  Clock,
  FileText,
  Flame,
  ListChecks,
  PlayCircle,
} from 'lucide-react'
import type { Stats } from '../lib/stats'
import { months } from '../data/curriculum'
import type { ViewId } from '../types'
import { SKILL_META } from '../lib/skills'
import { Heatmap } from './Heatmap'
import { BadgeGrid } from './BadgeGrid'

interface DashboardProps {
  stats: Stats
  onNavigate: (view: ViewId) => void
  onContinue: (dayId: string) => void
}

export function Dashboard({ stats, onNavigate, onContinue }: DashboardProps) {
  const current = stats.currentDay
  const nextWeek = current?.day.week ?? 1
  const weekStat = stats.weeks.find((week) => week.week === nextWeek) ?? stats.weeks[0]
  const allDone = stats.daysComplete === stats.daysTotal
  const allWeeks = months.flatMap((month) => month.weeks)
  const activeMonth =
    months.find((month) => month.weeks.some((week) => week.number === nextWeek)) ??
    months[months.length - 1]

  return (
    <div className="page">
      <section className="hero">
        <div className="hero__art" aria-hidden="true">
          <span className="hero__art-disc" />
          <span className="hero__art-dots" />
          <span className="hero__art-dot" />
        </div>
        <div className="hero__main">
          <h1 className="hero__title">
            {stats.tasksDone === 0
              ? 'Start your B2 journey today'
              : allDone
                ? 'You finished the 12-week plan'
                : 'Continue your online learning'}
          </h1>
          <p className="hero__sub">
            {allDone
              ? 'You finished all 60 lessons of Months 1–3. Next: take your final check in Week 13 — British Council EnglishScore.'
              : 'Your 12-week B2 plan combines British Council lessons, BBC Upper-Intermediate videos and real articles. Keep the streak alive.'}
          </p>

          {current ? (
            <div className="hero__continue">
              <div className="hero__continue-text">
                <span className="hero__continue-label">
                  {stats.tasksDone === 0 ? 'First lesson' : `Week ${current.day.week} · ${current.day.weekday}`}
                </span>
                <strong className="hero__continue-title">
                  {SKILL_META[current.day.skill].label} — {current.day.summary}
                </strong>
                <span className="hero__continue-meta">
                  {current.tasksTotal - current.tasksDone} tasks left ·{' '}
                  {Math.max(
                    0,
                    current.minutesTotal - (current.minutesDone - current.optionalMinutesDone),
                  )}{' '}
                  required min
                </span>
              </div>
              <button
                type="button"
                className="btn btn--accent"
                onClick={() => onContinue(current.day.id)}
              >
                <PlayCircle size={18} aria-hidden="true" />
                {current.tasksDone === 0 ? 'Start lesson' : 'Continue lesson'}
              </button>
            </div>
          ) : (
            <div className="hero__continue">
              <div className="hero__continue-text">
                <span className="hero__continue-label">Months 1–3 complete</span>
                <strong className="hero__continue-title">Ready for Week 13 · Final assessment</strong>
                <span className="hero__continue-meta">
                  Take the British Council EnglishScore test to confirm your B2 level.
                </span>
              </div>
              <button type="button" className="btn btn--accent" onClick={() => onNavigate('resources')}>
                <FileText size={18} aria-hidden="true" /> Open final assessment
              </button>
            </div>
          )}
        </div>

        <aside className="hero__panel" aria-label="Current week progress">
          <span className="hero__panel-label">
            {allDone ? 'Plan complete' : `Month ${activeMonth.number} · ${activeMonth.cefr}`}
          </span>
          <strong className="hero__panel-week">
            {current ? `Week ${Math.min(nextWeek, stats.weeks.length)}` : 'Week 13'}
          </strong>
          <span className="hero__panel-theme">
            {current
              ? weekStat?.theme
              : 'Final check · British Council EnglishScore'}
          </span>
          <div className="hero__panel-bar" aria-hidden="true">
            <span style={{ width: `${current ? weekStat?.percent ?? 0 : 100}%` }} />
          </div>
          <span className="hero__panel-meta">
            {current
              ? `${weekStat?.minutesDone ?? 0} min studied this week · ${weekStat?.minutesTotal ?? 0} required`
              : 'All 12 weeks done'}
          </span>
          <span className="hero__panel-total">
            {stats.tasksDone} of {stats.tasksTotal} tasks done overall · {stats.percent}%
          </span>
        </aside>
      </section>

      <section className="stat-grid" aria-label="Plan statistics">
        <div className="stat-card">
          <span className="stat-card__icon stat-card__icon--purple" aria-hidden="true">
            <ListChecks size={20} />
          </span>
          <span className="stat-card__value">{stats.tasksDone}</span>
          <span className="stat-card__label">Tasks completed</span>
          <span className="stat-card__hint">of {stats.tasksTotal} total</span>
        </div>
        <div className="stat-card">
          <span className="stat-card__icon stat-card__icon--sky" aria-hidden="true">
            <Clock size={20} />
          </span>
          <span className="stat-card__value">{stats.minutesDone}</span>
          <span className="stat-card__label">Minutes studied</span>
          <span className="stat-card__hint">
            of {stats.minutesTotal} required
            {stats.optionalMinutesDone > 0 ? ` · incl. ${stats.optionalMinutesDone} optional` : ''}
          </span>
        </div>
        <div className="stat-card">
          <span className="stat-card__icon stat-card__icon--green" aria-hidden="true">
            <BookOpen size={20} />
          </span>
          <span className="stat-card__value">
            {stats.daysComplete}
            <span className="stat-card__value-small">/{stats.daysTotal}</span>
          </span>
          <span className="stat-card__label">Days completed</span>
          <span className="stat-card__hint">{stats.weeks.filter((w) => w.percent === 100).length} weeks finished</span>
        </div>
        <div className="stat-card">
          <span className="stat-card__icon stat-card__icon--amber" aria-hidden="true">
            <FileText size={20} />
          </span>
          <span className="stat-card__value">{stats.writingsDone}</span>
          <span className="stat-card__label">Pieces of writing</span>
          <span className="stat-card__hint">{stats.totalWords} words written</span>
        </div>
      </section>

      <div className="dash-grid">
        <section className="card" aria-labelledby="weeks-title">
          <div className="section-heading">
            <div>
              <h2 id="weeks-title" className="section-heading__title">
                Your twelve weeks
              </h2>
              <p className="section-heading__sub">
                Months 1–3 · a fixed weekly rhythm, Monday to Friday
              </p>
            </div>
            <button type="button" className="btn btn--ghost" onClick={() => onNavigate('plan')}>
              Open plan <ArrowRight size={16} aria-hidden="true" />
            </button>
          </div>
          <ul className="week-list">
            {stats.weeks.map((week) => (
              <li key={week.week} className="week-list__item">
                <div className="week-list__head">
                  <span className="week-list__badge">W{week.week}</span>
                  <div className="week-list__text">
                    <strong>{week.theme}</strong>
                    <span>
                      {allWeeks.find((w) => w.number === week.week)?.grammarFocus}
                    </span>
                  </div>
                  <span className="week-list__percent">{week.percent}%</span>
                </div>
                <div className="progress-bar" aria-hidden="true">
                  <span className="progress-bar__fill" style={{ width: `${week.percent}%` }} />
                </div>
              </li>
            ))}
          </ul>
          <div className="today-cta">
            <span className="today-cta__icon" aria-hidden="true">
              <Flame size={20} />
            </span>
            <div className="today-cta__text">
              <strong>Weekly rhythm</strong>
              <span>
                Mon grammar · Tue BBC · Wed listening · Thu reading + speaking · Fri writing
              </span>
            </div>
          </div>
        </section>

        <div className="dash-grid__side">
          <section className="card" aria-labelledby="activity-title">
            <div className="section-heading">
              <div>
                <h2 id="activity-title" className="section-heading__title">
                  Your activity
                </h2>
                <p className="section-heading__sub">
                  {weekStat?.minutesDone ?? 0} minutes studied in Week {weekStat?.week ?? 1}
                </p>
              </div>
            </div>
            <Heatmap days={stats.days} />
          </section>
          <BadgeGrid badges={stats.badges} />
        </div>
      </div>
    </div>
  )
}

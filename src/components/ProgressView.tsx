import { useRef, useState } from 'react'
import {
  Download,
  FileText,
  RotateCcw,
  Upload,
} from 'lucide-react'
import { writingDays } from '../data/curriculum'
import type { ProgressState } from '../types'
import type { Stats } from '../lib/stats'
import { countWords } from '../lib/words'
import { BadgeGrid } from './BadgeGrid'

interface ProgressViewProps {
  state: ProgressState
  stats: Stats
  onExport: () => void
  onImport: (data: unknown) => void
  onReset: () => void
}

export function ProgressView({ state, stats, onExport, onImport, onReset }: ProgressViewProps) {
  const fileRef = useRef<HTMLInputElement>(null)
  const [message, setMessage] = useState<string | null>(null)

  const handleFile = (file: File | undefined) => {
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      try {
        const parsed: unknown = JSON.parse(String(reader.result))
        onImport(parsed)
        setMessage(`Imported progress from ${file.name}.`)
      } catch {
        setMessage('That file is not valid JSON. Your current progress was not changed.')
      }
    }
    reader.readAsText(file)
  }

  const handleReset = () => {
    if (window.confirm('Reset all progress, writings and notes? This cannot be undone.')) {
      onReset()
      setMessage('Progress reset. You are back to Week 1, Day 1.')
    }
  }

  return (
    <div className="page">
      <section className="page-hero">
        <div className="page-hero__text">
          <h1 className="page-hero__title">Your B2 Sprint progress</h1>
          <p className="page-hero__sub">
            Everything is stored locally in this browser. Export a JSON backup to keep it safe or move
            it to another device.
          </p>
        </div>
        <div className="page-hero__stats">
          <div className="hero-stat">
            <span className="hero-stat__value">{stats.percent}%</span>
            <span className="hero-stat__label">plan complete</span>
          </div>
          <div className="hero-stat">
            <span className="hero-stat__value">
              {stats.daysComplete}/{stats.daysTotal}
            </span>
            <span className="hero-stat__label">days completed</span>
          </div>
        </div>
      </section>

      <section className="stat-grid" aria-label="Progress statistics">
        <div className="stat-card">
          <span className="stat-card__value">
            {stats.minutesDone}
            <span className="stat-card__value-small">/{stats.minutesTotal}</span>
          </span>
          <span className="stat-card__label">Minutes studied</span>
          <span className="stat-card__hint">
            {stats.tasksDone} tasks completed
            {stats.optionalMinutesDone > 0 ? ` · incl. ${stats.optionalMinutesDone} optional min` : ''}
          </span>
        </div>
        <div className="stat-card">
          <span className="stat-card__value">
            {stats.daysComplete}
            <span className="stat-card__value-small">/{stats.daysTotal}</span>
          </span>
          <span className="stat-card__label">Days completed</span>
          <span className="stat-card__hint">{stats.daysStarted} days started</span>
        </div>
        <div className="stat-card">
          <span className="stat-card__value">
            {stats.writingsDone}
            <span className="stat-card__value-small">/{stats.writingsTotal}</span>
          </span>
          <span className="stat-card__label">Writings submitted</span>
          <span className="stat-card__hint">{stats.totalWords} words in total</span>
        </div>
        <div className="stat-card">
          <span className="stat-card__value">
            {stats.weeks.filter((week) => week.percent === 100).length}
            <span className="stat-card__value-small">/{stats.weeks.length}</span>
          </span>
          <span className="stat-card__label">Weeks finished</span>
          <span className="stat-card__hint">
            Started {new Date(state.startDate).toLocaleDateString()}
          </span>
        </div>
      </section>

      <div className="progress-grid">
        <section className="card" aria-labelledby="week-breakdown-title">
          <div className="section-heading">
            <div>
              <h2 id="week-breakdown-title" className="section-heading__title">
                Week by week
              </h2>
              <p className="section-heading__sub">Tasks, minutes and writing per week</p>
            </div>
          </div>
          <ul className="week-table">
            {stats.weeks.map((week) => (
              <li key={week.week} className="week-table__row">
                <div className="week-table__main">
                  <strong>
                    Week {week.week} · {week.theme}
                  </strong>
                  <span>
                    {week.tasksDone}/{week.tasksTotal} tasks · {week.minutesDone}/
                    {week.minutesTotal} min
                    {week.optionalMinutesDone > 0
                      ? ` (incl. ${week.optionalMinutesDone} optional)`
                      : ''}{' '}
                    · writing {week.writingDone}/{week.writingTotal}
                  </span>
                </div>
                <div className="week-table__bar">
                  <div className="progress-bar" aria-hidden="true">
                    <span className="progress-bar__fill" style={{ width: `${week.percent}%` }} />
                  </div>
                  <span className="week-table__percent">{week.percent}%</span>
                </div>
              </li>
            ))}
          </ul>

          <section className="writing-log" aria-labelledby="writing-log-title">
            <h3 id="writing-log-title" className="writing-log__title">
              <FileText size={17} aria-hidden="true" /> Your writing
            </h3>
            <ul className="writing-log__list">
              {writingDays.map((day) => {
                const entry = state.writings[day.id]
                const words = countWords(entry?.text ?? '')
                const submitted = Boolean(state.completedTasks[`${day.id}-t2`])
                const range = day.writing
                  ? `${day.writing.minWords}–${day.writing.maxWords}`
                  : ''
                return (
                  <li key={day.id} className="writing-log__item">
                    <div className="writing-log__head">
                      <strong>{day.writing?.title}</strong>
                      <span className={`pill${submitted ? ' pill--done' : ''}`}>
                        {submitted ? 'Done' : words > 0 ? 'Draft' : 'Not started'}
                      </span>
                    </div>
                    <p className="writing-log__meta">
                      Week {day.week} · {words} words (target {range})
                      {entry ? ` · updated ${new Date(entry.updatedAt).toLocaleString()}` : ''}
                    </p>
                    {entry?.text ? (
                      <p className="writing-log__excerpt">
                        {entry.text.length > 220 ? `${entry.text.slice(0, 220).trim()}…` : entry.text}
                      </p>
                    ) : null}
                  </li>
                )
              })}
            </ul>
          </section>
        </section>

        <div className="progress-grid__side">
          <BadgeGrid badges={stats.badges} />

          <section className="card" aria-labelledby="data-title">
            <div className="section-heading">
              <div>
                <h2 id="data-title" className="section-heading__title">
                  Backup & data
                </h2>
                <p className="section-heading__sub">Export, import or reset your progress</p>
              </div>
            </div>
            <div className="data-actions">
              <button type="button" className="btn btn--primary" onClick={onExport}>
                <Download size={16} aria-hidden="true" /> Export JSON
              </button>
              <button
                type="button"
                className="btn btn--outline"
                onClick={() => fileRef.current?.click()}
              >
                <Upload size={16} aria-hidden="true" /> Import JSON
              </button>
              <input
                ref={fileRef}
                type="file"
                accept="application/json,.json"
                className="sr-only"
                aria-label="Import progress JSON file"
                onChange={(event) => {
                  handleFile(event.target.files?.[0])
                  event.target.value = ''
                }}
              />
              <button type="button" className="btn btn--danger" onClick={handleReset}>
                <RotateCcw size={16} aria-hidden="true" /> Reset progress
              </button>
            </div>
            {message ? (
              <p className="data-message" role="status">
                {message}
              </p>
            ) : null}
            <p className="data-note">
              Progress is saved under the key <code>b2-sprint-progress-v1</code> in localStorage.
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}

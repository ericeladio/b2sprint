import { useState } from 'react'
import { Check, ChevronDown, Clock, ExternalLink, MessageCircle } from 'lucide-react'
import type { Day, ProgressState, Task } from '../types'
import { WritingEditor } from './WritingEditor'
import { SKILL_META } from '../lib/skills'
import { countWords } from '../lib/words'

interface DayCardProps {
  day: Day
  state: ProgressState
  onToggleTask: (taskId: string) => void
  onWriting: (dayId: string, text: string) => void
  onNote: (dayId: string, note: string) => void
  defaultOpen?: boolean
  focused?: boolean
}

function TaskRow({
  task,
  done,
  onToggle,
}: {
  task: Task
  done: boolean
  onToggle: () => void
}) {
  return (
    <li className={`task${done ? ' is-done' : ''}${task.optional ? ' is-optional' : ''}`}>
      <button
        type="button"
        role="checkbox"
        aria-checked={done}
        className="task__check"
        onClick={onToggle}
        aria-label={`${done ? 'Mark as not done' : 'Mark as done'}: ${task.title}`}
      >
        {done ? <Check size={15} strokeWidth={3} aria-hidden="true" /> : null}
      </button>
      <div className="task__body">
        <div className="task__top">
          <h5 className="task__title">{task.title}</h5>
          <span className="task__minutes">
            <Clock size={13} aria-hidden="true" /> {task.minutes} min{task.optional ? ' · optional' : ''}
          </span>
        </div>
        <p className="task__desc">{task.description}</p>
        {task.tip ? <p className="task__tip">Tip: {task.tip}</p> : null}
        {task.links.length > 0 ? (
          <div className="task__links">
            {task.links.map((link) => (
              <a
                key={link.url}
                className="task__link"
                href={link.url}
                target="_blank"
                rel="noreferrer noopener"
              >
                {link.label}
                <ExternalLink size={13} aria-hidden="true" />
              </a>
            ))}
          </div>
        ) : null}
      </div>
    </li>
  )
}

export function DayCard({
  day,
  state,
  onToggleTask,
  onWriting,
  onNote,
  defaultOpen = false,
  focused = false,
}: DayCardProps) {
  const [open, setOpen] = useState(defaultOpen)
  const meta = SKILL_META[day.skill]
  const Icon = meta.icon
  const requiredTasks = day.tasks.filter((task) => !task.optional)
  const tasksDone = requiredTasks.filter((task) => state.completedTasks[task.id]).length
  const complete = tasksDone === requiredTasks.length
  const totalMinutes = requiredTasks.reduce((sum, task) => sum + task.minutes, 0)
  const writingText = state.writings[day.id]?.text ?? ''
  const words = countWords(writingText)
  const panelId = `day-panel-${day.id}`

  return (
    <article
      id={day.id}
      className={`day-card${complete ? ' is-complete' : ''}${focused ? ' is-focused' : ''}`}
    >
      <button
        type="button"
        className="day-card__head"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((prev) => !prev)}
      >
        <span className={`day-card__badge day-card__badge--${day.skill}`} aria-hidden="true">
          <Icon size={18} />
        </span>
        <span className="day-card__heading">
          <span className="day-card__eyebrow">
            {day.weekday} · {meta.label} · {totalMinutes} min
          </span>
          <span className="day-card__title">{day.title}</span>
          <span className="day-card__summary">{day.summary}</span>
        </span>
        <span className="day-card__aside">
          <span className={`pill${complete ? ' pill--done' : ''}`}>
            {complete ? 'Done' : `${tasksDone}/${requiredTasks.length}`}
          </span>
          <ChevronDown
            size={20}
            className={`day-card__chevron${open ? ' is-open' : ''}`}
            aria-hidden="true"
          />
        </span>
      </button>

      {open ? (
        <div className="day-card__panel" id={panelId}>
          <ol className="task-list">
            {day.tasks.map((task) => (
              <TaskRow
                key={task.id}
                task={task}
                done={Boolean(state.completedTasks[task.id])}
                onToggle={() => onToggleTask(task.id)}
              />
            ))}
          </ol>

          {day.speakingPrompts ? (
            <section className="speaking" aria-label="Speaking prompts">
              <h4 className="speaking__title">
                <MessageCircle size={17} aria-hidden="true" /> Speak it out loud
              </h4>
              <ul className="speaking__list">
                {day.speakingPrompts.map((prompt) => (
                  <li key={prompt}>{prompt}</li>
                ))}
              </ul>
            </section>
          ) : null}

          {day.writing ? (
            <WritingEditor
              prompt={day.writing}
              entry={state.writings[day.id]}
              onChange={(text) => onWriting(day.id, text)}
            />
          ) : null}

          <div className="notes">
            <label className="notes__label" htmlFor={`notes-${day.id}`}>
              Notes & new vocabulary
            </label>
            <textarea
              id={`notes-${day.id}`}
              className="notes__input"
              rows={3}
              placeholder="Words, doubts, questions for your next lesson…"
              value={state.notes[day.id] ?? ''}
              onChange={(event) => onNote(day.id, event.target.value)}
            />
            {day.writing ? (
              <p className="notes__hint">
                Writing progress: {words} words saved · last edited{' '}
                {state.writings[day.id]?.updatedAt
                  ? new Date(state.writings[day.id].updatedAt).toLocaleString()
                  : 'never'}
              </p>
            ) : null}
          </div>
        </div>
      ) : null}
    </article>
  )
}

import { useState } from 'react'
import { Check, Copy, Sparkles } from 'lucide-react'
import { getWeeklyExamSpec } from '../lib/examPrompt'

interface WeeklyExamPromptProps {
  weekNumber: number
  done: boolean
  onToggleExam: () => void
}

async function copyToClipboard(text: string): Promise<void> {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text)
    return
  }
  const textarea = document.createElement('textarea')
  textarea.value = text
  textarea.setAttribute('readonly', '')
  textarea.style.position = 'fixed'
  textarea.style.opacity = '0'
  document.body.appendChild(textarea)
  textarea.select()
  const ok = document.execCommand('copy')
  textarea.remove()
  if (!ok) throw new Error('Copy failed')
}

export function WeeklyExamPrompt({ weekNumber, done, onToggleExam }: WeeklyExamPromptProps) {
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'error'>('idle')
  const spec = getWeeklyExamSpec(weekNumber)
  const weekRange = weekNumber === 1 ? 'Week 1' : `Weeks 1–${weekNumber}`

  const handleCopy = async () => {
    try {
      await copyToClipboard(spec.prompt)
      setCopyState('copied')
    } catch {
      setCopyState('error')
    }
  }

  return (
    <section
      className={`weekly-exam${done ? ' is-done' : ''}`}
      aria-label={`Optional cumulative AI exam for Week ${weekNumber}`}
    >
      <div className="weekly-exam__head">
        <h4 className="weekly-exam__title">
          <Sparkles size={16} aria-hidden="true" /> Cumulative AI exam · {weekRange}
        </h4>
        <span className="chip chip--soft">Optional</span>
      </div>
      <p className="weekly-exam__desc">
        Copy a ready-to-use prompt for your AI chat: a {spec.minutes}-minute multiple-choice B2
        exam with {spec.questions} questions from {weekRange}, graded in the same chat.
      </p>
      <div className="weekly-exam__actions">
        <button type="button" className="btn btn--outline" onClick={handleCopy}>
          <Copy size={16} aria-hidden="true" /> {copyState === 'copied' ? 'Prompt copied' : 'Copy exam prompt'}
        </button>
        <button
          type="button"
          role="checkbox"
          aria-checked={done}
          className={`weekly-exam__check${done ? ' is-done' : ''}`}
          onClick={onToggleExam}
          aria-label={`${done ? 'Mark as not done' : 'Mark as done'}: Week ${weekNumber} exam (${spec.minutes} min)`}
        >
          <span className="weekly-exam__box" aria-hidden="true">
            {done ? <Check size={13} strokeWidth={3} /> : null}
          </span>
          <span>Exam done · +{spec.minutes} min</span>
        </button>
      </div>
      {copyState === 'copied' ? (
        <p className="weekly-exam__status" role="status">
          Copied — paste it into your AI chat.
        </p>
      ) : null}
      {copyState === 'error' ? (
        <p className="weekly-exam__status weekly-exam__status--error" role="status">
          Could not copy. Check your browser clipboard permissions.
        </p>
      ) : null}
    </section>
  )
}

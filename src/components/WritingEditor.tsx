import { useState } from 'react'
import { CheckCircle2, Circle, PenLine } from 'lucide-react'
import type { WritingEntry, WritingPrompt } from '../types'
import { countWords } from '../lib/words'

interface WritingEditorProps {
  prompt: WritingPrompt
  entry?: WritingEntry
  onChange: (text: string) => void
}

export function WritingEditor({ prompt, entry, onChange }: WritingEditorProps) {
  const [checked, setChecked] = useState<number[]>([])
  const text = entry?.text ?? ''
  const words = countWords(text)
  const inRange = words >= prompt.minWords && words <= prompt.maxWords
  const progress = Math.min(100, Math.round((words / prompt.maxWords) * 100))

  const toggle = (index: number) => {
    setChecked((prev) =>
      prev.includes(index) ? prev.filter((item) => item !== index) : [...prev, index],
    )
  }

  return (
    <section className="writing" aria-label="Writing editor">
      <header className="writing__head">
        <span className="writing__icon" aria-hidden="true">
          <PenLine size={18} />
        </span>
        <div>
          <h4 className="writing__title">{prompt.title}</h4>
          <p className="writing__brief">{prompt.brief}</p>
        </div>
      </header>

      <div className="writing__must">
        <span className="writing__must-label">Must include:</span>
        {prompt.mustUse.map((item) => (
          <span key={item} className="chip chip--soft">
            {item}
          </span>
        ))}
      </div>

      <label className="sr-only" htmlFor={`editor-${prompt.title.replace(/\W+/g, '-').toLowerCase()}`}>
        Your writing
      </label>
      <textarea
        id={`editor-${prompt.title.replace(/\W+/g, '-').toLowerCase()}`}
        className="writing__textarea"
        placeholder="Start writing here… your text is saved automatically in this browser."
        value={text}
        rows={10}
        onChange={(event) => onChange(event.target.value)}
      />

      <div className="writing__meta">
        <div className="writing__count" aria-live="polite">
          <strong>{words}</strong> / {prompt.minWords}–{prompt.maxWords} words
          <span className={`writing__status${inRange ? ' is-ok' : ''}`}>
            {inRange
              ? 'Target reached'
              : words === 0
                ? 'Not started'
                : words < prompt.minWords
                  ? `${prompt.minWords - words} words to go`
                  : `${words - prompt.maxWords} words over`}
          </span>
        </div>
        <div className="writing__bar" aria-hidden="true">
          <span
            className={`writing__bar-fill${inRange ? ' is-ok' : ''}`}
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <fieldset className="writing__checklist">
        <legend className="writing__legend">Self-check list</legend>
        {prompt.checklist.map((item, index) => {
          const isChecked = checked.includes(index)
          return (
            <label key={item} className={`checkline${isChecked ? ' is-checked' : ''}`}>
              <input
                type="checkbox"
                className="sr-only"
                checked={isChecked}
                onChange={() => toggle(index)}
              />
              <span className="checkline__mark" aria-hidden="true">
                {isChecked ? <CheckCircle2 size={18} /> : <Circle size={18} />}
              </span>
              <span>{item}</span>
            </label>
          )
        })}
      </fieldset>
    </section>
  )
}

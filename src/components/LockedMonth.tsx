import { Lock } from 'lucide-react'
import type { Month } from '../types'

interface LockedMonthProps {
  month: Month
}

export function LockedMonth({ month }: LockedMonthProps) {
  return (
    <article className="locked-month" aria-label={`${month.title} — locked`}>
      <div className="locked-month__icon" aria-hidden="true">
        <Lock size={22} />
      </div>
      <div className="locked-month__body">
        <span className="locked-month__eyebrow">
          {month.cefr === 'B2 check' ? 'Final check' : `Month ${month.number}`}
        </span>
        <h3 className="locked-month__title">{month.title}</h3>
        <p className="locked-month__sub">{month.subtitle}</p>
      </div>
      <span className="chip chip--locked">Locked</span>
    </article>
  )
}

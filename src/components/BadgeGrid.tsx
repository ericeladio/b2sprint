import { Award, Lock } from 'lucide-react'
import type { Badge } from '../lib/stats'

interface BadgeGridProps {
  badges: Badge[]
}

export function BadgeGrid({ badges }: BadgeGridProps) {
  const earned = badges.filter((badge) => badge.earned).length
  return (
    <section className="card badge-card" aria-labelledby="badges-title">
      <div className="section-heading">
        <div>
          <h2 id="badges-title" className="section-heading__title">
            Achievements
          </h2>
          <p className="section-heading__sub">
            {earned} of {badges.length} badges earned
          </p>
        </div>
      </div>
      <ul className="badge-grid">
        {badges.map((badge) => (
          <li
            key={badge.id}
            className={`badge${badge.earned ? ' is-earned' : ''}`}
            aria-label={`${badge.title}: ${badge.earned ? 'earned' : 'locked'}`}
          >
            <span className="badge__icon" aria-hidden="true">
              {badge.earned ? <Award size={20} /> : <Lock size={18} />}
            </span>
            <span className="badge__text">
              <span className="badge__title">{badge.title}</span>
              <span className="badge__desc">{badge.description}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  )
}

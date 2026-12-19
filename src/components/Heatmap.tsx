import type { DayStats } from '../lib/stats'

interface HeatmapProps {
  days: DayStats[]
}

function intensity(minutesDone: number, minutesTotal: number): number {
  if (minutesDone <= 0) return 0
  const ratio = minutesDone / minutesTotal
  if (ratio >= 1) return 4
  if (ratio >= 0.6) return 3
  if (ratio >= 0.3) return 2
  return 1
}

export function Heatmap({ days }: HeatmapProps) {
  return (
    <div className="heatmap">
      <div className="heatmap__grid">
        {days.map((item) => {
          const level = intensity(item.minutesDone, item.minutesTotal)
          const date = `W${item.day.week} · ${item.day.weekday.slice(0, 3)}`
          return (
            <div
              key={item.day.id}
              className={`heatmap__cell heatmap__cell--${level}`}
              title={`${date} · ${item.day.title} · ${item.minutesDone}/${item.minutesTotal} min`}
            >
              <span className="heatmap__week">W{item.day.week}</span>
              <span className="heatmap__dot" aria-hidden="true" />
              <span className="sr-only">
                {date}: {item.minutesDone} of {item.minutesTotal} minutes
              </span>
            </div>
          )
        })}
      </div>
      <div className="heatmap__legend" aria-hidden="true">
        <span>Less</span>
        {[0, 1, 2, 3, 4].map((level) => (
          <span key={level} className={`heatmap__swatch heatmap__cell--${level}`} />
        ))}
        <span>More</span>
      </div>
    </div>
  )
}

interface ProgressRingProps {
  percent: number
  size?: number
  stroke?: number
  label?: string
  sublabel?: string
  tone?: 'light' | 'dark'
}

export function ProgressRing({
  percent,
  size = 148,
  stroke = 12,
  label,
  sublabel,
  tone = 'dark',
}: ProgressRingProps) {
  const clamped = Math.max(0, Math.min(100, percent))
  const radius = (size - stroke) / 2
  const circumference = 2 * Math.PI * radius
  const offset = circumference * (1 - clamped / 100)
  return (
    <div
      className={`ring ring--${tone}`}
      style={{ width: size, height: size }}
      role="img"
      aria-label={`${label ?? 'Progress'}: ${clamped}%`}
    >
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <circle
          className="ring__track"
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          strokeWidth={stroke}
        />
        <circle
          className="ring__value"
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
      </svg>
      <div className="ring__center">
        <span className="ring__percent">{clamped}%</span>
        {label ? <span className="ring__label">{label}</span> : null}
        {sublabel ? <span className="ring__sublabel">{sublabel}</span> : null}
      </div>
    </div>
  )
}

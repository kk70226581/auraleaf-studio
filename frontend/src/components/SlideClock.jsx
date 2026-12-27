import { Pause, Play } from 'lucide-react'

export default function SlideClock({ timer, label }) {
  const Action = timer.paused ? Play : Pause
  return (
    <button
      className="study-clock"
      onClick={timer.toggle}
      title={(timer.paused ? 'Play ' : 'Pause ') + label}
      aria-label={(timer.paused ? 'Play ' : 'Pause ') + label}
    >
      <svg viewBox="0 0 44 44" aria-hidden="true">
        <circle cx="22" cy="22" r="20" />
        <circle
          ref={timer.ring}
          cx="22"
          cy="22"
          r="20"
          pathLength="100"
          strokeDasharray="100"
          strokeDashoffset="100"
        />
      </svg>
      <Action size={14} fill="currentColor" />
    </button>
  )
}

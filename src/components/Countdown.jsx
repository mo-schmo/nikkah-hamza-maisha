import { useEffect, useMemo, useState } from 'react'

const pad = (n) => String(n).padStart(2, '0')

const getRemaining = (target) => {
  const diff = Math.max(0, target - Date.now())
  const totalSeconds = Math.floor(diff / 1000)
  return {
    done: diff <= 0,
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
  }
}

/**
 * Live countdown to the Nikkah. Defaults to 2026-09-26 12:00 local time.
 * Ticks every second and settles at zero once the date is reached.
 */
export default function Countdown({
  target = new Date(2026, 8, 26, 12, 0, 0).getTime(),
  className = '',
}) {
  const targetTime = useMemo(
    () => (target instanceof Date ? target.getTime() : target),
    [target],
  )
  const [remaining, setRemaining] = useState(() => getRemaining(targetTime))

  useEffect(() => {
    setRemaining(getRemaining(targetTime))
    if (Date.now() >= targetTime) return undefined
    const id = window.setInterval(() => {
      const next = getRemaining(targetTime)
      setRemaining(next)
      if (next.done) window.clearInterval(id)
    }, 1000)
    return () => window.clearInterval(id)
  }, [targetTime])

  const units = [
    { label: 'Days', value: pad(remaining.days) },
    { label: 'Hours', value: pad(remaining.hours) },
    { label: 'Minutes', value: pad(remaining.minutes) },
    { label: 'Seconds', value: pad(remaining.seconds) },
  ]

  return (
    <div
      className={`countdown ${className}`.trim()}
      role="timer"
      aria-live="off"
      aria-label="Time remaining until the Nikkah"
    >
      {remaining.done ? (
        <p className="countdown__done font-script">The day is here</p>
      ) : (
        <ul className="countdown__grid">
          {units.map((unit) => (
            <li className="countdown__unit" key={unit.label}>
              <span className="countdown__value">{unit.value}</span>
              <span className="label-caps label-caps--sm countdown__label">
                {unit.label}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

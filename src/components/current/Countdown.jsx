import { Fragment, useEffect, useState } from 'react'
import { revathon3Countdown } from '../../data/revathon3Countdown.js'
import './Countdown.css'

const MS_PER_SECOND = 1000
const MS_PER_MINUTE = 60 * MS_PER_SECOND
const MS_PER_HOUR = 60 * MS_PER_MINUTE
const MS_PER_DAY = 24 * MS_PER_HOUR

function computeTimeRemaining(targetTimestamp, now = Date.now()) {
  const diff = Math.max(0, targetTimestamp - now)
  const days = Math.floor(diff / MS_PER_DAY)
  const hours = Math.floor((diff % MS_PER_DAY) / MS_PER_HOUR)
  const minutes = Math.floor((diff % MS_PER_HOUR) / MS_PER_MINUTE)
  const seconds = Math.floor((diff % MS_PER_MINUTE) / MS_PER_SECOND)

  return {
    totalMs: diff,
    isComplete: diff === 0,
    days,
    hours,
    minutes,
    seconds,
  }
}

function padUnit(value) {
  return String(value).padStart(2, '0')
}

function formatTargetSummary(isoString, isTentative) {
  const parsed = new Date(isoString)
  if (Number.isNaN(parsed.getTime())) return 'Date To Be Confirmed'

  const formatted = new Intl.DateTimeFormat('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    timeZone: 'Asia/Kolkata',
  }).format(parsed)

  return isTentative ? `Est. ${formatted} · Date TBC` : `${formatted} · 09:00 IST`
}

function UnitCard({ code, label, value, accent }) {
  const digits = padUnit(value).split('')

  return (
    <div className="revathon-countdown__unit" data-accent={accent}>
      <div className="revathon-countdown__frame">
        <span className="revathon-countdown__led" aria-hidden="true" />
        <span className="revathon-countdown__index" aria-hidden="true">
          {code}
        </span>

        <div className="revathon-countdown__value" aria-hidden="true">
          {digits.map((char, index) => (
            <span key={`${index}-${char}`} className="revathon-countdown__digit">
              {char}
            </span>
          ))}
        </div>

        <div className="revathon-countdown__label">{label}</div>
      </div>
    </div>
  )
}

function Separator() {
  return (
    <div className="revathon-countdown__sep" aria-hidden="true">
      <span />
      <span />
    </div>
  )
}

export default function Countdown({
  id = 'countdown',
  targetDate = revathon3Countdown.targetDate,
  isTentative = revathon3Countdown.isTentative,
  eyebrow = revathon3Countdown.eyebrow,
  headingLead = revathon3Countdown.headingLead,
  headingAccent = revathon3Countdown.headingAccent,
  statusPending = revathon3Countdown.statusPending,
  statusLive = revathon3Countdown.statusLive,
  location = revathon3Countdown.location,
}) {
  const parsedTimestamp = Date.parse(targetDate)
  const targetTimestamp = Number.isNaN(parsedTimestamp) ? 0 : parsedTimestamp

  const [timeLeft, setTimeLeft] = useState(() =>
    computeTimeRemaining(targetTimestamp),
  )

  useEffect(() => {
    let timeoutId = 0

    const scheduleNextTick = () => {
      const now = Date.now()
      const next = computeTimeRemaining(targetTimestamp, now)
      setTimeLeft(next)

      if (next.isComplete) return

      // Align each update right after the next wall-clock second boundary.
      const delay = MS_PER_SECOND - (now % MS_PER_SECOND) + 16
      timeoutId = window.setTimeout(scheduleNextTick, delay)
    }

    const initialDelay = MS_PER_SECOND - (Date.now() % MS_PER_SECOND) + 16
    timeoutId = window.setTimeout(scheduleNextTick, initialDelay)

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        window.clearTimeout(timeoutId)
        scheduleNextTick()
      }
    }

    document.addEventListener('visibilitychange', handleVisibilityChange)

    return () => {
      window.clearTimeout(timeoutId)
      document.removeEventListener('visibilitychange', handleVisibilityChange)
    }
  }, [targetTimestamp])

  const units = [
    { id: 'days', code: '01', label: 'Days', value: timeLeft.days, accent: 'red' },
    { id: 'hours', code: '02', label: 'Hours', value: timeLeft.hours, accent: 'blue' },
    { id: 'minutes', code: '03', label: 'Minutes', value: timeLeft.minutes, accent: 'green' },
    { id: 'seconds', code: '04', label: 'Seconds', value: timeLeft.seconds, accent: 'yellow' },
  ]

  const accessibleTimeText = timeLeft.isComplete
    ? statusLive
    : `${timeLeft.days} days, ${timeLeft.hours} hours, ${timeLeft.minutes} minutes, ${timeLeft.seconds} seconds remaining`

  const dateSummary = formatTargetSummary(targetDate, isTentative)

  return (
    <section
      id={id}
      className="revathon-countdown"
      aria-labelledby={`${id}-heading`}
    >
      <div className="revathon-countdown__slash" aria-hidden="true" />

      <div className="revathon-countdown__inner">
        <header className="revathon-countdown__header">
          <p className="revathon-countdown__eyebrow">
            <span className="revathon-countdown__pulse" aria-hidden="true" />
            <span>{eyebrow}</span>
          </p>
          <h2 id={`${id}-heading`} className="revathon-countdown__heading">
            {headingLead} <span>{headingAccent}</span>
          </h2>
        </header>

        <div
          className="revathon-countdown__clock"
          role="group"
          aria-label="Event countdown timer"
        >
          <span className="sr-only">{accessibleTimeText}</span>

          {units.map((unit, index) => (
            <Fragment key={unit.id}>
              <UnitCard
                code={unit.code}
                label={unit.label}
                value={unit.value}
                accent={unit.accent}
              />
              {index < units.length - 1 && <Separator />}
            </Fragment>
          ))}
        </div>

        <footer className="revathon-countdown__meta">
          <p className="revathon-countdown__status" data-live={timeLeft.isComplete}>
            <span className="revathon-countdown__status-dot" aria-hidden="true" />
            <span>{timeLeft.isComplete ? statusLive : isTentative ? statusPending : dateSummary}</span>
          </p>

          <p className="revathon-countdown__detail">
            {!timeLeft.isComplete && isTentative && (
              <>
                <time dateTime={targetDate}>{dateSummary}</time>
                <span className="revathon-countdown__divider" aria-hidden="true">
                  /
                </span>
              </>
            )}
            <span>{location}</span>
          </p>
        </footer>
      </div>
    </section>
  )
}

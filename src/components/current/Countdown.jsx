import { useEffect, useState } from 'react'
import gate from '../../assets/revathon3/countdown/dojo-shutter.webp'
import { revathon3Countdown } from '../../data/revathon3Countdown.js'
import './Countdown.css'

const SECOND = 1000
const DAY = 86400

// Tall cut-corner numerals echo the event's Coming Soon artwork.
const glyphs = [
  'M16 0H72L88 16V234L72 250H16L0 234V16ZM24 23V227H64V23Z',
  'M0 33L38 0H62V227H88V250H13V227H38V32L0 61Z',
  'M16 0H72L88 16V95L24 166V227H88V250H0V156L64 85V23H24V65H0V16Z',
  'M16 0H72L88 16V103L72 120L88 137V234L72 250H16L0 234V182H24V227H64V137H28V113H64V23H24V66H0V16Z',
  'M0 0H24V140H64V0H88V250H64V164H16L0 148Z',
  'M0 0H88V23H24V105H72L88 121V234L72 250H16L0 234V180H24V227H64V128H0Z',
  'M16 0H72L88 16V69L64 93V23H24V108H72L88 124V234L72 250H16L0 234V16ZM24 132V227H64V132Z',
  'M0 0H88V25L38 250H13L63 23H0Z',
  'M16 0H72L88 16V105L71 123L88 140V234L72 250H16L0 234V140L17 123L0 105V16ZM24 23V111H64V23ZM24 136V227H64V136Z',
  'M16 0H72L88 16V234L72 250H16L0 234V183H24V227H64V142H16L0 126V16ZM24 23V118H64V23Z',
]

function useCountdown(target) {
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    if (!Number.isFinite(target)) return undefined
    let timer

    function update() {
      window.clearTimeout(timer)
      const current = Date.now()
      setNow(current)
      const remaining = target - current
      if (remaining > 0) {
        timer = window.setTimeout(update, (remaining % SECOND || SECOND) + 10)
      }
    }

    timer = window.setTimeout(update, 0)
    document.addEventListener('visibilitychange', update)
    return () => {
      window.clearTimeout(timer)
      document.removeEventListener('visibilitychange', update)
    }
  }, [target])

  return Number.isFinite(target) ? Math.max(0, Math.ceil((target - now) / SECOND)) : null
}

function Figures({ value }) {
  const digits = String(value).padStart(2, '0')
  return (
    <span className="dojo-clock__figures" data-extended={digits.length > 2 || undefined}>
      {[...digits].map((digit, index) => (
        <svg key={index} viewBox="0 0 88 250" aria-hidden="true">
          <path fill="currentColor" fillRule="evenodd" d={glyphs[digit]} />
        </svg>
      ))}
    </span>
  )
}

function Flap({ value }) {
  const [change, setChange] = useState(() => ({ from: value, to: value, revision: 0 }))
  if (change.to !== value) {
    setChange({ from: change.to, to: value, revision: change.revision + 1 })
  }

  return (
    <div className="dojo-clock__plate" data-value={value} aria-hidden="true">
      <Figures value={value} />
      {change.from !== change.to && (
        <span key={change.revision} className="dojo-clock__turn">
          <span className="dojo-clock__leaf dojo-clock__leaf--old-bottom"><Figures value={change.from} /></span>
          <span className="dojo-clock__leaf dojo-clock__leaf--out"><Figures value={change.from} /></span>
          <span className="dojo-clock__leaf dojo-clock__leaf--in"><Figures value={value} /></span>
        </span>
      )}
    </div>
  )
}

export default function Countdown({
  id = 'countdown',
  targetDate = revathon3Countdown.targetDate,
  heading = <>Event <span className="dojo-clock__heading-accent">starts</span> in</>,
  statusLive = revathon3Countdown.statusLive,
}) {
  const left = useCountdown(Date.parse(targetDate))
  const active = left !== null && left > 0
  const units = active ? [
    ['Days', Math.floor(left / DAY)],
    ['Hours', Math.floor(left / 3600) % 24],
    ['Minutes', Math.floor(left / 60) % 60],
    ['Seconds', left % 60],
  ] : []

  return (
    <section id={id} className="revathon-countdown dojo-clock" aria-labelledby={`${id}-heading`}>
      <h2 id={`${id}-heading`} className="dojo-clock__heading">{heading}</h2>
      <div className="dojo-clock__stage">
        <img className="dojo-clock__gate" src={gate} alt="" decoding="async" />
        {active ? (
          <>
            <span className="sr-only" role="timer" aria-live="off">
              {units.map(([label, value]) => `${value} ${label.toLowerCase()}`).join(', ')} remaining
            </span>
            <div className="dojo-clock__board" aria-hidden="true">
              {units.map(([label, value]) => <Flap key={label} value={value} />)}
            </div>
            <div className="dojo-clock__labels" aria-hidden="true">
              {units.map(([label]) => <span key={label}>{label}</span>)}
            </div>
          </>
        ) : (
          <p className="dojo-clock__board dojo-clock__live" role="status">
            {left === 0 ? statusLive : 'Event time to be announced'}
          </p>
        )}
      </div>
    </section>
  )
}

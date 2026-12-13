import { Fragment, useCallback, useEffect, useRef, useState } from 'react'
import {
  motion,
  useMotionTemplate,
  useReducedMotion,
  useSpring,
} from 'motion/react'
import { revathon3Countdown } from '../../data/revathon3Countdown.js'
import './Countdown.css'

const MS_PER_SECOND = 1000
const MS_PER_MINUTE = 60 * MS_PER_SECOND
const MS_PER_HOUR = 60 * MS_PER_MINUTE
const MS_PER_DAY = 24 * MS_PER_HOUR

const SCRAMBLE_STEP_MS = 38
const UNIT_KEYS = ['days', 'hours', 'minutes', 'seconds']

const TILT_SPRING = { stiffness: 185, damping: 20, mass: 0.7 }
const LIFT_SPRING = { stiffness: 230, damping: 24 }
const MAX_TILT_DEG = 12

const DIAL_RADIUS = 54
const DIAL_CIRCUMFERENCE = 2 * Math.PI * DIAL_RADIUS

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

function randomDigitChar() {
  return String(Math.floor(Math.random() * 10))
}

function DialUnit({
  kanji,
  label,
  valueText,
  progress,
  isFlickering,
  isLocked,
  onHoverStart,
  onActivate,
}) {
  const reduce = useReducedMotion()
  const tiltX = useSpring(0, TILT_SPRING)
  const tiltY = useSpring(0, TILT_SPRING)
  const lift = useSpring(1, LIFT_SPRING)

  const transform = useMotionTemplate`perspective(900px) scale(${lift}) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`

  const updateTiltFromPointer = (event) => {
    if (reduce || event.pointerType !== 'mouse') return
    const rect = event.currentTarget.getBoundingClientRect()
    if (!rect.width || !rect.height) return
    const x = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width))
    const y = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height))
    tiltX.set((0.5 - y) * MAX_TILT_DEG)
    tiltY.set((x - 0.5) * MAX_TILT_DEG)
  }

  const handlePointerEnter = (event) => {
    onHoverStart?.(event)
    if (reduce || event.pointerType !== 'mouse') return
    lift.set(1.04)
    updateTiltFromPointer(event)
  }

  const handlePointerMove = (event) => {
    updateTiltFromPointer(event)
  }

  const resetTilt = () => {
    tiltX.set(0)
    tiltY.set(0)
    lift.set(1)
  }

  const clampedProgress = Math.min(1, Math.max(0.03, progress))
  const dashOffset = DIAL_CIRCUMFERENCE * (1 - clampedProgress)
  const digits = valueText.split('')

  return (
    <button
      type="button"
      className="revathon-countdown__unit"
      data-flickering={isFlickering ? 'true' : 'false'}
      data-locked={isLocked ? 'true' : 'false'}
      aria-label={`${label}: ${valueText}`}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
      onPointerCancel={resetTilt}
      onClick={onActivate}
    >
      <motion.span
        className="revathon-countdown__dial"
        style={reduce ? undefined : { transform }}
      >
        <svg
          className="revathon-countdown__ring"
          viewBox="0 0 120 120"
          aria-hidden="true"
        >
          <circle
            className="revathon-countdown__ring-track"
            cx="60"
            cy="60"
            r={DIAL_RADIUS}
          />
          <circle
            className="revathon-countdown__ring-arc"
            cx="60"
            cy="60"
            r={DIAL_RADIUS}
            strokeDasharray={DIAL_CIRCUMFERENCE}
            strokeDashoffset={dashOffset}
          />
        </svg>

        <span className="revathon-countdown__dial-inner">
          <span className="revathon-countdown__kanji" aria-hidden="true">
            {kanji}
          </span>

          <span className="revathon-countdown__value" aria-hidden="true">
            {digits.map((char, index) => (
              <span
                key={isFlickering ? `s-${index}` : `d-${index}-${char}`}
                className={
                  isFlickering
                    ? 'revathon-countdown__digit is-scrambling'
                    : 'revathon-countdown__digit'
                }
              >
                {char}
              </span>
            ))}
          </span>

          <span className="revathon-countdown__label">{label}</span>
        </span>
      </motion.span>
    </button>
  )
}

function Separator() {
  return <span className="revathon-countdown__sep" aria-hidden="true" />
}

export default function Countdown({
  id = 'countdown',
  targetDate = revathon3Countdown.targetDate,
  eyebrow = revathon3Countdown.eyebrow,
  headingLead = revathon3Countdown.headingLead,
  headingAccent = revathon3Countdown.headingAccent,
  statusLive = revathon3Countdown.statusLive,
}) {
  const parsedTimestamp = Date.parse(targetDate)
  const targetTimestamp = Number.isNaN(parsedTimestamp) ? 0 : parsedTimestamp

  const sectionRef = useRef(null)
  const scrambleTimerRef = useRef(0)
  const lockFlashTimerRef = useRef(0)
  const hasEnteredRef = useRef(false)
  const enterDedupUntilRef = useRef(0)
  const unitSchedulesRef = useRef([null, null, null, null])

  const [timeLeft, setTimeLeft] = useState(() =>
    computeTimeRemaining(targetTimestamp),
  )
  const [scramble, setScramble] = useState(null)
  const [lockedUnits, setLockedUnits] = useState([false, false, false, false])

  const stopScramble = useCallback(() => {
    if (scrambleTimerRef.current) {
      window.clearInterval(scrambleTimerRef.current)
      scrambleTimerRef.current = 0
    }
    if (lockFlashTimerRef.current) {
      window.clearTimeout(lockFlashTimerRef.current)
      lockFlashTimerRef.current = 0
    }
    unitSchedulesRef.current = [null, null, null, null]
    setScramble(null)
    setLockedUnits([false, false, false, false])
  }, [])

  const startLoopIfNeeded = useCallback(() => {
    if (scrambleTimerRef.current) return

    const tick = () => {
      const now = performance.now()
      const live = computeTimeRemaining(targetTimestamp)
      const schedules = unitSchedulesRef.current

      const active = [false, false, false, false]
      const newlyLocked = [false, false, false, false]
      let anyActive = false

      const values = UNIT_KEYS.map((key, idx) => {
        const liveStr = padUnit(live[key])
        const schedule = schedules[idx]
        if (!schedule) return liveStr

        const elapsed = now - schedule.startedAt
        if (elapsed >= schedule.fullLockMs) {
          schedules[idx] = null
          newlyLocked[idx] = true
          return liveStr
        }

        anyActive = true
        active[idx] = true

        const digitCount = liveStr.length
        let composed = ''
        for (let d = 0; d < digitCount; d += 1) {
          const digitLockAt =
            digitCount === 1
              ? schedule.fullLockMs
              : schedule.firstDigitLockMs +
                ((schedule.fullLockMs - schedule.firstDigitLockMs) * d) / (digitCount - 1)

          composed += elapsed >= digitLockAt ? liveStr[d] : randomDigitChar()
        }
        return composed
      })

      if (newlyLocked.some(Boolean)) {
        setLockedUnits((prev) => prev.map((v, i) => v || newlyLocked[i]))
        if (lockFlashTimerRef.current) {
          window.clearTimeout(lockFlashTimerRef.current)
        }
        lockFlashTimerRef.current = window.setTimeout(() => {
          setLockedUnits([false, false, false, false])
          lockFlashTimerRef.current = 0
        }, 200)
      }

      if (!anyActive) {
        window.clearInterval(scrambleTimerRef.current)
        scrambleTimerRef.current = 0
        setScramble(null)
        setTimeLeft(live)
        return
      }

      setScramble({ active, values })
    }

    tick()
    scrambleTimerRef.current = window.setInterval(tick, SCRAMBLE_STEP_MS)
  }, [targetTimestamp])

  const scheduleUnits = useCallback(
    (entries) => {
      if (
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ) {
        return
      }

      const now = performance.now()
      entries.forEach(({ index, delayMs = 0, firstDigitLockMs, fullLockMs }) => {
        unitSchedulesRef.current[index] = {
          startedAt: now + delayMs,
          firstDigitLockMs,
          fullLockMs,
        }
      })

      startLoopIfNeeded()
    },
    [startLoopIfNeeded],
  )

  const triggerCascade = useCallback(
    (fast = false) => {
      const step = fast ? 55 : 100
      const firstDigitLockMs = fast ? 160 : 260
      const fullLockMs = fast ? 310 : 490

      scheduleUnits(
        [0, 1, 2, 3].map((index) => ({
          index,
          delayMs: index * step,
          firstDigitLockMs,
          fullLockMs,
        })),
      )
    },
    [scheduleUnits],
  )

  const triggerUnitFlicker = useCallback(
    (unitIndex) => {
      scheduleUnits([
        {
          index: unitIndex,
          delayMs: 0,
          firstDigitLockMs: 200,
          fullLockMs: 390,
        },
      ])
    },
    [scheduleUnits],
  )

  useEffect(() => {
    let timeoutId = 0

    const scheduleNextTick = () => {
      const now = Date.now()
      const next = computeTimeRemaining(targetTimestamp, now)
      setTimeLeft(next)

      if (next.isComplete) return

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

  useEffect(() => {
    const node = sectionRef.current
    if (!node || !window.IntersectionObserver) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.28) {
          if (!hasEnteredRef.current) {
            hasEnteredRef.current = true
            triggerCascade(false)
          }
        } else if (!entry.isIntersecting) {
          hasEnteredRef.current = false
        }
      },
      { threshold: [0, 0.28, 0.55] },
    )

    observer.observe(node)
    return () => {
      observer.disconnect()
      stopScramble()
    }
  }, [stopScramble, triggerCascade])

  const units = [
    {
      id: 'days',
      kanji: '日',
      label: 'Days',
      value: timeLeft.days,
      progress: Math.min(1, timeLeft.days / 100),
    },
    {
      id: 'hours',
      kanji: '時',
      label: 'Hours',
      value: timeLeft.hours,
      progress: timeLeft.hours / 24,
    },
    {
      id: 'minutes',
      kanji: '分',
      label: 'Minutes',
      value: timeLeft.minutes,
      progress: timeLeft.minutes / 60,
    },
    {
      id: 'seconds',
      kanji: '秒',
      label: 'Seconds',
      value: timeLeft.seconds,
      progress: timeLeft.seconds / 60,
    },
  ]

  const accessibleTimeText = timeLeft.isComplete
    ? statusLive
    : `${timeLeft.days} days, ${timeLeft.hours} hours, ${timeLeft.minutes} minutes, ${timeLeft.seconds} seconds remaining`

  const handleClockPointerEnter = useCallback(
    (event) => {
      if (event.pointerType !== 'mouse') return
      enterDedupUntilRef.current = event.timeStamp + 60
      triggerCascade(true)
    },
    [triggerCascade],
  )

  const handleUnitHover = useCallback(
    (index, event) => {
      if (event.pointerType !== 'mouse') return
      if (event.timeStamp < enterDedupUntilRef.current) return
      triggerUnitFlicker(index)
    },
    [triggerUnitFlicker],
  )

  const handleUnitActivate = useCallback(() => {
    triggerCascade(true)
  }, [triggerCascade])

  return (
    <section
      ref={sectionRef}
      id={id}
      className="revathon-countdown"
      aria-labelledby={`${id}-heading`}
    >
      <div className="revathon-countdown__inner">
        <header className="revathon-countdown__header">
          <p className="revathon-countdown__eyebrow">{eyebrow}</p>
          <h2 id={`${id}-heading`} className="revathon-countdown__heading">
            {headingLead} <span>{headingAccent}</span>
          </h2>
        </header>

        {timeLeft.isComplete ? (
          <p className="revathon-countdown__live">{statusLive}</p>
        ) : (
          <div
            className="revathon-countdown__clock"
            role="group"
            aria-label="Event countdown timer"
            onPointerEnter={handleClockPointerEnter}
          >
            <span className="sr-only">{accessibleTimeText}</span>

            {units.map((unit, index) => {
              const isFlickering = Boolean(scramble?.active[index])
              const displayText = scramble ? scramble.values[index] : padUnit(unit.value)

              return (
                <Fragment key={unit.id}>
                  <DialUnit
                    kanji={unit.kanji}
                    label={unit.label}
                    valueText={displayText}
                    progress={unit.progress}
                    isFlickering={isFlickering}
                    isLocked={lockedUnits[index]}
                    onHoverStart={(e) => handleUnitHover(index, e)}
                    onActivate={handleUnitActivate}
                  />
                  {index < units.length - 1 && <Separator />}
                </Fragment>
              )
            })}
          </div>
        )}
      </div>
    </section>
  )
}

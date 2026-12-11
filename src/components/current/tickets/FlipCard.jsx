// Adapted from React Bits FlipCard by David Haz. See REACT-BITS-LICENSE.txt.
import { useRef, useState } from 'react'
import { preload } from 'react-dom'
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react'
import './FlipCard.css'

const TILT_SPRING = { stiffness: 240, damping: 24, mass: 0.6 }
const LIFT_SPRING = { stiffness: 320, damping: 26 }
const FLIP_SPRING = { stiffness: 120, damping: 22, restDelta: 0.05 }

export default function FlipCard({ front, back, label }) {
  const reduce = useReducedMotion()
  const [flipped, setFlipped] = useState(false)
  const pointerType = useRef('mouse')
  preload(front, { as: 'image' })
  preload(back, { as: 'image' })

  const turn = useSpring(0, FLIP_SPRING)
  const tiltX = useSpring(0, TILT_SPRING)
  const tiltY = useSpring(0, TILT_SPRING)
  const lift = useSpring(1, LIFT_SPRING)
  const sheen = useSpring(0, LIFT_SPRING)
  const gx = useMotionValue(50)
  const gy = useMotionValue(50)
  const sumY = useTransform([turn, tiltY], ([t, y]) => t + y)
  const transform = useMotionTemplate`perspective(1600px) scale(${lift}) rotateX(${tiltX}deg) rotateY(${sumY}deg)`
  const facing = useTransform(turn, (t) => Math.abs(Math.cos(t * Math.PI / 180)))
  const shadowWidth = useTransform(facing, (f) => 0.08 + 0.92 * f)
  const shadowOpacity = useTransform(facing, (f) => 0.1 + 0.9 * f * f)
  const gxPct = useMotionTemplate`${gx}%`
  const gyPct = useMotionTemplate`${gy}%`

  function showBack(next) {
    setFlipped(next)
    if (reduce) turn.jump(next ? 180 : 0)
    else turn.set(next ? 180 : 0)
  }

  function onMove(event) {
    if (reduce || event.pointerType !== 'mouse') return
    const rect = event.currentTarget.getBoundingClientRect()
    const x = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width))
    const y = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height))
    tiltX.set((0.5 - y) * 8)
    tiltY.set((x - 0.5) * 8)
    gx.set(x * 100)
    gy.set(y * 100)
    sheen.set(1)
  }

  function onEnter(event) {
    if (event.pointerType !== 'mouse') return
    showBack(true)
    if (!reduce) lift.set(1.02)
    onMove(event)
  }

  function onLeave(event) {
    if (event.pointerType !== 'mouse') return
    showBack(false)
    tiltX.set(0)
    tiltY.set(0)
    sheen.set(0)
    lift.set(1)
  }

  function onClick(event) {
    // Native keyboard activation and touch/pen taps toggle; mouse hover owns mouse flipping.
    if (event.detail === 0 || pointerType.current === 'touch' || pointerType.current === 'pen') {
      showBack(!flipped)
    }
  }

  return (
    <button
      className="flip-card"
      type="button"
      aria-pressed={flipped}
      aria-label={`${label}. Show reverse side`}
      data-reduced-face={reduce ? (flipped ? 'back' : 'front') : undefined}
      onPointerEnter={onEnter}
      onPointerDown={(event) => { pointerType.current = event.pointerType }}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      onClick={onClick}
    >
      <motion.span className="flip-card__shadow" aria-hidden="true" style={reduce ? undefined : { scaleX: shadowWidth, opacity: shadowOpacity }} />
      <motion.span
        className="flip-card__rotor"
        aria-hidden="true"
        style={reduce ? undefined : { transform, '--fc-gx': gxPct, '--fc-gy': gyPct, '--fc-sheen': sheen }}
      >
        {[['front', front], ['back', back]].map(([side, image]) => (
          <span className={`flip-card__face flip-card__face--${side}`} key={side}>
            <img src={image} alt="" width="1664" height="2496" decoding="sync" draggable="false" />
            <span className="flip-card__glare" style={{ '--fc-art': `url("${image}")` }} />
          </span>
        ))}
      </motion.span>
    </button>
  )
}

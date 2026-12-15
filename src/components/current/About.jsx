import { useEffect, useRef, useState } from 'react'
import awakeningScene from '../../assets/revathon3/about/awakening-scene.webp'
import { revathon3About } from '../../data/revathon3About.js'
import './About.css'

const captions = {
  reverse: 'Dissect a working system.',
  rethink: 'Find what can work better.',
  rebuild: 'Rebuild it and test the result.',
}

function PhaseTitle({ label, active, reducedMotion }) {
  const letters = [...label]
  const [uppercaseCount, setUppercaseCount] = useState(0)

  useEffect(() => {
    if (!active || reducedMotion) return undefined
    const timers = letters.map((_, index) =>
      window.setTimeout(() => setUppercaseCount(index + 1), index * 80))
    return () => timers.forEach((timer) => window.clearTimeout(timer))
  }, [active, label, reducedMotion])

  const visibleUppercaseCount = active && reducedMotion ? letters.length : uppercaseCount
  return (
    <strong aria-label={label}>
      {letters.map((letter, index) =>
        index < visibleUppercaseCount ? letter.toUpperCase() : letter).join('')}
    </strong>
  )
}

export default function About({
  id = 'about',
  media = revathon3About.media,
  phases = revathon3About.phases,
}) {
  const sceneRef = useRef(null)
  const [active, setActive] = useState('reverse')
  const [inView, setInView] = useState(false)
  const [visible, setVisible] = useState(true)
  const [reducedMotion, setReducedMotion] = useState(false)
  const [paused, setPaused] = useState(false)
  const [focused, setFocused] = useState(false)
  const selected = phases.some((phase) => phase.id === active) ? active : phases[0]?.id

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const syncPreference = () => setReducedMotion(preference.matches)
    const syncVisibility = () => setVisible(!document.hidden)
    syncPreference()
    syncVisibility()
    preference.addEventListener('change', syncPreference)
    document.addEventListener('visibilitychange', syncVisibility)
    const observer = new IntersectionObserver(([entry]) => {
      setInView(entry.isIntersecting)
    }, { threshold: .25 })
    if (sceneRef.current) observer.observe(sceneRef.current)

    return () => {
      observer.disconnect()
      preference.removeEventListener('change', syncPreference)
      document.removeEventListener('visibilitychange', syncVisibility)
    }
  }, [])

  useEffect(() => {
    if (phases.length < 2 || !inView || !visible || reducedMotion || paused || focused) return
    const timer = window.setTimeout(() => {
      const current = phases.findIndex((phase) => phase.id === selected)
      setActive(phases[(current + 1) % phases.length].id)
    }, 2000)
    return () => window.clearTimeout(timer)
  }, [phases, selected, inView, visible, reducedMotion, paused, focused])

  return (
    <section id={id} className="revathon-about" aria-labelledby={`${id}-heading`}>
      <div className="revathon-about__inner">
        <div className="revathon-about__feature">
          <div className="revathon-about__copy">
            <p className="revathon-about__eyebrow">About REV-A-THON 3.0</p>
            <h2 id={`${id}-heading`} className="revathon-about__heading">
              <span>Take it <span className='text-[#dc2626]'>apart</span></span>{' '}
              <span className='text-[#dc2626]'><span className='text-white'>Build it</span> better<span className="revathon-about__period">.</span></span>
            </h2>
            <p className="revathon-about__summary">
              An offline reverse-engineering hackathon by IEEE RAS SBC CEC.
              Take a working system apart, understand it, and rebuild it better.
            </p>
          </div>
          <div className="revathon-about__scene" ref={sceneRef} aria-hidden="true">
            <img className="revathon-about__mansion" src={awakeningScene} alt="" loading="lazy" decoding="async" />
            {phases.map((phase) => (
              <svg
                className="revathon-about__word"
                data-active={phase.id === selected}
                key={phase.id}
                viewBox="0 0 610 110"
                preserveAspectRatio="none"
              >
                <defs>
                  <linearGradient id={`${id}-glass-${phase.id}`} x1="0" y1="0" x2=".33" y2="1">
                    <stop offset="0" stopColor="#e4bb9c" stopOpacity=".17" />
                    <stop offset=".35" stopColor="#9c705b" stopOpacity=".045" />
                    <stop offset=".77" stopColor="#ba9273" stopOpacity=".10" />
                    <stop offset="1" stopColor="#ba9273" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <text
                  x="12"
                  y="88"
                  textLength="586"
                  lengthAdjust="spacingAndGlyphs"
                  fill={`url(#${id}-glass-${phase.id})`}
                >
                  {phase.label.toUpperCase()}
                </text>
              </svg>
            ))}
            <img
              className="revathon-about__mansion revathon-about__roof"
              src={awakeningScene}
              alt=""
              loading="lazy"
              decoding="async"
            />
            <img
              className="revathon-about__mascot"
              src={media.src}
              alt=""
              width={media.width}
              height={media.height}
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>

        <ol
          className="revathon-about__phases"
          aria-label="Event phases"
          onFocus={(event) => {
            if (event.target.matches(':focus-visible')) setFocused(true)
          }}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false)
          }}
        >
          {phases.map((phase) => (
            <li key={phase.id}>
              <button
                type="button"
                aria-pressed={phase.id === selected}
                onClick={() => setActive(phase.id)}
              >
                <span className="revathon-about__code" aria-hidden="true">{phase.code}</span>
                <span>
                  <PhaseTitle
                    key={`${phase.id}-${phase.id === selected}`}
                    label={phase.label}
                    active={phase.id === selected}
                    reducedMotion={reducedMotion}
                  />
                  <span className="revathon-about__caption">{captions[phase.id] ?? phase.summary}</span>
                </span>
              </button>
            </li>
          ))}
        </ol>
        {phases.length > 1 && !reducedMotion && (
          <div className="revathon-about__cycle-control">
            <button type="button" onClick={() => setPaused((value) => !value)}>
              {paused ? 'Resume cycle' : 'Pause cycle'}
            </button>
          </div>
        )}
      </div>
    </section>
  )
}

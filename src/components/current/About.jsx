import { useEffect, useRef, useState } from 'react'
import {
  motion,
  useMotionTemplate,
  useReducedMotion,
  useSpring,
} from 'motion/react'
import { awakeningArtwork } from '../../assets/revathon3/footer/awakening.js'
import { revathon3About } from '../../data/revathon3About.js'
import './About.css'

const TILT_SPRING = { stiffness: 170, damping: 22, mass: 0.7 }
const PARALLAX_SPRING = { stiffness: 150, damping: 20, mass: 0.65 }

function MascotViewport({ media }) {
  const reduce = useReducedMotion()
  const [isPaused, setIsPaused] = useState(false)

  const tiltX = useSpring(0, TILT_SPRING)
  const tiltY = useSpring(0, TILT_SPRING)
  const lift = useSpring(1, TILT_SPRING)
  const bgX = useSpring(0, PARALLAX_SPRING)
  const bgY = useSpring(0, PARALLAX_SPRING)
  const fgX = useSpring(0, PARALLAX_SPRING)
  const fgY = useSpring(0, PARALLAX_SPRING)

  const frameTransform = useMotionTemplate`perspective(1000px) scale(${lift}) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`
  const bgTransform = useMotionTemplate`translate3d(${bgX}px, ${bgY}px, 0)`
  const fgTransform = useMotionTemplate`translate3d(${fgX}px, ${fgY}px, 0)`

  const handlePointerMove = (event) => {
    if (reduce || event.pointerType !== 'mouse') return
    const rect = event.currentTarget.getBoundingClientRect()
    if (!rect.width || !rect.height) return
    const nx = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width)) - 0.5
    const ny = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height)) - 0.5

    tiltX.set(-ny * 9)
    tiltY.set(nx * 9)
    lift.set(1.018)
    bgX.set(-nx * 14)
    bgY.set(-ny * 10)
    fgX.set(nx * 14)
    fgY.set(ny * 10)
  }

  const resetParallax = () => {
    tiltX.set(0)
    tiltY.set(0)
    lift.set(1)
    bgX.set(0)
    bgY.set(0)
    fgX.set(0)
    fgY.set(0)
  }

  const motionState = reduce || isPaused ? 'paused' : 'running'

  return (
    <figure className="revathon-about__media" data-motion={motionState}>
      <div
        className="revathon-about__media-stage"
        onPointerEnter={handlePointerMove}
        onPointerMove={handlePointerMove}
        onPointerLeave={resetParallax}
        onPointerCancel={resetParallax}
      >
        <motion.div
          className="revathon-about__media-frame"
          style={reduce ? undefined : { transform: frameTransform }}
        >
          <div className="revathon-about__viewport">
            <motion.div
              className="revathon-about__backdrop"
              style={reduce ? undefined : { transform: bgTransform }}
              aria-hidden="true"
            >
              <span className="revathon-about__stars" />
              <span className="revathon-about__eclipse" />
              <span className="revathon-about__horizon" />
            </motion.div>

            <span className="revathon-about__scanline" aria-hidden="true" />

            <motion.div
              className="revathon-about__mascot-layer"
              style={reduce ? undefined : { transform: fgTransform }}
            >
              <div className="revathon-about__mascot-float">
                <img
                  className="revathon-about__mascot-img"
                  src={media.src}
                  alt={media.alt}
                  width={media.width}
                  height={media.height}
                  loading="lazy"
                  decoding="async"
                  draggable="false"
                />
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      <figcaption className="revathon-about__media-hud">
        <span className="revathon-about__media-tag">{media.tag}</span>
        <div className="revathon-about__media-controls">
          <span className="revathon-about__media-spec">{media.spec}</span>
          {!reduce && (
            <button
              type="button"
              className="revathon-about__motion-toggle"
              aria-label={isPaused ? 'Play ambient animation' : 'Pause ambient animation'}
              onClick={() => setIsPaused((prev) => !prev)}
            >
              {isPaused ? 'Play' : 'Pause'}
            </button>
          )}
        </div>
      </figcaption>
    </figure>
  )
}

function SamuraiDeconstruct({ mode, accent, size = 'lg' }) {
  const { torsoSrc, headSrc, eyesSrc } = awakeningArtwork

  return (
    <div
      className={`revathon-about__rig revathon-about__rig--${size}`}
      data-mode={mode}
      data-accent={accent}
      aria-hidden="true"
    >
      <span className="revathon-about__rig-glow" />
      <img
        className="revathon-about__rig-torso"
        src={torsoSrc}
        alt=""
        decoding="async"
        draggable="false"
      />
      <div className="revathon-about__rig-head">
        <img src={headSrc} alt="" decoding="async" draggable="false" />
        <img
          className="revathon-about__rig-eyes"
          src={eyesSrc}
          alt=""
          decoding="async"
          draggable="false"
        />
      </div>
      <span className="revathon-about__rig-axis" />
    </div>
  )
}

export default function About({
  id = 'about',
  eyebrow = revathon3About.eyebrow,
  headingLead = revathon3About.headingLead,
  headingAccent = revathon3About.headingAccent,
  summary = revathon3About.summary,
  domains = revathon3About.domains,
  media = revathon3About.media,
  phases = revathon3About.phases,
}) {
  const stagesRef = useRef(null)
  const stageRefs = useRef([])
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const stageEls = stageRefs.current.filter(Boolean)
    if (!stageEls.length || !window.IntersectionObserver) return

    const activeObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)

        if (visible.length > 0) {
          const idx = Number(visible[0].target.dataset.phaseIndex)
          if (!Number.isNaN(idx)) setActiveIndex(idx)
        }
      },
      {
        rootMargin: '-28% 0px -42% 0px',
        threshold: [0.15, 0.45, 0.75],
      },
    )

    stageEls.forEach((el) => activeObserver.observe(el))

    let fallbackObserver
    const supportsScrollDriven =
      typeof CSS !== 'undefined' &&
      CSS.supports('(animation-timeline: view()) and (animation-range: entry)')
    const prefersMotion = window.matchMedia('(prefers-reduced-motion: no-preference)').matches

    if (!supportsScrollDriven && prefersMotion && stagesRef.current) {
      stagesRef.current.classList.add('is-scroll-fallback')
      fallbackObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-revealed')
              fallbackObserver.unobserve(entry.target)
            }
          })
        },
        { threshold: 0.18 },
      )
      stageEls.forEach((el) => fallbackObserver.observe(el))
    }

    return () => {
      activeObserver.disconnect()
      fallbackObserver?.disconnect()
    }
  }, [phases.length])

  const activePhase = phases[activeIndex] ?? phases[0]
  const progressRatio =
    phases.length > 1 ? (activeIndex + 1) / phases.length : 1

  return (
    <section
      id={id}
      className="revathon-about"
      aria-labelledby={`${id}-heading`}
    >
      <div className="revathon-about__slash" aria-hidden="true" />

      <div className="revathon-about__inner">
        <div className="revathon-about__intro">
          <div className="revathon-about__copy">
            <p className="revathon-about__eyebrow">
              <span className="revathon-about__dot" aria-hidden="true" />
              <span>{eyebrow}</span>
            </p>

            <h2 id={`${id}-heading`} className="revathon-about__heading">
              {headingLead} <span>{headingAccent}</span>
            </h2>

            <p className="revathon-about__summary">{summary}</p>

            <ul className="revathon-about__domains" aria-label="Technical focus areas">
              {domains.map((domain) => (
                <li
                  key={domain.id}
                  className="revathon-about__domain"
                  data-accent={domain.accent}
                >
                  <span className="revathon-about__domain-led" aria-hidden="true" />
                  <span>{domain.label}</span>
                </li>
              ))}
            </ul>
          </div>

          <MascotViewport media={media} />
        </div>

        <div
          className="revathon-about__cycle"
          style={{ '--ab-progress': progressRatio }}
        >
          <aside className="revathon-about__rail" aria-label="Methodology cycle">
            <div className="revathon-about__rail-head">
              <span className="revathon-about__rail-kicker">Core Cycle</span>
              <h3 className="revathon-about__rail-title">
                Reverse. <span>Rethink.</span> Rebuild.
              </h3>
            </div>

            <div className="revathon-about__cad-stage" aria-hidden="true">
              <SamuraiDeconstruct
                mode={activePhase?.mode ?? 'explode'}
                accent={activePhase?.accent ?? 'red'}
                size="lg"
              />
              <div className="revathon-about__cad-info">
                <span className="revathon-about__cad-mobile-kicker">
                  Core Cycle
                </span>
                <div className="revathon-about__cad-readout">
                  <span>Phase // {activePhase?.code}</span>
                  <span>{activePhase?.label}</span>
                </div>
                <div className="revathon-about__cad-bars">
                  {phases.map((p, idx) => (
                    <span
                      key={p.id}
                      data-active={idx === activeIndex ? 'true' : 'false'}
                      data-accent={p.accent}
                    />
                  ))}
                </div>
              </div>
            </div>
          </aside>

          <ol ref={stagesRef} className="revathon-about__stages">
            <li className="revathon-about__spine" aria-hidden="true">
              <span className="revathon-about__spine-fill" />
            </li>

            {phases.map((phase, index) => {
              const state =
                index === activeIndex
                  ? 'active'
                  : index < activeIndex
                    ? 'passed'
                    : 'idle'

              return (
                <li
                  key={phase.id}
                  id={`about-phase-${phase.id}`}
                  ref={(el) => {
                    stageRefs.current[index] = el
                  }}
                  data-phase-index={index}
                  data-state={state}
                  data-accent={phase.accent}
                  className="revathon-about__stage-wrap"
                >
                  <span className="revathon-about__trace-node" aria-hidden="true" />

                  <article className="revathon-about__stage">
                    <span className="revathon-about__watermark" aria-hidden="true">
                      {phase.code}
                    </span>

                    <div className="revathon-about__stage-top">
                      <div className="revathon-about__stage-titlegroup">
                        <p className="revathon-about__stage-kicker">
                          <span className="revathon-about__stage-led" aria-hidden="true" />
                          <span>Phase {phase.code}</span>
                        </p>
                        <h4 className="revathon-about__stage-title">{phase.label}</h4>
                      </div>
                    </div>

                    <p className="revathon-about__stage-desc">{phase.summary}</p>

                    <ul className="revathon-about__tags" aria-label={`${phase.label} actions`}>
                      {phase.tags.map((tag) => (
                        <li key={tag}>{tag}</li>
                      ))}
                    </ul>
                  </article>
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}

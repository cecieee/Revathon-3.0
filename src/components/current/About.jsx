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

  return (
    <figure className="revathon-about__media">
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
        <span className="revathon-about__media-spec">{media.spec}</span>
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
  const cycleRef = useRef(null)
  const railRef = useRef(null)
  const stagesRef = useRef(null)
  const stageRefs = useRef([])
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const stageEls = stageRefs.current.filter(Boolean)
    if (!stageEls.length) return

    let rafId = 0

    const syncActiveStage = () => {
      rafId = 0
      const vh = window.innerHeight
      const isDesktop = window.matchMedia('(min-width: 52rem)').matches

      let focalY = vh * 0.42
      if (!isDesktop && railRef.current) {
        const railRect = railRef.current.getBoundingClientRect()
        const safeTop = Math.max(0, railRect.bottom)
        focalY = safeTop + Math.max(40, (vh - safeTop) * 0.34)
      }

      let bestIndex = 0
      let bestDistance = Number.POSITIVE_INFINITY

      stageEls.forEach((el, idx) => {
        const rect = el.getBoundingClientRect()
        const center = rect.top + rect.height / 2
        const distance =
          focalY >= rect.top && focalY <= rect.bottom
            ? 0
            : Math.abs(center - focalY)

        if (distance < bestDistance) {
          bestDistance = distance
          bestIndex = idx
        }
      })

      setActiveIndex((prev) => (prev === bestIndex ? prev : bestIndex))

      // Keep vertical trace spine synced cleanly from node 01 to node 03.
      if (stagesRef.current && stageEls.length > 1) {
        const firstRect = stageEls[0].getBoundingClientRect()
        const lastRect = stageEls[stageEls.length - 1].getBoundingClientRect()
        const startY = firstRect.top + 24
        const endY = lastRect.top + 24
        const span = Math.max(1, endY - startY)
        const ratio = Math.min(1, Math.max(0.06, (focalY - startY) / span))
        stagesRef.current.style.setProperty('--ab-spine', ratio.toFixed(3))
      }
    }

    const requestSync = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(syncActiveStage)
      }
    }

    syncActiveStage()
    window.addEventListener('scroll', requestSync, { passive: true })
    window.addEventListener('resize', requestSync, { passive: true })

    // Desktop-only entry reveal fallback when native view-timeline is unavailable.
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
      if (rafId) window.cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', requestSync)
      window.removeEventListener('resize', requestSync)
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
          ref={cycleRef}
          className="revathon-about__cycle"
          style={{ '--ab-progress': progressRatio }}
        >
          <aside ref={railRef} className="revathon-about__rail" aria-label="Methodology cycle">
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

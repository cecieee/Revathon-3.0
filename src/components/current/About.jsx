import { useEffect, useRef, useState } from 'react'
import { revathon3About } from '../../data/revathon3About.js'
import './About.css'

function SchematicWireframe({ spec }) {
  return (
    <div className="revathon-about__placeholder">
      <svg
        className="revathon-about__blueprint"
        viewBox="0 0 360 270"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <pattern
            id="rev-about-grid"
            width="24"
            height="24"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 24 0 L 0 0 0 24"
              stroke="rgba(255,255,255,0.05)"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="360" height="270" fill="url(#rev-about-grid)" />
        <line x1="180" y1="24" x2="180" y2="246" stroke="rgba(255,255,255,0.08)" strokeDasharray="3 5" />
        <line x1="36" y1="135" x2="324" y2="135" stroke="rgba(255,255,255,0.08)" strokeDasharray="3 5" />

        <polygon
          points="180,54 252,95 252,175 180,216 108,175 108,95"
          stroke="rgba(244,244,245,0.22)"
          strokeWidth="1.1"
        />
        <polygon
          points="180,78 231,107 231,163 180,192 129,163 129,107"
          stroke="rgba(191,41,69,0.52)"
          strokeWidth="1.1"
        />
        <circle cx="180" cy="135" r="24" stroke="rgba(244,244,245,0.34)" strokeWidth="1.1" />
        <circle cx="180" cy="135" r="4" fill="#bf2945" />

        <path d="M90 62 H104 M90 62 V76" stroke="rgba(244,244,245,0.35)" strokeWidth="1.2" />
        <path d="M270 62 H256 M270 62 V76" stroke="rgba(244,244,245,0.35)" strokeWidth="1.2" />
        <path d="M90 208 H104 M90 208 V194" stroke="rgba(244,244,245,0.35)" strokeWidth="1.2" />
        <path d="M270 208 H256 M270 208 V194" stroke="rgba(244,244,245,0.35)" strokeWidth="1.2" />
      </svg>

      <div className="revathon-about__placeholder-meta">
        <span className="revathon-about__placeholder-tag">Media Slot Reserved</span>
        <span className="revathon-about__placeholder-spec">{spec}</span>
      </div>
    </div>
  )
}

function CycleSchematic({ mode, accent, size = 'lg' }) {
  return (
    <svg
      className={`revathon-about__schematic revathon-about__schematic--${size}`}
      data-mode={mode}
      data-accent={accent}
      viewBox="0 0 160 160"
      fill="none"
      aria-hidden="true"
    >
      {/* Subtle crosshairs */}
      <line x1="80" y1="14" x2="80" y2="146" stroke="rgba(255,255,255,0.08)" strokeDasharray="2 4" />
      <line x1="14" y1="80" x2="146" y2="80" stroke="rgba(255,255,255,0.08)" strokeDasharray="2 4" />

      {/* Outer 4 corner brackets that explode, rotate, or lock */}
      <g className="cad-shell">
        <path className="cad-q cad-q--tl" d="M38 56 V38 H56" stroke="rgba(244,244,245,0.58)" strokeWidth="1.6" />
        <path className="cad-q cad-q--tr" d="M104 38 H122 V56" stroke="rgba(244,244,245,0.58)" strokeWidth="1.6" />
        <path className="cad-q cad-q--br" d="M122 104 V122 H104" stroke="rgba(244,244,245,0.58)" strokeWidth="1.6" />
        <path className="cad-q cad-q--bl" d="M56 122 H38 V104" stroke="rgba(244,244,245,0.58)" strokeWidth="1.6" />
      </g>

      {/* Split internal hex halves */}
      <g className="cad-half cad-half--top">
        <polyline points="52,76 64,52 96,52 108,76" stroke="rgba(244,244,245,0.32)" strokeWidth="1.3" />
      </g>
      <g className="cad-half cad-half--bot">
        <polyline points="52,84 64,108 96,108 108,84" stroke="rgba(244,244,245,0.32)" strokeWidth="1.3" />
      </g>

      {/* Center diagnostic core */}
      <circle className="cad-ring" cx="80" cy="80" r="16" strokeWidth="1.4" />
      <circle className="cad-core" cx="80" cy="80" r="4" />
    </svg>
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

  const scrollToPhase = (index) => {
    const target = stageRefs.current[index]
    if (!target) return
    target.scrollIntoView({ block: 'center' })
  }

  return (
    <section
      id={id}
      className="revathon-about"
      aria-labelledby={`${id}-heading`}
    >
      <div className="revathon-about__slash" aria-hidden="true" />

      <div className="revathon-about__inner">
        {/* Top Split: Tight Editorial Intro + Reserved Media Frame */}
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

          <figure className="revathon-about__media">
            <div className="revathon-about__media-frame">
              {media?.src ? (
                <img
                  src={media.src}
                  alt={media.alt}
                  loading="lazy"
                  decoding="async"
                />
              ) : (
                <SchematicWireframe spec={media?.spec ?? '4:3 Frame'} />
              )}
            </div>
            {media?.caption && (
              <figcaption className="revathon-about__media-caption">
                {media.caption}
              </figcaption>
            )}
          </figure>
        </div>

        {/* Methodology: Desktop Sticky Morphing CAD Stage + Scrollable Compact Phases */}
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
              <CycleSchematic
                mode={activePhase?.mode ?? 'explode'}
                accent={activePhase?.accent ?? 'red'}
                size="lg"
              />
              <div className="revathon-about__cad-readout">
                <span>State // {activePhase?.code}</span>
                <span>{activePhase?.label}</span>
              </div>
            </div>

            <nav className="revathon-about__rail-nav" aria-label="Methodology stages">
              <div className="revathon-about__rail-track" aria-hidden="true">
                <span className="revathon-about__rail-fill" />
              </div>

              <ol className="revathon-about__rail-list">
                {phases.map((phase, index) => {
                  const state =
                    index === activeIndex
                      ? 'active'
                      : index < activeIndex
                        ? 'passed'
                        : 'idle'

                  return (
                    <li key={phase.id}>
                      <button
                        type="button"
                        className="revathon-about__rail-item"
                        data-state={state}
                        data-accent={phase.accent}
                        aria-current={index === activeIndex ? 'step' : undefined}
                        onClick={() => scrollToPhase(index)}
                      >
                        <span className="revathon-about__rail-dot" aria-hidden="true" />
                        <span className="revathon-about__rail-code">{phase.code}</span>
                        <span className="revathon-about__rail-label">{phase.label}</span>
                      </button>
                    </li>
                  )
                })}
              </ol>
            </nav>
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

                      <div className="revathon-about__stage-mini-cad">
                        <CycleSchematic
                          mode={phase.mode}
                          accent={phase.accent}
                          size="sm"
                        />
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

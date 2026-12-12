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

    // Track which phase card sits in the focal band of the viewport.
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
        rootMargin: '-28% 0px -44% 0px',
        threshold: [0.1, 0.35, 0.65],
      },
    )

    stageEls.forEach((el) => activeObserver.observe(el))

    // Fallback entry reveal only when native CSS view-timeline + animation-range are unsupported.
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
        {/* Top Split: Editorial Intro + Reserved Media Frame */}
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

        {/* Bottom Scroll-Driven Methodology: Sticky Index Rail + Progressive Stages */}
        <div
          className="revathon-about__cycle"
          style={{ '--ab-progress': progressRatio }}
        >
          <aside className="revathon-about__rail" aria-label="Methodology progress">
            <div className="revathon-about__rail-head">
              <span className="revathon-about__rail-kicker">Core Cycle</span>
              <h3 className="revathon-about__rail-title">
                Reverse. <span>Rethink.</span> Rebuild.
              </h3>
              <p className="revathon-about__rail-note">
                Scroll through the three stages teams work through during the hackathon.
              </p>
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
                    <header className="revathon-about__stage-head">
                      <p className="revathon-about__stage-kicker">
                        <span className="revathon-about__stage-led" aria-hidden="true" />
                        <span>
                          Phase {phase.code} // {phase.label}
                        </span>
                      </p>
                      <span className="revathon-about__stage-num" aria-hidden="true">
                        {phase.code}
                      </span>
                    </header>

                    <h4 className="revathon-about__stage-title">{phase.headline}</h4>
                    <p className="revathon-about__stage-desc">{phase.description}</p>

                    <ul className="revathon-about__checkpoints">
                      {phase.checkpoints.map((item) => (
                        <li key={item}>
                          <span className="revathon-about__tick" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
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

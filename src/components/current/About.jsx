import { useCallback, useEffect, useRef, useState } from 'react'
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

function PhaseDiagram({ activeIndex, phases }) {
  return (
    <div className="revathon-about__diagram" aria-hidden="true">
      <div className="revathon-about__diagram-label">Cycle // System Loop</div>
      <ol className="revathon-about__nodes">
        {phases.map((phase, idx) => {
          const isCurrent = idx === activeIndex
          const isCompleted = idx < activeIndex
          return (
            <li
              key={phase.id}
              className="revathon-about__node"
              data-state={isCurrent ? 'active' : isCompleted ? 'passed' : 'idle'}
              data-accent={phase.accent}
            >
              <span className="revathon-about__node-dot" />
              <span className="revathon-about__node-code">{phase.code}</span>
              <span className="revathon-about__node-name">{phase.label}</span>
            </li>
          )
        })}
      </ol>
    </div>
  )
}

function PhasePanel({ phase, activeIndex, phases, isSelected, onBeforeMatch }) {
  const panelRef = useRef(null)

  // Handle `hidden="until-found"` in browsers that support it without fighting React's boolean `hidden`.
  useEffect(() => {
    const el = panelRef.current
    if (!el) return

    if (isSelected) {
      el.removeAttribute('hidden')
    } else {
      el.setAttribute('hidden', 'until-found')
    }

    const handleBeforeMatch = () => {
      onBeforeMatch(phase.id)
    }
    el.addEventListener('beforematch', handleBeforeMatch)
    return () => el.removeEventListener('beforematch', handleBeforeMatch)
  }, [isSelected, onBeforeMatch, phase.id])

  return (
    <div
      ref={panelRef}
      id={`about-panel-${phase.id}`}
      role="tabpanel"
      aria-labelledby={`about-tab-${phase.id}`}
      tabIndex={isSelected ? 0 : undefined}
      hidden={!isSelected}
      className="revathon-about__tabpanel"
    >
      {/* Inner wrapper holds padding/border/surface so hidden="until-found" never paints an empty strip */}
      <div className="revathon-about__stage" data-accent={phase.accent}>
        <div className="revathon-about__stage-copy">
          <p className="revathon-about__stage-kicker">
            <span className="revathon-about__stage-led" aria-hidden="true" />
            <span>
              Phase {phase.code} // {phase.label}
            </span>
          </p>
          <h3 className="revathon-about__stage-title">{phase.headline}</h3>
          <p className="revathon-about__stage-desc">{phase.description}</p>

          <ul className="revathon-about__checkpoints">
            {phase.checkpoints.map((item) => (
              <li key={item}>
                <span className="revathon-about__tick" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <PhaseDiagram activeIndex={activeIndex} phases={phases} />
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
  const [activePhaseId, setActivePhaseId] = useState(phases[0]?.id ?? 'reverse')
  const tabRefs = useRef([])

  const selectPhaseByIndex = useCallback(
    (nextIndex, moveFocus = false) => {
      const clamped = (nextIndex + phases.length) % phases.length
      const nextPhase = phases[clamped]
      if (!nextPhase) return
      setActivePhaseId(nextPhase.id)
      const tabEl = tabRefs.current[clamped]
      if (moveFocus && tabEl) {
        tabEl.focus()
      }
      tabEl?.scrollIntoView({ block: 'nearest', inline: 'nearest' })
    },
    [phases],
  )

  const handleTabKeyDown = useCallback(
    (index, event) => {
      switch (event.key) {
        case 'ArrowRight':
        case 'ArrowDown':
          event.preventDefault()
          selectPhaseByIndex(index + 1, true)
          break
        case 'ArrowLeft':
        case 'ArrowUp':
          event.preventDefault()
          selectPhaseByIndex(index - 1, true)
          break
        case 'Home':
          event.preventDefault()
          selectPhaseByIndex(0, true)
          break
        case 'End':
          event.preventDefault()
          selectPhaseByIndex(phases.length - 1, true)
          break
        default:
          break
      }
    },
    [phases.length, selectPhaseByIndex],
  )

  const handleBeforeMatch = useCallback((phaseId) => {
    setActivePhaseId(phaseId)
  }, [])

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

        {/* Bottom Interactive 3-Phase Breakdown */}
        <div className="revathon-about__methodology">
          <div
            className="revathon-about__tablist"
            role="tablist"
            aria-label="Reverse engineering methodology"
          >
            {phases.map((phase, index) => {
              const isSelected = phase.id === activePhaseId
              return (
                <button
                  key={phase.id}
                  ref={(el) => {
                    tabRefs.current[index] = el
                  }}
                  id={`about-tab-${phase.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  tabIndex={isSelected ? 0 : -1}
                  className="revathon-about__tab"
                  data-accent={phase.accent}
                  onClick={() => selectPhaseByIndex(index, false)}
                  onKeyDown={(e) => handleTabKeyDown(index, e)}
                >
                  <span className="revathon-about__tab-code" aria-hidden="true">
                    {phase.code}
                  </span>
                  <span className="revathon-about__tab-label">{phase.label}</span>
                </button>
              )
            })}
          </div>

          <div className="revathon-about__panels">
            {phases.map((phase, index) => (
              <PhasePanel
                key={phase.id}
                phase={phase}
                activeIndex={index}
                phases={phases}
                isSelected={phase.id === activePhaseId}
                onBeforeMatch={handleBeforeMatch}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

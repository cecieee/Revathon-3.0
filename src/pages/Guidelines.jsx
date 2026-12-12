import { useEffect, useState } from 'react'
import './Guidelines.css'

// NOTE: content below is placeholder until the organizing team confirms it.
// Later, move `sections` into src/data/revathon3.js (as per the README).
const TBC = 'To be confirmed by the organizing team.'

const sections = [
  {
    id: 'rules',
    title: 'Competition rules',
    confirmed: false,
    items: [TBC],
  },
  {
    id: 'participants',
    title: 'Participant instructions',
    confirmed: false,
    items: [TBC],
  },
  {
    id: 'eligibility',
    title: 'Eligibility and participation',
    confirmed: false,
    items: ['Eligibility and team size: to be confirmed.'],
  },
  {
    id: 'challenge',
    title: 'Challenge guidelines',
    confirmed: false,
    items: [
      'Reverse: observe and analyse an existing system, identify its components, understand their functionality and investigate how they interact.',
      'Rethink: question the existing design and logic, identify limitations and explore alternative approaches or improvements.',
      'Rebuild: reconstruct, modify or improve the system and validate the resulting solution.',
      'The technical challenge itself: to be confirmed.',
    ],
  },
  {
    id: 'other',
    title: 'Other information',
    confirmed: false,
    items: [TBC],
  },
]

// The four "hidden detail" colours, cycled across sections.
const LEDS = ['red', 'blue', 'green', 'yellow']

export default function Guidelines() {
  const [lit, setLit] = useState(false)

  // Light up each section's LED the first time it scrolls into view.
  useEffect(() => {
    const els = document.querySelectorAll('.gd-section')
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add('is-seen')
        }),
      { threshold: 0.35 },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <main className="gd">
      <header className="gd-head">
        <h1 className="gd-title">Guidelines</h1>
        <p className="gd-sub">
          Everything you need to know before you take the system apart.
        </p>

        {/* Hidden detail: click the four lights. */}
        <button
          type="button"
          className={`gd-leds ${lit ? 'is-lit' : ''}`}
          onClick={() => setLit((v) => !v)}
          aria-pressed={lit}
          aria-label="Toggle indicator lights"
        >
          {LEDS.map((c) => (
            <span key={c} className={`gd-led gd-led--${c}`} aria-hidden="true" />
          ))}
          <span className="gd-leds-note" aria-hidden="true">
            Reverse. Rethink. Rebuild.
          </span>
        </button>
      </header>

      <div className="gd-body">
        <nav className="gd-index" aria-label="Guidelines sections">
          {sections.map((s, i) => (
            <a key={s.id} href={`#${s.id}`} className={`gd-link gd-led--${LEDS[i % 4]}`}>
              <span className="gd-dot" aria-hidden="true" />
              {s.title}
            </a>
          ))}
        </nav>

        <div className="gd-sections">
          {sections.map((s, i) => (
            <details
              key={s.id}
              id={s.id}
              className={`gd-section gd-led--${LEDS[i % 4]}`}
              open={i === 0}
            >
              <summary>
                <span className="gd-dot" aria-hidden="true" />
                <span className="gd-section-title">{s.title}</span>
                <span className={`gd-status ${s.confirmed ? 'ok' : 'pending'}`}>
                  {s.confirmed ? 'Confirmed' : 'Pending'}
                </span>
              </summary>
              <ul>
                {s.items.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </details>
          ))}
        </div>
      </div>
    </main>
  )
}
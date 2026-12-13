import { useEffect, useRef, useState } from 'react'
import './Winners.css'

// Order is 2nd, 1st, 3rd so that 1st sits in the middle
const teams = [
  { place: '2nd', photo: '2nd.jpg', names: ['Member name', 'Member name'] },
  { place: '1st', photo: '1st.jpg', names: ['Member name', 'Member name'] },
  { place: '3rd', photo: '3rd.jpg', names: ['Member name', 'Member name'] },
]

export default function Winners() {
  const sectionRef = useRef(null)
  const [shown, setShown] = useState(false)

  // lift the covers once the cards are on screen
  useEffect(() => {
    const watcher = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true)
          watcher.disconnect()
        }
      },
      { threshold: 0.4 },
    )
    watcher.observe(sectionRef.current)
    return () => watcher.disconnect()
  }, [])

  return (
    <section className={`r2-winners ${shown ? 'shown' : ''}`}>
      {/* makes the hover border crackle like electricity */}
      <svg width="0" height="0" aria-hidden="true">
        <filter id="r2-zap" x="-20%" y="-20%" width="140%" height="140%">
          <feTurbulence type="turbulence" baseFrequency="0.03" numOctaves="3" result="noise">
            <animate attributeName="seed" from="1" to="30" dur="2s" repeatCount="indefinite" />
          </feTurbulence>
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="14" />
        </filter>
      </svg>

      <h2>
        <span>Winners</span> of Rev-a-thon 2.0
      </h2>

      <div className="r2-podium" ref={sectionRef}>
        {teams.map((t) => (
          <article className={`r2-team r2-team-${t.place}`} key={t.place} tabIndex="0">
            <div className="r2-team-zap" />
            <div className="r2-team-nodes" />
            <div className="r2-team-inner">
              <div className="r2-team-photo">
                <div style={{ backgroundImage: `url(/assets/revathon2/${t.photo})` }} />
                <span>{t.place}</span>
              </div>
              <ul>
                {t.names.map((name, i) => (
                  <li key={i}>{name}</li>
                ))}
              </ul>
              <div className="r2-team-cover">
                <b>{t.place}</b>
                <small>Place</small>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
import { useEffect, useRef } from 'react'
import samurai from '../../assets/revathon3/guidelines/samurai.webp'
import './Hero.css'

// The mansion, drawn as a grid: tiled lines inside the building shape.
// No image file needed.
function Castle() {
  return (
    <svg className="r2-castle" viewBox="0 0 800 360" aria-hidden="true">
      <defs>
        <pattern id="r2-cell" width="16" height="16" patternUnits="userSpaceOnUse">
          <path d="M16 0H0V16" fill="none" stroke="#a40d0d" strokeWidth=".7" />
        </pattern>
        <g id="r2-building">
          <rect x="40" y="330" width="720" height="20" />
          <rect x="90" y="246" width="620" height="84" />
          <path d="M8 182C60 214 120 214 200 206L600 206C680 214 740 214 792 182C770 236 700 244 640 246L160 246C100 244 30 236 8 182Z" />
          <rect x="240" y="168" width="320" height="38" />
          <path d="M150 112C190 138 250 138 300 130L500 130C550 138 610 138 650 112C636 158 590 166 550 168L250 168C210 166 164 158 150 112Z" />
          <rect x="300" y="110" width="200" height="20" />
          <path d="M250 64C275 82 310 84 335 78L465 78C490 84 525 82 550 64C540 100 510 108 485 110L315 110C290 108 260 100 250 64Z" />
        </g>
      </defs>
      <use href="#r2-building" className="tint" />
      <use href="#r2-building" className="lines" />
      <path className="pillars" d="M120 250V330M190 250V330M260 250V330M330 250V330M400 250V330M470 250V330M540 250V330M610 250V330M680 250V330" />
    </svg>
  )
}

export default function Hero() {
  const scrollRef = useRef(null)

  // --p goes from 0 to 1 as you scroll through the hero.
  // The robot fades in and the grid turns into a mansion; the eyes are always lit.
  useEffect(() => {
    const update = () => {
      const el = scrollRef.current
      const distance = el.offsetHeight - window.innerHeight
      const progress = -el.getBoundingClientRect().top / distance
      el.style.setProperty('--p', Math.min(Math.max(progress, 0), 1))
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  return (
    <div className="r2-hero-scroll" ref={scrollRef}>
      <section className="r2-hero">
        <div className="r2-grid" aria-hidden="true" />
        <Castle />
        <div className="r2-haze" aria-hidden="true" />
        <div className="r2-floor" aria-hidden="true" />

        <div className="r2-hero-text">
          <h1>Rev-a-thon 2.0</h1>
          <p className="r2-tagline">
            <span className="r2-mirror">Reverse</span> the flow
            <br />
            Reveal <span className="r2-logic">the logic</span>
          </p>
        </div>

        <div className="r2-figure">
          <img className="r2-body" src={samurai} alt="Robot samurai" />
          <div className="r2-glow" aria-hidden="true">
            <img className="r2-eye-left" src={samurai} alt="" />
            <img className="r2-eye-right" src={samurai} alt="" />
          </div>
        </div>
      </section>
    </div>
  )
}
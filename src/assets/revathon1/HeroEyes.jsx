import { useEffect, useRef } from 'react'
import samurai from '../../assets/revathon3/guidelines/samurai.webp'
import './Hero.css'
import './HeroOptions.css'

export default function HeroEyes() {
  const wrapRef = useRef(null)
  const bodyRef = useRef(null)

  // The body fades in as you scroll through the hero
  useEffect(() => {
    const fade = () => {
      const wrap = wrapRef.current
      const distance = wrap.offsetHeight - window.innerHeight
      const progress = -wrap.getBoundingClientRect().top / distance
      bodyRef.current.style.opacity = Math.min(Math.max(progress, 0), 1)
    }
    fade()
    window.addEventListener('scroll', fade, { passive: true })
    return () => window.removeEventListener('scroll', fade)
  }, [])

  return (
    <div className="r2-eyes-scroll" ref={wrapRef}>
      <section className="r2-hero r2-eyes">
        <div>
          <h1>Rev-a-thon 2.0</h1>
          <p className="r2-tagline">
            <span className="r2-mirror">Reverse</span> the flow
            <br />
            Reveal <span className="r2-logic">the logic</span>
          </p>
        </div>

        <div className="r2-figure">
          <img ref={bodyRef} src={samurai} alt="Robot samurai" />
          <div className="r2-glow">
            <img className="r2-eye-left" src={samurai} alt="" />
            <img className="r2-eye-right" src={samurai} alt="" />
          </div>
        </div>
      </section>
    </div>
  )
}

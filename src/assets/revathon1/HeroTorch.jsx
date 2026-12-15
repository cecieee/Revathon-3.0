import { useRef } from 'react'
import samurai from '../../assets/revathon3/guidelines/samurai.webp'
import './Hero.css'
import './HeroOptions.css'

export default function HeroTorch() {
  const botRef = useRef(null)

  // Move the light to wherever the cursor or finger is
  const shine = (e) => {
    const box = botRef.current.getBoundingClientRect()
    botRef.current.style.setProperty('--mx', `${e.clientX - box.left}px`)
    botRef.current.style.setProperty('--my', `${e.clientY - box.top}px`)
  }

  return (
    <section className="r2-hero" onPointerMove={shine} onPointerDown={shine}>
      <div>
        <h1>Rev-a-thon 2.0</h1>
        <p className="r2-tagline">
          <span className="r2-mirror">Reverse</span> the flow
          <br />
          Reveal <span className="r2-logic">the logic</span>
        </p>
      </div>

      <div className="r2-figure" ref={botRef}>
        <img className="r2-shadow" src={samurai} alt="Robot samurai" />
        <img className="r2-lit" src={samurai} alt="" />
      </div>
    </section>
  )
}

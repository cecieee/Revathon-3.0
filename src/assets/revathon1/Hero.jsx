import samurai from '../../assets/revathon3/guidelines/samurai.webp'
import './Hero.css'

// How far each slice of the robot slides when it comes apart, in px
const slices = [-40, 30, -22, 36, -30]

export default function Hero() {
  return (
    <section className="r2-hero">
      <div className="r2-hero-text">
        <h1>Rev-a-thon 2.0</h1>
        <p className="r2-tagline">
          <span className="r2-mirror">Reverse</span> the flow
          <br />
          Reveal <span className="r2-logic">the logic</span>
        </p>
      </div>

      <div className="r2-bot" tabIndex="0" role="img" aria-label="Robot samurai">
        {slices.map((x, i) => (
          <img
            key={i}
            src={samurai}
            alt=""
            style={{
              '--x': `${x}px`,
              clipPath: `inset(${i * 20}% 0 ${80 - i * 20}% 0)`,
            }}
          />
        ))}
      </div>
    </section>
  )
}

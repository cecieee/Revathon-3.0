import { organizerLogos } from '../../data/revathon3Organizers.js'
import './Organizers.css'

function LogoRow({ logos, variant }) {
  return (
    <ul className={`revathon-organizers__logos revathon-organizers__logos--${variant}`}>
      {logos.map(({ id, name, src, width, height }) => (
        <li key={id} data-logo={id}>
          <img src={src} alt={name} width={width} height={height} decoding="async" />
        </li>
      ))}
    </ul>
  )
}

export default function Organizers({ organizers = organizerLogos, partners = [] }) {
  return (
    <section id="organizers" className="revathon-organizers" aria-labelledby="organizers-heading">
      <h2 id="organizers-heading">Organizers</h2>
      <LogoRow logos={organizers} variant="organizers" />

      {partners.length > 0 && (
        <section className="revathon-organizers__partners" aria-labelledby="organizers-partners-heading">
          <h3 id="organizers-partners-heading">
            Robotics and Hardware <span>Partners</span>
          </h3>
          <LogoRow logos={partners} variant="partners" />
        </section>
      )}
    </section>
  )
}

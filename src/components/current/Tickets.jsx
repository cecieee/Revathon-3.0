import rasBand from '../../assets/revathon3/tickets/ras-wristband.webp'
import ieeeBand from '../../assets/revathon3/tickets/ieee-wristband.webp'
import nonIeeeBand from '../../assets/revathon3/tickets/non-ieee-wristband.webp'
import DitherVeil from './tickets/DitherVeil.jsx'
import './Tickets.css'

const wristbands = [
  { id: 'ras', image: rasBand, height: 490, category: 'IEEE RAS Members', price: '₹100' },
  { id: 'ieee', image: ieeeBand, height: 714, category: 'IEEE Members', price: '₹100' },
  { id: 'nonIeee', image: nonIeeeBand, height: 444, category: 'Non-IEEE Members', price: '₹200' },
]

export default function Tickets({ id = 'tickets', tiers = {}, showDemoPrices = true }) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="revathon-tickets">
      <h2 id={`${id}-heading`} className="revathon-tickets__heading">
        Get <span>Tickets</span>
      </h2>

      <ul className="revathon-tickets__tiers">
        {wristbands.map((band) => {
          const { category = band.category, price = showDemoPrices ? band.price : null, registrationUrl } =
            tiers[band.id] ?? {}
          const isIeee = band.id === 'ieee'

          return (
            <li className="revathon-tickets__tier" key={band.id}>
              <div className="revathon-tickets__stage">
                <DitherVeil src={band.image} width={1440} height={band.height} label={category} />
              </div>
              <h3>{category}</h3>
              {price != null && <p className="revathon-tickets__price">{price}</p>}
              {registrationUrl ? (
                <a className={isIeee ? 'revathon-tickets__cta' : 'revathon-tickets__link'} href={registrationUrl}>
                  {isIeee ? 'Register Now' : 'Register'}
                  <span className="revathon-tickets__sr"> for {category}</span>
                </a>
              ) : isIeee && (
                <button className="revathon-tickets__cta" type="button" disabled>Register Now</button>
              )}
            </li>
          )
        })}
      </ul>
    </section>
  )
}

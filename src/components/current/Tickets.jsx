import rasFront from '../../assets/revathon3/tickets/ras100.webp'
import rasBack from '../../assets/revathon3/tickets/ras100back.webp'
import ieeeFront from '../../assets/revathon3/tickets/ieee150.webp'
import ieeeBack from '../../assets/revathon3/tickets/ieee150back.webp'
import nonIeeeFront from '../../assets/revathon3/tickets/nieee200.webp'
import nonIeeeBack from '../../assets/revathon3/tickets/nieee200back.webp'
import FlipCard from './tickets/FlipCard.jsx'
import './Tickets.css'

const cards = [
  { label: 'IEEE RAS Members, ₹100', front: rasFront, back: rasBack },
  { label: 'IEEE Members, ₹150', front: ieeeFront, back: ieeeBack },
  { label: 'Non-IEEE Members, ₹200', front: nonIeeeFront, back: nonIeeeBack },
]

export default function Tickets({ id = 'tickets', tiers = {}, registrationUrl = tiers.ieee?.registrationUrl }) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="revathon-tickets">
      <h2 id={`${id}-heading`} className="revathon-tickets__heading">
        Get <span>Tickets</span>
      </h2>

      <ul className="revathon-tickets__tiers">
        {cards.map(({ label, front, back }) => (
          <li key={label}>
            <FlipCard label={label} front={front} back={back} />
          </li>
        ))}
      </ul>

      {registrationUrl ? (
        <a className="revathon-tickets__cta" href={registrationUrl}>Register Now</a>
      ) : (
        <button className="revathon-tickets__cta" type="button" disabled>Register Now</button>
      )}
    </section>
  )
}

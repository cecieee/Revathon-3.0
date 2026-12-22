import rasFront from '../../assets/revathon3/tickets/ras100.webp'
import rasBack from '../../assets/revathon3/tickets/ras100back.webp'
import ieeeFront from '../../assets/revathon3/tickets/ieee150.webp'
import ieeeBack from '../../assets/revathon3/tickets/ieee150back.webp'
import nonIeeeFront from '../../assets/revathon3/tickets/nieee200.webp'
import nonIeeeBack from '../../assets/revathon3/tickets/nieee200back.webp'
import FlipCard from './tickets/FlipCard.jsx'
import SpecularButton from './tickets/SpecularButton.jsx'
import './Tickets.css'

const cards = [
  { category: 'IEEE RAS Members', price: '₹100', access: 'Members Only', front: rasBack, back: rasFront },
  { category: 'IEEE Members', price: '₹150', access: 'Standard Access', front: ieeeBack, back: ieeeFront },
  { category: 'Non-IEEE Members', price: '₹200', access: 'Open Access', front: nonIeeeBack, back: nonIeeeFront },
]

const REGISTRATION_URL = 'https://forms.gle/75iz7AVxSNPN5oJw6'

export default function Tickets({ id = 'tickets', tiers = {}, registrationUrl = tiers.ieee?.registrationUrl ?? REGISTRATION_URL }) {
  const isRegistrationOpen = Boolean(registrationUrl)

  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="revathon-tickets">
      <h2 id={`${id}-heading`} className="revathon-tickets__heading">
        Get <span>Tickets</span>
      </h2>

      <ul className="revathon-tickets__tiers">
        {cards.map(({ category, price, access, front, back }) => (
          <li key={category}>
            <FlipCard label={`${category}, ${price}`} front={front} back={back} />
            <h3 className="revathon-tickets__category">{category}</h3>
            <p className="revathon-tickets__access">{access}</p>
          </li>
        ))}
      </ul>

      <SpecularButton
        className="revathon-tickets__cta"
        href={registrationUrl}
        disabled={!isRegistrationOpen}
        target={isRegistrationOpen ? '_blank' : undefined}
        rel={isRegistrationOpen ? 'noopener noreferrer' : undefined}
        aria-label={isRegistrationOpen ? 'Register (opens in a new tab)' : undefined}
        radius={8}
        tint="#160b0f"
        tintOpacity={0.92}
        baseColor="#70404b"
        proximity={120}
      >
        Register
      </SpecularButton>
    </section>
  )
}

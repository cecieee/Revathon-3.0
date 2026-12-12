import { organizerLogos, previewPartnerLogos } from '../../data/revathon3Organizers.js'
import './Organizers.css'

function LogoCard({ item, index, showTag }) {
  const { id, name, src, width, height, href, tag, accent = 'red' } = item
  const code = String(index + 1).padStart(2, '0')

  const inner = (
    <span className="revathon-organizers__frame" data-accent={accent}>
      <span className="revathon-organizers__led" aria-hidden="true" />
      <span className="revathon-organizers__code" aria-hidden="true">
        {showTag && tag ? tag : code}
      </span>
      <span className="revathon-organizers__logo-box">
        <img src={src} alt={name} width={width} height={height} decoding="async" />
      </span>
    </span>
  )

  return (
    <li data-logo={id}>
      {href ? (
        <a
          className="revathon-organizers__link"
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${name} (opens in a new tab)`}
        >
          {inner}
        </a>
      ) : (
        inner
      )}
    </li>
  )
}

function LogoRow({ logos, variant, showTag = false }) {
  return (
    <ul className={`revathon-organizers__logos revathon-organizers__logos--${variant}`}>
      {logos.map((item, index) => (
        <LogoCard key={item.id} item={item} index={index} showTag={showTag} />
      ))}
    </ul>
  )
}

export default function Organizers({
  organizers = organizerLogos,
  partners = previewPartnerLogos,
}) {
  return (
    <section
      id="organizers"
      className="revathon-organizers"
      aria-labelledby="organizers-heading"
    >
      <div className="revathon-organizers__slash" aria-hidden="true" />

      <div className="revathon-organizers__inner">
        <header className="revathon-organizers__header">
          <p className="revathon-organizers__eyebrow">
            <span className="revathon-organizers__pulse" aria-hidden="true" />
            <span>HOSTED BY // IEEE SB CEC</span>
          </p>
          <h2 id="organizers-heading" className="revathon-organizers__heading">
            Event <span>Organizers</span>
          </h2>
        </header>

        <LogoRow logos={organizers} variant="organizers" />

        {partners.length > 0 && (
          <section
            id="sponsors"
            className="revathon-organizers__partners"
            aria-labelledby="organizers-partners-heading"
          >
            <header className="revathon-organizers__header">
              <p className="revathon-organizers__eyebrow">
                <span className="revathon-organizers__pulse" aria-hidden="true" />
                <span>TECHNOLOGY &amp; HARDWARE SUPPORT</span>
              </p>
              <h3
                id="organizers-partners-heading"
                className="revathon-organizers__heading revathon-organizers__heading--sub"
              >
                Sponsors &amp; <span>Partners</span>
              </h3>
            </header>
            <LogoRow logos={partners} variant="partners" showTag />
          </section>
        )}
      </div>
    </section>
  )
}

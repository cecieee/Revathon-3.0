import {
  arinjoPromotion,
  organizerLogos,
  previewPartnerLogos,
} from '../../data/revathon3Organizers.js'
import './Organizers.css'

function LogoCard({ item }) {
  const { id, name, src, width, height, href } = item

  const inner = (
    <span className="revathon-organizers__frame">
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
  promotion = arinjoPromotion,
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
              <h3
                id="organizers-partners-heading"
                className="revathon-organizers__heading revathon-organizers__heading--sub"
              >
                Technical <span>Partners</span>
              </h3>
            </header>
            <LogoRow logos={partners} variant="partners" showTag />
          </section>
        )}

        {promotion && (
          <aside className="revathon-organizers__promo" aria-labelledby="arinjo-promo-heading">
            <div className="revathon-organizers__promo-main">
              <h4 id="arinjo-promo-heading" className="revathon-organizers__promo-kicker">
                {promotion.label}{' '}
                <span className="revathon-organizers__promo-brand">{promotion.name}</span>
              </h4>
              <p className="revathon-organizers__promo-copy">{promotion.copy}</p>
            </div>
            <a
              className="revathon-organizers__promo-cta"
              href={promotion.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${promotion.buttonLabel}: ${promotion.name} (opens in a new tab)`}
            >
              <span>{promotion.buttonLabel}</span>
              <span className="revathon-organizers__promo-arrow" aria-hidden="true">
                ↗
              </span>
            </a>
          </aside>
        )}
      </div>
    </section>
  )
}

import { useEffect, useRef, useState } from 'react'
import './Footer.css'

const footerIcons = {
  email: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></>,
  instagram: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></>,
  linkedin: <><circle cx="5" cy="5" r="1.5" /><path d="M3.5 9h3v11h-3zM10 20V9h3v2a4 4 0 0 1 7 2.5V20h-3v-6a2 2 0 0 0-4 0v6z" /></>,
  facebook: <path fill="currentColor" stroke="none" d="M13.8 22v-8.8h3l.5-3.4h-3.5V7.6c0-1 .3-1.7 1.8-1.7h1.9v-3a24 24 0 0 0-2.8-.2c-2.8 0-4.8 1.7-4.8 4.9v2.2H7v3.4h2.9V22z" />,
}

function FooterIcon({ name }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {footerIcons[name]}
    </svg>
  )
}

function SamuraiAwakening({ artwork, awake }) {
  const {
    src, torsoSrc, headSrc, dormantHeadSrc, eyesSrc,
    eyeX = '50%', eyeY = '35%', eyeSpacing = '7%', neckPivot = '50% 60%',
    collarOverlap = '0%',
  } = artwork
  const hasRig = Boolean(torsoSrc && headSrc && dormantHeadSrc)
  const eyePositions = {
    '--footer-eye-left': `calc(${eyeX} - ${eyeSpacing})`,
    '--footer-eye-right': `calc(${eyeX} + ${eyeSpacing})`,
    '--footer-eye-y': eyeY,
    '--footer-neck': neckPivot,
    '--footer-collar-overlap': collarOverlap,
  }

  return (
    <div className="revathon-footer__samurai" data-awake={awake} aria-hidden="true" style={eyePositions}>
      {hasRig ? (
        <>
          <img className="revathon-footer__torso" src={torsoSrc} alt="" decoding="async" />
          <div className="revathon-footer__head">
            <img className="revathon-footer__head-down" src={dormantHeadSrc} alt="" decoding="async" />
            <img className="revathon-footer__head-up" src={headSrc} alt="" decoding="async" />
            <div className="revathon-footer__eyes" data-eye-matte={Boolean(eyesSrc)}>
              {eyesSrc && <img src={eyesSrc} alt="" decoding="async" />}
            </div>
          </div>
        </>
      ) : (
        <>
          <img className="revathon-footer__silhouette" src={src} alt="" decoding="async" />
          <div className="revathon-footer__eyes" />
        </>
      )}
    </div>
  )
}

export default function Footer({
  brand,
  tagline,
  artwork,
  email,
  contacts = [],
  socialLinks = [],
  copyright,
}) {
  const footerRef = useRef(null)
  const editionWordmark = typeof brand === 'string' ? brand.match(/^(.+) (\d+\.\d+)$/) : null
  const [awake, setAwake] = useState(false)
  const hasArt = Boolean(artwork?.src || (artwork?.torsoSrc && artwork.headSrc && artwork.dormantHeadSrc))

  useEffect(() => {
    if (!hasArt || !window.IntersectionObserver) return
    const observer = new IntersectionObserver(([entry]) => {
      // For stacked mobile footers, use the viewport as the maximum visible height.
      const available = Math.min(entry.boundingClientRect.height, entry.rootBounds?.height ?? window.innerHeight)
      const visible = available > 0 ? entry.intersectionRect.height / available : 0
      if (visible >= 0.4) setAwake(true)
      else if (visible <= 0.08) setAwake(false)
    }, { threshold: Array.from({ length: 51 }, (_, index) => index / 50) })
    observer.observe(footerRef.current)
    return () => observer.disconnect()
  }, [hasArt])

  return (
    <footer className="revathon-footer" ref={footerRef}>
      <div className="revathon-footer__slash" aria-hidden="true" />
      <div className="revathon-footer__inner">
        <div className="revathon-footer__columns" data-artwork={hasArt}>
          <div className="revathon-footer__identity">
            <p className="revathon-footer__brand">{brand}</p>
            {tagline && <p className="revathon-footer__tagline">{tagline}</p>}
          </div>

          {hasArt && <SamuraiAwakening artwork={artwork} awake={awake} />}

          <div className="revathon-footer__details">
            <h2>Connect with us</h2>
            {email && (
              <a className="revathon-footer__email" href={`mailto:${email}`}>
                <FooterIcon name="email" />
                {email}
              </a>
            )}
            {!email && !contacts.length && <p>Contact details to be announced.</p>}

            {socialLinks.length > 0 && (
              <nav aria-label="Social media">
                <ul className="revathon-footer__socials">
                  {socialLinks.map(({ label, icon, href }) => (
                    <li key={label}>
                      {href ? (
                        <a href={href} aria-label={label} className={footerIcons[icon] ? 'revathon-footer__social-icon' : undefined}>
                          {footerIcons[icon] ? <FooterIcon name={icon} /> : label}
                        </a>
                      ) : <span>{label} · pending</span>}
                    </li>
                  ))}
                </ul>
              </nav>
            )}

            {contacts.length > 0 && (
              <ul className="revathon-footer__contacts">
                {contacts.map(({ label, href, value }) => (
                  <li key={label}>
                    {value && <span className="revathon-footer__contact-name">{label}</span>}
                    {href ? <a href={href}>{value ?? label}</a> : value ?? label}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div className="revathon-footer__outline" aria-hidden="true">
          {editionWordmark ? <>{editionWordmark[1]}<br />{editionWordmark[2]}</> : brand}
        </div>
        <small className="revathon-footer__copyright">{copyright ?? `© ${brand}`}</small>
      </div>
    </footer>
  )
}

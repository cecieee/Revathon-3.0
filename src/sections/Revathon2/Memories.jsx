import { useEffect, useRef } from 'react'
import './Memories.css'

// Add or remove photos here, the scroll length adjusts by itself
// picks up every image in the gallery folder, in filename order
const photos = Object.values(
  import.meta.glob('../../assets/revathon2/gallery/*.{jpg,jpeg,png,webp}', {
    eager: true,
    import: 'default',
  }),
)
const STEP = (24 * Math.PI) / 180 // angle between two photos

export default function Memories() {
  const sectionRef = useRef(null)
  const cards = useRef([])

  useEffect(() => {
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let frame
    let pos = 0

    const draw = () => {
      // how far through this section we have scrolled, from 0 to 1
      const section = sectionRef.current
      const distance = section.offsetHeight - window.innerHeight
      const scrolled = -section.getBoundingClientRect().top / distance
      const progress = Math.min(Math.max((scrolled - 0.05) / 0.9, 0), 1)

      // ease towards the nearest photo, so it clicks into place
      const target = Math.round(progress * (photos.length - 1))
      const move = (target - pos) * 0.09
      pos += move
      const blur = calm ? 0 : Math.min(Math.abs(move) * 45, 9)

      cards.current.forEach((card, i) => {
        if (!card) return
        const d = i - pos
        const angle = d * STEP
        const radius = (card.offsetWidth * 1.08) / STEP
        const x = Math.sin(angle) * radius
        const z = (1 - Math.cos(angle)) * radius
        card.style.transform = `translate3d(${x}px, 0, ${z}px) rotateY(${-angle}rad)`
        card.style.opacity = Math.max(0, Math.min(1, (2.9 - Math.abs(d)) * 2))
        card.style.filter = `blur(${blur}px)`
        // light up the photo that is in the middle
        card.classList.toggle('lit', Math.abs(d) < 0.25)
      })

      frame = requestAnimationFrame(draw)
    }

    frame = requestAnimationFrame(draw)
    return () => cancelAnimationFrame(frame)
  }, [])

  return (
    <section
      className="r2-memories"
      ref={sectionRef}
      style={{ height: `${100 + photos.length * 50}vh` }}
    >
      <div className="r2-memories-view">
        <h2>
          <span>Memories</span> from Rev-a-thon 2.0
        </h2>

        <div className="r2-ring">
          {photos.map((photo, i) => (
            <div
              className="r2-ring-card"
              key={photo}
              ref={(el) => (cards.current[i] = el)}
              style={{ backgroundImage: `url("${photo}")` }}
              role="img"
              aria-label={`Rev-a-thon 2.0 memory ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
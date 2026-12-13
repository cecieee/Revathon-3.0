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
  const section = sectionRef.current
  let frame = 0
  let last = 0
  let pos = null
  let radius = 0

  // measure only on load and resize, not on every frame
  const measure = () => {
    radius = ((cards.current[0]?.offsetWidth || 0) * 1.08) / STEP
  }

  const getTarget = () => {
    const distance = section.offsetHeight - window.innerHeight
    const scrolled = -section.getBoundingClientRect().top / distance
    const progress = Math.min(Math.max((scrolled - 0.05) / 0.9, 0), 1)
    const raw = progress * (photos.length - 1)
    // soft click: always moves with the scroll, but lingers on each photo
    const base = Math.floor(raw)
    const f = raw - base
    return base + f * f * (3 - 2 * f)
  }

  const draw = (now) => {
    const dt = last ? Math.min(now - last, 50) : 16
    last = now
    const target = getTarget()

    // same speed on 60Hz and 120Hz screens
    if (pos === null || calm) pos = target
    else pos += (target - pos) * (1 - Math.exp(-dt / 70))
    if (Math.abs(target - pos) < 0.001) pos = target

    cards.current.forEach((card, i) => {
      if (!card) return
      const d = i - pos
      const opacity = Math.max(0, Math.min(1, (2.9 - Math.abs(d)) * 2))
      card.style.visibility = opacity ? 'visible' : 'hidden'
      if (!opacity) return
      const angle = d * STEP
      const x = Math.sin(angle) * radius
      const z = (1 - Math.cos(angle)) * radius
      card.style.transform = `translate3d(${x}px, 0, ${z}px) rotateY(${-angle}rad)`
      card.style.opacity = opacity
      card.classList.toggle('lit', Math.abs(d) < 0.25)
    })

    // stop the loop once settled
    if (pos !== target) frame = requestAnimationFrame(draw)
    else {
      frame = 0
      last = 0
    }
  }

  const wake = () => {
    if (!frame) frame = requestAnimationFrame(draw)
  }
  const resize = () => {
    measure()
    wake()
  }

  resize()
  window.addEventListener('scroll', wake, { passive: true, capture: true })
  window.addEventListener('resize', resize)
  return () => {
    cancelAnimationFrame(frame)
    window.removeEventListener('scroll', wake, { capture: true })
    window.removeEventListener('resize', resize)
  }
}, [])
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
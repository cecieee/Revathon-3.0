import { useEffect, useRef, useState } from 'react'
import './Gallery.css'
import './cta.css'

// Put photos in assets/revathon1/gallery/ and assets/revathon2/gallery/. They appear automatically.
const files = import.meta.glob('../../assets/revathon{1,2}/gallery/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG}', {
  eager: true,
  import: 'default',
})
const photosOf = (n) =>
  Object.keys(files).filter((p) => p.includes(`/revathon${n}/`)).sort().map((p) => files[p])

// temporary placeholders, used only while an edition has no real photos
const placeholders = (n) =>
  Array.from({ length: 10 }, (_, i) =>
    `data:image/svg+xml;utf8,${encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800"><rect width="100%" height="100%" fill="${i % 2 ? '#2a141a' : '#3a1820'}"/><text x="600" y="420" fill="#d9d2d4" font-family="sans-serif" font-size="64" text-anchor="middle">${n}.0 · Photo ${i + 1}</text></svg>`,
    )}`)

const GAP = 650 // depth between two photos (px)
// desktop only: where each photo sits off-centre (vw, vh)
const OFFSETS = [[16, 3], [-18, -5], [20, -6], [-14, 6], [18, 5], [-20, -3]]
const PHONE = '(max-width: 600px)'
const clamp = (v, a = 0, b = 1) => Math.min(Math.max(v, a), b)

/* Desktop: photos fly past the sides of the camera.
   Phone: one centred photo at a time, which holds still before the next flies in. */
function Dolly({ photos, edition, onOpen }) {
  const track = useRef(null)
  const stage = useRef(null)
  const items = useRef([])

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const phoneQuery = window.matchMedia(PHONE)
    const last = Math.max(photos.length - 1, 0)
    let raf
    let current = 0 // smoothed progress
    let drawn = '' // what is on screen now, so we skip repeat work

    // where the camera is for a given progress
    const cameraAt = (progress, phone) => {
      const p = progress * last
      if (!phone) return p * GAP
      const step = Math.floor(p)
      // hold for the first and last 30% of each step, fly during the middle 40%
      const m = clamp((p - step - 0.3) / 0.4)
      return (step + m * m * (3 - 2 * m)) * GAP
    }

    const draw = (camera, phone) => {
      items.current.forEach((el, i) => {
        if (!el) return
        const z = camera - i * GAP // > 0 means it is passing the camera
        let o, x, y
        if (phone) {
          o = clamp(1 - Math.abs(z) / (GAP * 0.8)) // neighbours stay hidden
          x = 0
          y = 0
        } else {
          o = clamp(z > 0 ? 1 - z / 420 : 1 + z / (GAP * 2.2))
          ;[x, y] = OFFSETS[i % OFFSETS.length]
        }
        el.style.visibility = o <= 0.01 ? 'hidden' : 'visible'
        el.style.opacity = o
        el.style.pointerEvents = z > -GAP * 0.4 && z < 150 ? 'auto' : 'none'
        if (o > 0.01) el.style.transform = `translate(-50%, -50%) translate3d(${x}vw, ${y}vh, ${z}px)`
      })
    }

    const tick = () => {
      raf = requestAnimationFrame(tick)
      const t = track.current
      const s = stage.current
      if (!t || !s) return

      const rect = t.getBoundingClientRect()
      if (rect.bottom <= 0 || rect.top >= window.innerHeight) return // off screen

      const phone = phoneQuery.matches
      // stage height stays steady when the phone's address bar hides or shows
      const target = clamp(-rect.top / Math.max(t.offsetHeight - s.offsetHeight, 1))
      current = reduce ? target : current + (target - current) * (phone ? 0.15 : 0.08)
      if (Math.abs(target - current) < 0.0001) current = target

      const camera = cameraAt(current, phone)
      const key = `${camera.toFixed(1)}-${phone}`
      if (key === drawn) return
      drawn = key
      draw(camera, phone)
    }

    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [photos.length])

  // desktop: the cursor steers the camera a little (--mx / --my from -1 to 1)
  const look = (e) => {
    if (e.pointerType !== 'mouse' || !stage.current) return
    const r = stage.current.getBoundingClientRect()
    stage.current.style.setProperty('--mx', (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3))
    stage.current.style.setProperty('--my', (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3))
  }
  const leave = () => {
    stage.current?.style.setProperty('--mx', '0')
    stage.current?.style.setProperty('--my', '0')
  }

  return (
    <div className="gl-track" ref={track} style={{ '--n': photos.length }}>
      <div className="gl-stage" ref={stage} onPointerMove={look} onPointerLeave={leave}>
        {photos.map((src, i) => (
          <button
            key={src}
            type="button"
            className="gl-card"
            ref={(el) => (items.current[i] = el)}
            onClick={() => onOpen(i)}
          >
            <img src={src} alt={`Rev-a-thon ${edition}.0, photo ${i + 1}`} decoding="async" />
          </button>
        ))}
      </div>
    </div>
  )
}

export default function Gallery() {
  const [edition, setEdition] = useState(2)
  const [view, setView] = useState(0) // which photo the full-size dialog shows
  const dialog = useRef(null)
  const real = photosOf(edition)
  const photos = real.length ? real : placeholders(edition)

  const open = (i) => {
    setView(i)
    dialog.current.showModal()
  }

  return (
    <section className="gl" id="gallery">
      <div className="gl-head">
        <h2 className="gl-title">Gallery</h2>
        <div className="gl-blades">
          {[2, 1].map((n) => (
            <button key={n} type="button" className="cta" aria-pressed={edition === n} onClick={() => setEdition(n)}>
              Rev-a-thon {n}.0
            </button>
          ))}
        </div>
      </div>

      {/* key = restart from photo 1 when the edition changes */}
      <Dolly key={edition} photos={photos} edition={edition} onOpen={open} />

      <dialog className="gl-view" ref={dialog} onClick={() => dialog.current.close()}>
        <img src={photos[view]} alt="" />
        <button type="button" className="cta">Close</button>
      </dialog>
    </section>
  )
}
import { useEffect, useRef, useState } from 'react'
import './Gallery.css'
import './Cta.css'

// Put photos in assets/revathon1/gallery/ and assets/revathon2/gallery/. They appear automatically.
const files = import.meta.glob('../../assets/revathon{1,2}/gallery/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG}', {
  eager: true,
  import: 'default',
})
const photosOf = (n) => Object.keys(files).filter((p) => p.includes(`/revathon${n}/`)).sort().map((p) => files[p])

// temporary placeholders, used only while an edition has no real photos
const placeholders = (n) => Array.from({ length: 10 }, (_, i) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="900"><rect width="100%" height="100%" fill="${i % 2 ? '#2a141a' : '#3a1820'}"/><text x="600" y="470" fill="#d9d2d4" font-family="sans-serif" font-size="64" text-anchor="middle">${n}.0 · Photo ${i + 1}</text></svg>`,
  )}`)

// depth between two photos (px). bigger = slower, more dramatic flight
const GAP = 650
// where each photo sits off-centre (vw, vh) so they fly past the sides of the camera
const OFFSETS = [[16, 3], [-18, -5], [20, -6], [-14, 6], [18, 5], [-20, -3]]
const clamp = (v, a, b) => Math.min(Math.max(v, a), b)

/* The whole effect in one idea: scrolling moves a camera forward along the depth axis.
   scroll -> progress (0..1) -> camera position -> each photo's distance from camera
   -> CSS perspective makes near photos big, we fade them as they pass or approach. */
function Dolly({ photos, edition, onOpen }) {
  const track = useRef(null)
  const stage = useRef(null)
  const items = useRef([])

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const last = Math.max(photos.length - 1, 0)
    let raf
    let current = 0 // smoothed progress so the flight feels floaty, not jumpy

    const tick = () => {
      const t = track.current
      if (t) {
        const rect = t.getBoundingClientRect()
        // only work while the gallery is actually on screen
        if (rect.bottom > 0 && rect.top < window.innerHeight) {
          const scrollable = Math.max(t.offsetHeight - window.innerHeight, 1)
          const target = clamp(-rect.top / scrollable, 0, 1)
          current = reduce ? target : current + (target - current) * 0.08
          const p = current * last
const step = Math.floor(p)
// first 30% and last 30% of each step: hold still. middle 40%: fly to the next
const m = clamp((p - step - 0.3) / 0.4, 0, 1)
const camera = (step + m * m * (3 - 2 * m)) * GAP
          const k = window.innerWidth < 600 ? 0.35 : 1 // less sideways drift on phones

          items.current.forEach((el, i) => {
            if (!el) return
            const z = camera - i * GAP // > 0 means it is passing the camera
            const o = clamp(1 - Math.abs(z) / (GAP * 0.8), 0, 1) // neighbours stay hidden
const [x, y] = OFFSETS[i % OFFSETS.length]
const d = Math.min(Math.abs(z) / GAP, 1) // 0 = current photo, so it sits dead centre
el.style.transform = `translate(-50%, -50%) translate3d(${x * k * d}vw, ${y * d}vh, ${z}px)`
            el.style.opacity = o
            el.style.visibility = o <= 0.01 ? 'hidden' : 'visible'
            // only photos near the camera can be clicked
            el.style.pointerEvents = z > -GAP * 0.4 && z < 150 ? 'auto' : 'none'
          })
        }
      }
      raf = requestAnimationFrame(tick)
    }

    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [photos.length])

  // the cursor steers the camera a little: --mx / --my run from -1 to 1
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
            <img src={src} alt={`Rev-a-thon ${edition}.0, photo ${i + 1}`} />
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

        {/* each edition tab is drawn as a blade that glints */}
        <div className="gl-blades">
  {[2, 1].map((n) => (
    <button key={n} type="button" className="cta" aria-pressed={edition === n} onClick={() => setEdition(n)}>
      Rev-a-thon {n}.0
    </button>
  ))}
</div>
      </div>

      {/* key = restart the flight from photo 1 when the edition changes */}
      <Dolly key={edition} photos={photos} edition={edition} onOpen={open} />

      <dialog className="gl-view" ref={dialog} onClick={() => dialog.current.close()}>
        <img src={photos[view]} alt="" />
        <button type="button" className="cta">Close</button>
      </dialog>
    </section>
  )
}
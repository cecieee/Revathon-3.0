import mansion from '../assets/revathon3/guidelines/mansion.webp'
import './Guidelines.css'

// NOTE: content below is placeholder until the organizing team confirms it.
// Later, move `sections` into src/data/revathon3.js (as per the README).
const TBC = 'To be confirmed by the organizing team.'

const sections = [
  { id: 'rules', title: 'Competition rules', items: [TBC] },
  { id: 'participants', title: 'Participant instructions', items: [TBC] },
  { id: 'eligibility', title: 'Eligibility and participation', items: ['Eligibility and team size: to be confirmed.'] },
  {
    id: 'challenge',
    title: 'Challenge guidelines',
    items: [
      'Reverse: observe and analyse an existing system, identify its components, understand their functionality and investigate how they interact.',
      'Rethink: question the existing design and logic, identify limitations and explore alternative approaches or improvements.',
      'Rebuild: reconstruct, modify or improve the system and validate the resulting solution.',
      'The technical challenge itself: to be confirmed.',
    ],
  },
  { id: 'other', title: 'Other information', items: [TBC] },
]

// small mansion pieces: [left %, top %, size px, tilt deg, crop x %, crop y %]
const SHARDS = [
  [6, 8, 70, 10, 20, 60], [17, 17, 36, 130, 55, 50], [10, 33, 52, 250, 80, 70], [20, 47, 30, 60, 35, 80],
  [5, 62, 84, 190, 65, 62], [15, 80, 44, 310, 45, 55], [88, 10, 58, 80, 70, 58], [78, 20, 32, 200, 25, 75],
  [91, 36, 76, 330, 85, 66], [79, 52, 40, 20, 50, 85], [87, 68, 62, 150, 30, 60], [76, 84, 34, 270, 60, 72],
]

// Mouse: hover or click. Touch and keyboard: tap / Enter, handled by <details> itself.
let hoverTimer

function stopHoverTimer() {
  clearTimeout(hoverTimer)
  hoverTimer = null
}

function openOnHover(e) {
  if (e.pointerType !== 'mouse') return
  const details = e.currentTarget.parentElement
  // don't restart the timer on every mouse movement
  if (details.open || details.dataset.clicked || hoverTimer) return
  hoverTimer = setTimeout(() => {
    hoverTimer = null
    details.open = true
    details.dataset.hoverAt = Date.now()
  }, 60)
}

// after the pointer leaves, hover can open this topic again
function resetHover(e) {
  stopHoverTimer()
  delete e.currentTarget.parentElement.dataset.clicked
}

// click opens and closes as usual
function handleClick(e) {
  const details = e.currentTarget.parentElement
  stopHoverTimer()
  details.dataset.clicked = 'yes' // so hover does not reopen what was just closed
  // a click right after hover opened it should not shut it again
  if (details.open && Date.now() - details.dataset.hoverAt < 400) e.preventDefault()
}

export default function Guidelines() {
  return (
    <main className="gd" style={{ '--img': `url(${mansion})` }}>
      <div className="gd-bits" aria-hidden="true">
        {SHARDS.map(([x, y, size, tilt, px, py], i) => (
          <i key={i} style={{ left: `${x}%`, top: `${y}%`, width: size, rotate: `${tilt}deg`,
            backgroundPosition: `${px}% ${py}%`, animationDelay: `-${i}s` }} />
        ))}
      </div>

      <header>
        <h1 className="gd-title">Event <span>Guidelines</span></h1>
      </header>

      <div className="gd-stage">
        <div className="gd-glass">
          {sections.map((s, i) => (
            <details key={s.id} id={s.id} name="guidelines" open={i === 0}>
              <summary onPointerMove={openOnHover} onPointerLeave={resetHover} onClick={handleClick}>{s.title}</summary>
              <ul>{s.items.map((t) => <li key={t}>{t}</li>)}</ul>
            </details>
          ))}
        </div>
      </div>
    </main>
  )
}
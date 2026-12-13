import './BehindTheScenes.css'

// The first photo is the big one, the fourth is the wide one
const photos = ['bts1.jpg', 'bts2.jpg', 'bts3.jpg', 'bts4.jpg']

export default function BehindTheScenes() {
  return (
    <section className="r2-bts">
      <h2>
        Behind the <span>Scenes</span>
      </h2>
      <div className="r2-bts-grid">
        {photos.map((photo, i) => (
          <div
            className="r2-bts-photo"
            key={photo}
            style={{ backgroundImage: `url(/assets/revathon2/${photo})` }}
            role="img"
            aria-label={`Behind the scenes ${i + 1}`}
          />
        ))}
      </div>
    </section>
  )
}
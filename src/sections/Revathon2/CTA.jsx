import './CTA.css'

// Put the real registration link here
const REGISTER_LINK = '#register'

export default function CTA() {
  return (
    <section className="r2-cta">
      <h2>
        <span>Ready for</span>
        Rev-a-thon <b>3.0</b>?
      </h2>
      <p>January 23 and 24, 2027. Join the next round of reverse engineering.</p>
      <a href={REGISTER_LINK}>Register now</a>
    </section>
  )
}
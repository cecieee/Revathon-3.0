import './Stats.css'

// Replace the two dashes with 2.0's real numbers
const stats = [
  { value: '—', suffix: '+', label: 'Participants' },
  { value: '—', suffix: '+', label: 'Teams' },
  { value: '24', label: 'Hours' },
  { prefix: '₹', value: '50', suffix: 'K', label: 'Prizes' },
]

export default function Stats() {
  return (
    <section className="r2-stats">
      {stats.map((s) => (
        <div className="r2-stat" key={s.label}>
          <p className="r2-stat-value">
            {s.prefix && <small>{s.prefix}</small>}
            {s.value}
            {s.suffix && <sup>{s.suffix}</sup>}
          </p>
          <p className="r2-stat-label">{s.label}</p>
        </div>
      ))}
    </section>
  )
}
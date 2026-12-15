import { useEffect, useRef } from 'react'
import './Winners.css'
import first from '../../assets/revathon1/winners/1st.webp'
import second from '../../assets/revathon1/winners/2nd.webp'
import third from '../../assets/revathon1/winners/3rd.webp'

// Order is 2nd, 1st, 3rd so that 1st sits in the middle
const teams = [
  { place: '2nd', photo: second, names: ['Arun A ', 'Alimtiyas S '] },
  { place: '1st', photo: first, names: ['Abhiram Chandrasenan ', 'Amil Mether ','Sabin K Santhosh','ChrisJamesAntony'] },
  { place: '3rd', photo: third, names: [' Afnan Yusaf', ' Salman Faris Illikkathod ',' Sumama Shuhaib '] },
]
export default function Winners() {
  const sectionRef = useRef(null)

  // lift each cover when its own card is on screen
  useEffect(() => {
    const watcher = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('shown')
            watcher.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.4 },
    )
    Array.from(sectionRef.current.children).forEach((card) => watcher.observe(card))
    return () => watcher.disconnect()
  }, [])

  return (
    <section className="r2-winners">
      <h2>
        <span>Winners</span> of Rev-a-thon 1.0
      </h2>

      <div className="r2-podium" ref={sectionRef}>
        {teams.map((t) => (
          <article className={`r2-team r2-team-${t.place}`} key={t.place} tabIndex="0">
            <div className="r2-team-inner">
              <div className="r2-team-photo">
              <div style={{ backgroundImage: `url("${t.photo}")` }} />
                <span>{t.place}</span>
              </div>
              <ul>
                {t.names.map((name, i) => (
                  <li key={i}>{name}</li>
                ))}
              </ul>
              <div className="r2-team-cover">
                <b>{t.place}</b>
                <small>Place</small>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
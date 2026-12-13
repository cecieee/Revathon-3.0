import { useEffect, useRef, useState } from 'react'
import './Winners.css'
import first from '../../assets/revathon2/winners/1st.jpeg'
import second from '../../assets/revathon2/winners/2nd.jpeg'
import third from '../../assets/revathon2/winners/3rd.jpeg'

// Order is 2nd, 1st, 3rd so that 1st sits in the middle
const teams = [
  { place: '2nd', photo: second, names: ['KS Kashiandh (CEK)', 'Devaj A K (CEK)','Navaneeth P (CEMP)','Anagha I (CEK)'] },
  { place: '1st', photo: first, names: ['Arun Aravindakshan (SCTCE)', 'Abijah Marshal Thomas (SCTCE)'] },
  { place: '3rd', photo: third, names: ['Linta Ann Benny (SJCET)', ' Aleena George (SJCET)',' Bijoy Benny (SJCET)'] },
]
export default function Winners() {
  const sectionRef = useRef(null)
  const [shown, setShown] = useState(false)

  // lift the covers once the cards are on screen
  useEffect(() => {
    const watcher = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true)
          watcher.disconnect()
        }
      },
      { threshold: 0.4 },
    )
    watcher.observe(sectionRef.current)
    return () => watcher.disconnect()
  }, [])

  return (
    <section className={`r2-winners ${shown ? 'shown' : ''}`}>
      <h2>
        <span>Winners</span> of Rev-a-thon 2.0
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
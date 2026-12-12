import './Partners.css'

const dir = '/assets/revathon2/logos'

const groups = [
  {
    title: 'Organized',
    accent: 'By',
    logos: [
      ['IEEE-logo-WHITE.png', 'IEEE'],
      ['ieee_sb_cec_logo_white.png', 'IEEE SB CEC'],
      ['RAS-white.png', 'IEEE Robotics and Automation Society'],
    ],
  },
  {
    title: 'Our',
    accent: 'Sponsors',
    logos: [
      ['quadratech.png', 'Quadratech'],
      ['Zentroniq.png', 'Zentroniq'],
    ],
  },
]

export default function Partners() {
  return (
    <section className="r2-partners">
      {groups.map((g) => (
        <div key={g.accent}>
          <h2>
            {g.title} <span>{g.accent}</span>
          </h2>
          <div className="r2-logos">
            {g.logos.map(([file, name]) => (
              <div className="r2-logo" key={file}>
                <img src={`${dir}/${file}`} alt={name} />
              </div>
            ))}
          </div>
        </div>
      ))}
    </section>
  )
}
import './About.css'
import aboutImage from '../../assets/revathon1/About-rev1.png'

export default function About() {
  return (
    <section  id="r2-about" className="r2-about">
      <div className="r2-about-text">
        <h2>
          <span>About</span>
          Rev-a-thon 1.0
        </h2>
        <p>
          <strong>REV-A-THON 1.0</strong> is a reverse-engineering based technical
          hackathon organized by the IEEE Robotics &amp; Automation Society Student
          Branch Chapter, College of Engineering Chengannur.
        </p>
        <p>
          Unlike traditional hackathons, this reverse hackathon begins by breaking
          systems apart, encouraging participants to <b>Reverse</b>, <b>Rethink</b>{' '}
          and <b>Rebuild</b>.
        </p>
        <p>
          It promotes collaboration, critical thinking and hands-on learning across
          robotics, electronics and embedded systems, turning analysis into
          innovation.
        </p>
      </div>

      <img
        className="r2-about-art"
        src={aboutImage}
        alt="Revathon 1.0 about section artwork"
      />
    </section>
  )
}
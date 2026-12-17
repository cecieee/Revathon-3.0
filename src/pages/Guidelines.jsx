import mansion from '../assets/revathon3/guidelines/mansion.webp'
import './Guidelines.css'

// Later, move `sections` into src/data/revathon3.js (as per the README).

const sections = [
  {
    id: 'rules',
    title: 'Competition rules',
    items: [
      'All registered teams must participate in the pre-event rounds conducted before the main event.',
      'Multiple pre-event challenges will be conducted to evaluate the teams’ performance, technical skills and problem-solving abilities.',
      'Points will be awarded based on the performance of teams in each pre-event round.',
      'The overall scores accumulated across the pre-event rounds will determine the qualification standings.',
      'The top 20 teams with the highest overall scores will qualify for the final 24-hour event.',
      'Teams that do not qualify for the final event will receive a full refund of their registration fee.',
      'The qualification process, evaluation and results will be determined by the organizing committee.',
      'The judges’ decisions regarding evaluation, scoring, qualification and results shall be final and binding.',
    ],
  },
  {
    id: 'participants',
    title: 'Participant instructions',
    items: [
      'Participants must ensure that their team is successfully registered before taking part in the pre-event rounds.',
      'All team members are expected to actively participate in the challenges and follow the instructions provided by the organizing committee.',
      'The required bot will be provided by the organizers for the final challenge.',
      'However, participants are advised to bring their own electronic components, tools and other necessary accessories to ensure flexibility during the competition.',
      'Teams must maintain discipline and adhere to the rules and instructions throughout the event.',
      'Participants shall be held responsible for any damage caused to the organizers’ property, equipment or components due to negligence, mishandling or misuse.',
      'Any damage to the organizers’ property or components must be compensated for by the responsible participant or team. The compensation amount shall be determined based on the extent of the damage.',
      'Participants must handle all equipment and components provided by the organizers with care.',
      'Any form of misconduct, unfair practice or violation of the competition rules may lead to disqualification.',
      'Participants are responsible for the safety of their personal belongings and equipment.',
    ],
  },
  {
    id: 'eligibility',
    title: 'Eligibility and participation',
    items: [
      'Participation is open to teams that successfully complete the registration process.',
      'The competition will begin with a series of pre-event rounds conducted before the main event.',
      'Teams will earn points based on their performance in these pre-event challenges.',
      'Consistent performance across the pre-event rounds will determine the team’s overall standing.',
      'The top 20 teams with the highest cumulative scores will qualify for the final event.',
      'Teams that do not secure a place among the top 20 will receive a full refund of their registration fee.',
      'Qualified teams will be notified by the organizing committee with further details and instructions regarding the final event.',
      'Once the event officially begins, participants are not permitted to leave the college campus without prior permission from the organizing committee.',
      'Participants must obtain permission from the organizers before leaving the campus for any reason during the event.',
    ],
  },
  {
    id: 'challenge',
    title: 'Challenge guidelines',
    items: [
      'Participants must approach each challenge with a focus on reverse engineering, innovation and practical problem-solving.',
      'Reverse: observe and analyse an existing system, identify its components, understand their functionality and investigate how they interact.',
      'Rethink: question the existing design and logic, identify limitations and explore alternative approaches or improvements.',
      'Rebuild: reconstruct, modify or improve the system and validate the resulting solution.',
      'Teams are expected to analyse the given challenges, understand the underlying mechanisms and develop appropriate solutions.',
      'All tasks must be completed within the specified time limits.',
      'Teams must ensure that their solutions meet the requirements and conditions specified for each challenge.',
      'Participants are encouraged to experiment, troubleshoot and optimise their solutions throughout the competition.',
      'The use of components and equipment must comply with the instructions and restrictions announced by the organizers.',
      'Teams must not engage in unfair practices or interfere with the work of other participants.',
      'Performance in the pre-event challenges will contribute towards the qualification process for the final round.',
      'Teams must strictly adhere to the technical specifications and challenge-specific instructions provided by the organizers.',
      'The judges’ decisions on challenge evaluation, scoring and results will be final.',
    ],
  },
  {
    id: 'other',
    title: 'Other information',
    items: [
      'For further information, queries or clarifications regarding REV-A-THON 3.0, please contact: Parvathy Vinayan (+91 70347 42769) or Jotham Koshy Philip (+91 79075 81263).',
      'For more information and assistance, reach out to the organizing team through the contacts above.',
    ],
  },
]

// ...the rest of the file (SHARDS and the Guidelines component) stays exactly as it was.

// small mansion pieces: [left %, top %, size px, tilt deg, crop x %, crop y %]
const SHARDS = [
  [6, 8, 70, 10, 20, 60], [17, 17, 36, 130, 55, 50], [10, 33, 52, 250, 80, 70], [20, 47, 30, 60, 35, 80],
  [5, 62, 84, 190, 65, 62], [15, 80, 44, 310, 45, 55], [88, 10, 58, 80, 70, 58], [78, 20, 32, 200, 25, 75],
  [91, 36, 76, 330, 85, 66], [79, 52, 40, 20, 50, 85], [87, 68, 62, 150, 30, 60], [76, 84, 34, 270, 60, 72],
]

// Touch and keyboard: tap / Enter, handled by <details> itself.
// Click toggles the <details> natively; no hover auto-open.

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
              <summary>{s.title}</summary>
              <ul>{s.items.map((t) => <li key={t}>{t}</li>)}</ul>
            </details>
          ))}
        </div>
      </div>
    </main>
  )
}
import samuraiMascot from '../assets/revathon3/about/samurai-mascot.png'

export const revathon3About = {
  eyebrow: 'IEEE RAS SBC CEC // Edition 03',
  headingLead: 'About',
  headingAccent: 'REV-A-THON',
  summary:
    'An offline reverse-engineering hackathon by IEEE RAS SBC CEC. Instead of starting from scratch, teams dissect working systems and rebuild them better.',
  domains: [
    { id: 'robotics', label: 'Robotics', accent: 'red' },
    { id: 'electronics', label: 'Electronics', accent: 'blue' },
    { id: 'embedded', label: 'Embedded', accent: 'green' },
    { id: 'offline', label: 'Offline', accent: 'yellow' },
  ],
  media: {
    src: samuraiMascot,
    width: 334,
    height: 500,
    alt: 'Cyber-samurai robot mascot of REV-A-THON 3.0 holding a katana',
    tag: 'UNIT // REV-03 RONIN',
    spec: 'CHASSIS TELEMETRY',
  },
  phases: [
    {
      id: 'reverse',
      code: '01',
      label: 'Reverse',
      accent: 'red',
      mode: 'explode',
      summary:
        'Dissect working hardware, map every component, and trace how subsystems interact.',
      tags: ['Dissect', 'Map', 'Trace'],
    },
    {
      id: 'rethink',
      code: '02',
      label: 'Rethink',
      accent: 'blue',
      mode: 'realign',
      summary:
        'Question the baseline design, spot bottlenecks, and architect a sharper solution.',
      tags: ['Audit', 'Question', 'Redesign'],
    },
    {
      id: 'rebuild',
      code: '03',
      label: 'Rebuild',
      accent: 'green',
      mode: 'lock',
      summary:
        'Reconstruct the system with targeted upgrades and validate performance under test.',
      tags: ['Build', 'Modify', 'Verify'],
    },
  ],
}

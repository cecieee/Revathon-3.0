// Confirmed content for the REV-A-THON 3.0 About section.
// To display an event photo or mascot artwork inside the reserved media frame,
// import the asset and set `media.src`, `media.alt`, and optional `media.caption`.
export const revathon3About = {
  eyebrow: 'IEEE RAS SBC CEC // Edition 03',
  headingLead: 'About',
  headingAccent: 'REV-A-THON',
  summary:
    'An offline reverse-engineering hackathon hosted by the IEEE Robotics & Automation Society Student Branch Chapter at College of Engineering Chengannur. Instead of building from a blank slate, teams take apart existing systems, examine how every piece interacts, and engineer a better reconstruction.',
  domains: [
    { id: 'robotics', label: 'Robotics', accent: 'red' },
    { id: 'electronics', label: 'Electronics', accent: 'blue' },
    { id: 'embedded', label: 'Embedded Systems', accent: 'green' },
    { id: 'offline', label: 'Offline Hands-On', accent: 'yellow' },
  ],
  media: {
    src: null,
    alt: 'REV-A-THON 3.0 event preview',
    caption: 'Visual Slot // Event Photo or Mascot',
    spec: '4:3 Frame · Ready for Asset',
  },
  phases: [
    {
      id: 'reverse',
      code: '01',
      label: 'Reverse',
      accent: 'red',
      headline: 'Observe and dissect the existing system.',
      description:
        'Start with working hardware rather than an empty brief. Trace physical assemblies, identify components, and map how mechanical and electronic subsystems depend on each other.',
      checkpoints: [
        'Inspect physical architecture and component layout',
        'Determine individual subsystem functions and interfaces',
        'Document real-world behavior before altering anything',
      ],
    },
    {
      id: 'rethink',
      code: '02',
      label: 'Rethink',
      accent: 'blue',
      headline: 'Question the original logic and constraints.',
      description:
        'Once the baseline system is understood, challenge why it was built that way. Spot structural bottlenecks, failure modes, and opportunities for cleaner engineering.',
      checkpoints: [
        'Audit limitations in the existing design and control flow',
        'Compare alternative architectures and trade-offs',
        'Define targeted improvements grounded in evidence',
      ],
    },
    {
      id: 'rebuild',
      code: '03',
      label: 'Rebuild',
      accent: 'green',
      headline: 'Reconstruct, refine, and validate.',
      description:
        'Turn analysis into a working physical prototype. Reassemble, modify, or upgrade the system and verify that the rebuilt solution performs reliably under test.',
      checkpoints: [
        'Reconstruct or modify the system with chosen upgrades',
        'Integrate hardware, electronics, and embedded logic',
        'Test and validate measurable performance improvements',
      ],
    },
  ],
}

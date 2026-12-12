
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  CalendarDays,
  Building2,
  Cpu,
  Timer,
  Award,
  Users,
  ExternalLink,
  ChevronDown,
  MapPin,
  ChevronRight,
} from "lucide-react";
import mechsuitFont from "../../assets/revathon3/tickets/Mechsuit.otf";

gsap.registerPlugin(ScrollTrigger);

/* --------------------------------
   REDUCED MOTION
-------------------------------- */

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const media = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const update = () => setReduced(media.matches);

    update();
    media.addEventListener("change", update);

    return () => media.removeEventListener("change", update);
  }, []);

  return reduced;
}

/* --------------------------------
   STYLES
-------------------------------- */

const STYLES = `
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=Share+Tech+Mono&display=swap');

@font-face {
  font-family: 'Mechsuit';
  src: url('${mechsuitFont}') format('opentype');
  font-display: swap;
}

.ed-section {
  --ed-blue: #0D56A4;
  --ed-green: #53A40D;
  --ed-yellow: #D6F700;
  --ed-red: #A40D0D;
  --ed-bg: #080b0a;
  --ed-panel: #101513;
  --ed-border: rgba(255,255,255,.12);
  --ed-muted: #89938d;
  --ed-text: #edf2ed;
  --ed-mono: 'Share Tech Mono', monospace;
  --ed-display: 'Mechsuit', 'Inter', sans-serif;

  width: 100%;
  position: relative;
  overflow: hidden;
  padding: 110px 6%;
  color: var(--ed-text);
  background: var(--ed-bg);
  font-family: 'Inter', sans-serif;
}

.ed-section *,
.ed-section *::before,
.ed-section *::after {
  box-sizing: border-box;
}

.ed-container {
  max-width: 1400px;
  margin: 0 auto;
}

.ed-header {
  margin-bottom: 65px;
}

.ed-eyebrow {
  display: flex;
  align-items: center;
  gap: 12px;
  color: var(--ed-green);
  font-family: var(--ed-mono);
  font-size: 12px;
  letter-spacing: 3px;
  text-transform: uppercase;
  margin-bottom: 18px;
}

.ed-eyebrow::before {
  content: '';
  width: 28px;
  height: 1px;
  background: var(--ed-green);
}

.ed-title {
  font-family: var(--ed-display);
  font-size: clamp(42px, 7vw, 90px);
  line-height: .98;
  letter-spacing: 1px;
  margin: 0;
  text-transform: uppercase;
}

.ed-title span {
  color: var(--ed-green);
}

.ed-description {
  color: var(--ed-muted);
  max-width: 550px;
  line-height: 1.8;
  font-size: 14px;
  margin-top: 22px;
}

/* INFORMATION CARDS */

.ed-bay-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
  margin-bottom: 100px;
}

.ed-bay-cell {
  min-width: 0;
  perspective: 1200px;
  --ed-accent: var(--ed-green);
  --ed-on-accent: #080b0a;
}

.ed-bay-wrap {
  width: 100%;
  height: 290px;
  cursor: pointer;
  outline: none;
}

.ed-bay-inner {
  position: relative;
  width: 100%;
  height: 100%;
  transform-style: preserve-3d;
  transition: transform .7s cubic-bezier(.2,.75,.25,1);
}

.ed-bay-wrap.is-flipped .ed-bay-inner {
  transform: rotateY(180deg);
}

.ed-bay-front,
.ed-bay-back {
  position: absolute;
  inset: 0;
  padding: 28px;
  border: 1px solid var(--ed-border);
  background: var(--ed-panel);
  backface-visibility: hidden;
  -webkit-backface-visibility: hidden;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.ed-bay-front {
  justify-content: space-between;
}

.ed-bay-back {
  transform: rotateY(180deg);
  background: #121a15;
  border-color: var(--ed-accent);
}

.ed-bay-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.ed-bay-icon {
  color: var(--ed-accent);
  width: 25px;
  height: 25px;
}

.ed-bay-number {
  color: var(--ed-muted);
  font-family: var(--ed-mono);
  font-size: 11px;
}

.ed-bay-label {
  color: var(--ed-muted);
  font-family: var(--ed-mono);
  letter-spacing: 2px;
  font-size: 11px;
  margin-bottom: 12px;
}

.ed-bay-value {
  font-size: clamp(22px, 2.5vw, 30px);
  font-weight: 800;
  line-height: 1.15;
  margin: 0;
}

.ed-bay-sub {
  color: var(--ed-muted);
  font-size: 12px;
  margin-top: 12px;
  line-height: 1.6;
}

.ed-bay-hint {
  color: var(--ed-accent);
  font-family: var(--ed-mono);
  font-size: 10px;
  letter-spacing: 1.5px;
  margin-top: 20px;
}

.ed-bay-back h3 {
  color: var(--ed-accent);
  font-size: 18px;
  margin: 18px 0 12px;
}

.ed-bay-back p {
  color: #aab4ad;
  font-size: 12px;
  line-height: 1.8;
  margin: 0;
}

.ed-bay-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: auto;
  padding-top: 18px;
}

.ed-bay-chip {
  border: 1px solid var(--ed-border);
  padding: 7px 10px;
  color: var(--ed-accent);
  font-family: var(--ed-mono);
  font-size: 10px;
}

/* LOWER PANELS */

.ed-lower-grid {
  display: grid;
  grid-template-columns: 1.1fr .9fr;
  gap: 22px;
  align-items: start;
}

.ed-event-panel {
  background: var(--ed-panel);
  border: 1px solid var(--ed-border);
  min-width: 0;
}

.ed-panel-heading {
  padding: 25px 28px;
  border-bottom: 1px solid var(--ed-border);
}

.ed-panel-kicker {
  font-family: var(--ed-mono);
  color: var(--ed-green);
  font-size: 10px;
  letter-spacing: 2px;
  margin-bottom: 9px;
}

.ed-panel-title {
  font-family: var(--ed-display);
  font-size: clamp(22px, 3vw, 32px);
  margin: 0;
  text-transform: uppercase;
}

.ed-panel-subtitle {
  color: var(--ed-muted);
  font-size: 12px;
  line-height: 1.7;
  margin-top: 10px;
}

.ed-stack-container {
  padding: 24px 28px;
}

.ed-stack-hero-inner {
  position: relative;
}

.ed-schedule-summary {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 15px;
  cursor: pointer;
}

.ed-schedule-summary h3 {
  font-size: 17px;
  margin: 0 0 7px;
}

.ed-schedule-summary p {
  font-family: var(--ed-mono);
  font-size: 11px;
  color: var(--ed-muted);
  margin: 0;
}

.ed-summary-action {
  color: var(--ed-green);
  display: flex;
  align-items: center;
  gap: 8px;
  font-family: var(--ed-mono);
  font-size: 10px;
  white-space: nowrap;
}

.ed-day-switcher {
  display: flex;
  gap: 8px;
  overflow-x: auto;
  padding: 22px 0 12px;
  scrollbar-width: thin;
}

.ed-day-chip {
  border: 1px solid var(--ed-border);
  background: transparent;
  color: var(--ed-muted);
  padding: 10px 14px;
  cursor: pointer;
  font-family: var(--ed-mono);
  font-size: 10px;
  white-space: nowrap;
  transition: .2s ease;
}

.ed-day-chip:hover,
.ed-day-chip.active {
  border-color: var(--ed-green);
  color: var(--ed-green);
  background: rgba(83,164,13,.08);
}

.ed-day-details {
  margin-top: 15px;
  padding: 18px;
  background: rgba(255,255,255,.025);
  border: 1px solid var(--ed-border);
}

.ed-day-date {
  color: var(--ed-green);
  font-family: var(--ed-mono);
  font-size: 11px;
  margin-bottom: 7px;
}

.ed-day-name {
  font-size: 18px;
  margin: 0 0 18px;
}

.ed-schedule-row {
  display: grid;
  grid-template-columns: 95px 1fr auto;
  gap: 12px;
  padding: 16px 0;
  border-top: 1px solid var(--ed-border);
  align-items: center;
}

.ed-session-time {
  color: var(--ed-green);
  font-family: var(--ed-mono);
  font-size: 11px;
}

.ed-session-name {
  font-size: 12px;
  font-weight: 600;
}

.ed-session-status {
  font-family: var(--ed-mono);
  font-size: 9px;
  letter-spacing: 1px;
  color: var(--ed-muted);
}

.ed-session-status.done {
  color: var(--ed-green);
}

.ed-session-status.upcoming {
  color: var(--ed-yellow);
}

.ed-all-dates {
  margin-top: 15px;
  width: 100%;
  padding: 13px;
  border: 1px solid var(--ed-border);
  background: transparent;
  color: var(--ed-green);
  cursor: pointer;
  font-family: var(--ed-mono);
  font-size: 10px;
  letter-spacing: 1px;
}

.ed-all-dates:hover {
  background: rgba(83,164,13,.08);
  border-color: var(--ed-green);
}

/* VENUE */

.ed-venue-content {
  padding: 24px 28px;
}

.ed-venue-head {
  display: flex;
  align-items: flex-start;
  gap: 15px;
}

.ed-venue-icon {
  color: var(--ed-green);
  flex-shrink: 0;
}

.ed-venue-name {
  font-size: 18px;
  font-weight: 700;
  margin: 0 0 8px;
}

.ed-venue-tag {
  color: var(--ed-green);
  font-family: var(--ed-mono);
  font-size: 10px;
}

.ed-venue-address {
  color: var(--ed-muted);
  font-size: 12px;
  line-height: 1.8;
  margin-top: 12px;
}

.ed-venue-map-row {
  margin-top: 22px;
}

.ed-map-frame {
  width: 100%;
  height: 270px;
  border: 1px solid var(--ed-border);
  display: block;
  filter: grayscale(1) invert(.9) contrast(.85);
}

.ed-map-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: var(--ed-green);
  font-family: var(--ed-mono);
  font-size: 10px;
  text-decoration: none;
  margin-top: 17px;
}

.ed-map-link:hover {
  color: var(--ed-yellow);
}

.ed-collapse-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 18px;
  padding: 10px 0;
  border: 0;
  background: transparent;
  color: var(--ed-muted);
  cursor: pointer;
  font-family: var(--ed-mono);
  font-size: 10px;
}

.ed-collapse-btn:hover {
  color: var(--ed-green);
}

.ed-section button:focus-visible,
.ed-bay-wrap:focus-visible {
  outline: 2px solid var(--ed-yellow);
  outline-offset: 4px;
}

@media (hover: hover) {
  .ed-bay-wrap:not(.is-flipped):hover .ed-bay-inner {
    transform: rotateY(180deg);
  }
}

@media (max-width: 900px) {
  .ed-section {
    padding: 85px 5%;
  }

  .ed-bay-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .ed-lower-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 580px) {
  .ed-section {
    padding: 75px 5%;
  }

  .ed-header {
    margin-bottom: 40px;
  }

  .ed-bay-grid {
    grid-template-columns: 1fr;
    gap: 14px;
    margin-bottom: 70px;
  }

  .ed-bay-wrap {
    height: 260px;
  }

  .ed-stack-container,
  .ed-venue-content {
    padding: 20px;
  }

  .ed-panel-heading {
    padding: 22px 20px;
  }

  .ed-schedule-row {
    grid-template-columns: 78px 1fr;
  }

  .ed-session-status {
    grid-column: 2;
  }

  .ed-summary-action {
    font-size: 9px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .ed-section *,
  .ed-section *::before,
  .ed-section *::after {
    scroll-behavior: auto !important;
    transition-duration: .01ms !important;
    animation-duration: .01ms !important;
  }
}
`;

/* --------------------------------
   INFORMATION CARD DATA
-------------------------------- */

const CARDS = [
  {
    label: "DURATION",
    frontVal: "26 Days Active",
    frontSub: "September 15 – October 10",
    status: "Fall 2026 Cohort",
    backTitle: "Program Duration",
    description:
      "An intensive multi-week program designed to take participants from foundational learning to practical project development through guided sessions and hands-on activities.",
    chips: ["4 Weeks", "Sprint Schedule"],
    Icon: CalendarDays,
    accent: "#53A40D",
  },
  {
    label: "LOCATION",
    frontVal: "CE Chengannur",
    frontSub: "Main Campus Labs & Auditoriums",
    status: "Kerala, India",
    backTitle: "Campus Experience",
    description:
      "Participants get access to campus facilities, collaborative workspaces, and an environment built around practical learning and teamwork.",
    chips: ["On-Campus", "Advanced Lab Access"],
    Icon: Building2,
    accent: "#0D56A4",
  },
  {
    label: "LEARNING MODE",
    frontVal: "In-Person Labs",
    frontSub: "Mentor-led learning experience",
    status: "Zero Virtual Lag",
    backTitle: "Hands-on Learning",
    description:
      "Learn directly from mentors through practical demonstrations, guided exercises, and collaborative project sprints.",
    chips: ["Live Mentoring", "Project Sprints"],
    Icon: Cpu,
    accent: "#D6F700",
  },
  {
    label: "COMMITMENT",
    frontVal: "Flexible Hours",
    frontSub: "Evenings and weekends",
    status: "Zero Lecture Clash",
    backTitle: "Flexible Schedule",
    description:
      "A schedule designed to accommodate college commitments while still providing enough time for intensive learning and project work.",
    chips: ["After Hours", "Weekend Masterclasses"],
    Icon: Timer,
    accent: "#A40D0D",
  },
  {
    label: "IEEE SCHOLARSHIP",
    frontVal: "100% Funded",
    frontSub: "Exclusive to IEEE SB CEC Members",
    status: "60 Reserved Seats",
    backTitle: "IEEE Scholarship",
    description:
      "A sponsored learning track for eligible IEEE Student Branch CEC members, offering a complete fee waiver.",
    chips: ["Full Waiver", "Member Exclusive"],
    Icon: Award,
    accent: "#D6F700",
  },
  {
    label: "OPEN ENROLLMENT",
    frontVal: "All Colleges",
    frontSub: "Open to All Engineering Disciplines",
    status: "60 Open Seats",
    backTitle: "Open Enrollment",
    description:
      "Students from different colleges and engineering disciplines can join, collaborate, and develop practical skills together.",
    chips: ["Cross-College", "Placement Focused"],
    Icon: Users,
    accent: "#53A40D",
  },
];

/* --------------------------------
   SCHEDULE DATA
-------------------------------- */

const SCHEDULE = [
  {
    date: "SEPTEMBER 19, 2026",
    day: "Saturday",
    title: "Cohort Opening",
    sessions: [
      {
        time: "09:30 AM",
        name: "Opening Ceremony",
        status: "DONE",
      },
      {
        time: "01:30 PM",
        name: "Domain Training",
        status: "UPCOMING",
      },
    ],
  },
  {
    date: "SEPTEMBER 20, 2026",
    day: "Sunday",
    title: "Hands-on Sprint",
    sessions: [
      {
        time: "09:30 AM",
        name: "Domain Training",
        status: "DONE",
      },
      {
        time: "01:30 PM",
        name: "Hands-on Projects",
        status: "UPCOMING",
      },
    ],
  },
  {
    date: "SEPTEMBER 26, 2026",
    day: "Saturday",
    title: "Career Track",
    sessions: [
      {
        time: "09:30 AM",
        name: "General Training",
        status: "NOW",
      },
      {
        time: "01:30 PM",
        name: "Aptitude & Resume Building",
        status: "UPCOMING",
      },
    ],
  },
  {
    date: "SEPTEMBER 27, 2026",
    day: "Sunday",
    title: "Grand Finale",
    sessions: [
      {
        time: "09:30 AM",
        name: "General Training",
        status: "UPCOMING",
      },
      {
        time: "02:00 PM",
        name: "Mock Interviews & Closing",
        status: "UPCOMING",
      },
    ],
  },
];

/* --------------------------------
   VENUE DATA
-------------------------------- */

const VENUE = {
  name: "College of Applied Science",
  tag: "IEEE SB CEC Host Campus",
  subtitle: "IEEE SB CEC Host Campus",
  address: "Perissery, Chengannur, Kerala 689126",
  mapEmbedUrl:
    "https://maps.google.com/maps?q=College%20of%20Applied%20Science%20Perissery&t=&z=15&ie=UTF8&iwloc=&output=embed",
  mapLink: "https://maps.app.goo.gl/cU61dU4RdUMPokNx6",
};

/* --------------------------------
   TELEMETRY BAY CARD
-------------------------------- */

function TelemetryBay({ card, index }) {
  const [flipped, setFlipped] = useState(false);
  const cardRef = useRef(null);
  const Icon = card.Icon;

  useEffect(() => {
    const element = cardRef.current;
    if (!element) return;

    const mobile = window.matchMedia("(max-width: 639px)");
    if (!mobile.matches) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setFlipped(true);
        } else {
          setFlipped(false);
        }
      },
      {
        rootMargin: "-40% 0px -40% 0px",
        threshold: 0,
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  const toggle = () => setFlipped((previous) => !previous);

  const handleKeyDown = (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      toggle();
    }
  };

  return (
    <div
      className="ed-bay-cell"
      style={{
        "--ed-accent": card.accent,
      }}
    >
      <div
        ref={cardRef}
        className={`ed-bay-wrap ${flipped ? "is-flipped" : ""}`}
        role="button"
        tabIndex={0}
        aria-pressed={flipped}
        aria-label={`${card.label}. ${flipped ? "Show front" : "Show details"}`}
        onClick={toggle}
        onKeyDown={handleKeyDown}
      >
        <div className="ed-bay-inner">
          <div className="ed-bay-front">
            <div className="ed-bay-top">
              <Icon className="ed-bay-icon" />
              <span className="ed-bay-number">
                0{index + 1} / 06
              </span>
            </div>

            <div>
              <div className="ed-bay-label">
                {card.label}
              </div>

              <h3 className="ed-bay-value">
                {card.frontVal}
              </h3>

              <p className="ed-bay-sub">
                {card.frontSub}
              </p>

              <div className="ed-bay-hint">
                {card.status}
              </div>
            </div>
          </div>

          <div className="ed-bay-back">
            <div className="ed-bay-top">
              <Icon className="ed-bay-icon" />
              <span className="ed-bay-number">
                INFORMATION / 0{index + 1}
              </span>
            </div>

            <h3>{card.backTitle}</h3>

            <p>{card.description}</p>

            <div className="ed-bay-chips">
              {card.chips.map((chip) => (
                <span className="ed-bay-chip" key={chip}>
                  {chip}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* --------------------------------
   EVENT DETAILS COMPONENT
-------------------------------- */

export default function EventDetails() {
  const sectionRef = useRef(null);
  const scheduleContentRef = useRef(null);
  const venueContentRef = useRef(null);
  const dayPaneRef = useRef(null);
  const rowRefs = useRef([]);

  const [scheduleExpanded, setScheduleExpanded] = useState(false);
  const [venueExpanded, setVenueExpanded] = useState(false);
  const [activeDayIdx, setActiveDayIdx] = useState(0);
  const [isSchedulePaused, setIsSchedulePaused] = useState(false);
  const [activeScrollIdx, setActiveScrollIdx] = useState(-1);

  const prefersReducedMotion = usePrefersReducedMotion();

  const day = SCHEDULE[activeDayIdx];

  /* --------------------------------
     SCROLL ENTRANCE ANIMATIONS
  -------------------------------- */

  useEffect(() => {
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from(".ed-header", {
        opacity: 0,
        y: 35,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".ed-header",
          start: "top 88%",
          once: true,
        },
      });

      gsap.from(".ed-bay-cell", {
        opacity: 0,
        y: 45,
        duration: 0.8,
        stagger: 0.13,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".ed-bay-grid",
          start: "top 85%",
          once: true,
        },
      });

      gsap.from(".ed-panel-heading", {
        opacity: 0,
        y: 25,
        duration: 0.8,
        stagger: 0.18,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".ed-lower-grid",
          start: "top 85%",
          once: true,
        },
      });

      gsap.from(".ed-event-panel", {
        opacity: 0,
        y: 40,
        duration: 0.9,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".ed-lower-grid",
          start: "top 80%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  /* --------------------------------
     SCHEDULE EXPANSION
  -------------------------------- */

  useEffect(() => {
    const container = scheduleContentRef.current;
    if (!container) return;

    if (prefersReducedMotion) return;

    const content = container.firstElementChild;
    if (!content) return;

    if (scheduleExpanded) {
      gsap.fromTo(
        content,
        {
          opacity: 0,
          y: 16,
          scaleY: 0.96,
          transformOrigin: "top",
        },
        {
          opacity: 1,
          y: 0,
          scaleY: 1,
          duration: 0.55,
          ease: "power3.out",
        }
      );

      gsap.fromTo(
        container.querySelectorAll(".ed-schedule-row"),
        {
          opacity: 0,
          y: 12,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.4,
          stagger: 0.08,
          delay: 0.1,
          ease: "power2.out",
        }
      );
    }
  }, [scheduleExpanded, activeDayIdx, prefersReducedMotion]);

  /* --------------------------------
     VENUE EXPANSION
  -------------------------------- */

  useEffect(() => {
    const container = venueContentRef.current;
    if (!container) return;

    if (prefersReducedMotion) return;

    const content = container.firstElementChild;
    if (!content) return;

    if (venueExpanded) {
      gsap.fromTo(
        content,
        {
          opacity: 0,
          y: 16,
          scaleY: 0.96,
          transformOrigin: "top",
        },
        {
          opacity: 1,
          y: 0,
          scaleY: 1,
          duration: 0.55,
          ease: "power3.out",
        }
      );

      gsap.fromTo(
        container.querySelectorAll(".ed-venue-head, .ed-venue-map-row"),
        {
          opacity: 0,
          y: 12,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.45,
          stagger: 0.1,
          delay: 0.1,
        }
      );
    }
  }, [venueExpanded, prefersReducedMotion]);

  /* --------------------------------
     DAY SWITCH ANIMATION
  -------------------------------- */

  useEffect(() => {
    const pane = dayPaneRef.current;
    if (!pane || prefersReducedMotion) return;

    gsap.fromTo(
      pane,
      {
        opacity: 0,
        y: 12,
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.35,
        ease: "power2.out",
      }
    );
  }, [activeDayIdx, prefersReducedMotion]);

  /* --------------------------------
     AUTOMATIC DAY CYCLING
  -------------------------------- */

  useEffect(() => {
    if (
      isSchedulePaused ||
      !scheduleExpanded ||
      prefersReducedMotion
    ) {
      return;
    }

    const interval = window.setInterval(() => {
      setActiveDayIdx((previous) => (
        previous + 1
      ) % SCHEDULE.length);
    }, 3800);

    return () => window.clearInterval(interval);
  }, [
    isSchedulePaused,
    scheduleExpanded,
    prefersReducedMotion,
  ]);

  /* --------------------------------
     ACTIVE SESSION TRACKING
  -------------------------------- */

  useEffect(() => {
    if (!scheduleExpanded) {
      return;
    }

    let rafId = null;

    const updateActiveRow = () => {
      if (rafId !== null) return;

      rafId = window.requestAnimationFrame(() => {
        const center = window.innerHeight / 2;
        let closestIndex = -1;
        let closestDistance = Infinity;

        rowRefs.current.forEach((row, index) => {
          if (!row) return;

          const rect = row.getBoundingClientRect();
          const rowCenter = rect.top + rect.height / 2;
          const distance = Math.abs(rowCenter - center);

          if (distance < closestDistance) {
            closestDistance = distance;
            closestIndex = index;
          }
        });

        if (closestDistance < window.innerHeight * 0.45) {
          setActiveScrollIdx(closestIndex);
        } else {
          setActiveScrollIdx(-1);
        }

        rafId = null;
      });
    };

    window.addEventListener("scroll", updateActiveRow, {
      passive: true,
    });

    window.addEventListener("resize", updateActiveRow);

    updateActiveRow();

    return () => {
      window.removeEventListener("scroll", updateActiveRow);
      window.removeEventListener("resize", updateActiveRow);

      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [scheduleExpanded, activeDayIdx]);

  /* --------------------------------
     DAY NAVIGATION
  -------------------------------- */

  const changeDay = (index) => {
    const next = Math.max(
      0,
      Math.min(SCHEDULE.length - 1, index)
    );

    setActiveDayIdx(next);
  };

  const handleDayKeyDown = (event, index) => {
    let nextIndex;

    if (event.key === "ArrowRight") {
      nextIndex = (index + 1) % SCHEDULE.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex =
        (index - 1 + SCHEDULE.length) % SCHEDULE.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = SCHEDULE.length - 1;
    } else {
      return;
    }

    event.preventDefault();
    changeDay(nextIndex);

    const buttons = event.currentTarget.parentElement.querySelectorAll(
      ".ed-day-chip"
    );

    buttons[nextIndex]?.focus();
  };

  /* --------------------------------
     RENDER
  -------------------------------- */

  return (
    <>
      <style>{STYLES}</style>

      <section
        id="event-details"
        className="ed-section"
        ref={sectionRef}
      >
        <div className="ed-container">

          {/* HEADER */}

          <header className="ed-header">
            <div className="ed-eyebrow">
              EVENT INTELLIGENCE / 01
            </div>

            <h2 className="ed-title">
              EVENT <span>DETAILS</span>
            </h2>

            <p className="ed-description">
              Everything you need to know about the
              REV-A-THON experience. Explore the program,
              schedule, and venue details below.
            </p>
          </header>

          {/* INFORMATION CARDS */}

          <div className="ed-bay-grid">
            {CARDS.map((card, index) => (
              <TelemetryBay
                key={card.label}
                card={card}
                index={index}
              />
            ))}
          </div>

          {/* LOWER PANELS */}

          <div className="ed-lower-grid">

            {/* SCHEDULE */}

            <article className="ed-event-panel">
              <div className="ed-panel-heading">
                <div className="ed-panel-kicker">
                  PROGRAM / TIMELINE
                </div>

                <h3 className="ed-panel-title">
                  Event Schedule
                </h3>

                <p className="ed-panel-subtitle">
                  Follow the program timeline and explore
                  each scheduled activity.
                </p>
              </div>

              <div
                className="ed-stack-container"
                onMouseEnter={() => setIsSchedulePaused(true)}
                onMouseLeave={() => setIsSchedulePaused(false)}
                onFocus={() => setIsSchedulePaused(true)}
                onBlur={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget)) {
                    setIsSchedulePaused(false);
                  }
                }}
              >
                <div className="ed-stack-hero-inner">

                  {/* COLLAPSED SUMMARY */}

                  <div
                    className="ed-schedule-summary"
                    role="button"
                    tabIndex={0}
                    onClick={() => setScheduleExpanded(true)}
                    onKeyDown={(event) => {
                      if (
                        event.key === "Enter" ||
                        event.key === " "
                      ) {
                        event.preventDefault();
                        setScheduleExpanded(true);
                      }
                    }}
                  >
                    <div>
                      <h3>{day.title}</h3>
                      <p>{day.date}</p>
                    </div>

                    <div className="ed-summary-action">
                      {scheduleExpanded ? "EXPANDED" : "VIEW"}
                      <ChevronDown
                        size={15}
                        style={{
                          transform: scheduleExpanded
                            ? "rotate(180deg)"
                            : "rotate(0deg)",
                          transition: ".3s",
                        }}
                      />
                    </div>
                  </div>

                  {/* EXPANDED CONTENT */}

                  {scheduleExpanded && (
                    <div ref={scheduleContentRef}>
                      <div>
                        <div
                          className="ed-day-switcher"
                          role="tablist"
                          aria-label="Schedule days"
                        >
                          {SCHEDULE.map((item, index) => (
                            <button
                              key={item.date}
                              type="button"
                              role="tab"
                              aria-selected={activeDayIdx === index}
                              className={`ed-day-chip ${
                                activeDayIdx === index
                                  ? "active"
                                  : ""
                              }`}
                              onClick={() => changeDay(index)}
                              onKeyDown={(event) =>
                                handleDayKeyDown(event, index)
                              }
                            >
                              DAY 0{index + 1}
                            </button>
                          ))}
                        </div>

                        <div
                          className="ed-day-details"
                          ref={dayPaneRef}
                          role="tabpanel"
                        >
                          <div className="ed-day-date">
                            {day.date}
                          </div>

                          <h4 className="ed-day-name">
                            {day.title}
                          </h4>

                          {day.sessions.map((session, index) => (
                            <div
                              className="ed-schedule-row"
                              key={`${day.date}-${session.name}`}
                              ref={(element) => {
                                rowRefs.current[index] = element;
                              }}
                              style={{
                                background:
                                  activeScrollIdx === index
                                    ? "rgba(83,164,13,.04)"
                                    : "transparent",
                              }}
                            >
                              <div className="ed-session-time">
                                {session.time}
                              </div>

                              <div className="ed-session-name">
                                {session.name}
                              </div>

                              <div
                                className={`ed-session-status ${
                                  session.status === "DONE"
                                    ? "done"
                                    : session.status === "UPCOMING"
                                      ? "upcoming"
                                      : ""
                                }`}
                              >
                                {session.status === "DONE"
                                  ? "COMPLETED"
                                  : session.status === "NOW"
                                    ? "IN PROGRESS"
                                    : "UPCOMING"}
                              </div>
                            </div>
                          ))}
                        </div>

                        <button
                          type="button"
                          className="ed-all-dates"
                          onClick={() => {
                            changeDay(
                              (activeDayIdx + 1) % SCHEDULE.length
                            );
                          }}
                        >
                          NEXT DAY
                          <ChevronRight
                            size={13}
                            style={{
                              display: "inline",
                              verticalAlign: "middle",
                              marginLeft: 8,
                            }}
                          />
                        </button>

                        <button
                          type="button"
                          className="ed-collapse-btn"
                          onClick={() => setScheduleExpanded(false)}
                        >
                          <ChevronDown
                            size={14}
                            style={{ transform: "rotate(180deg)" }}
                          />
                          COLLAPSE SCHEDULE
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </article>

            {/* VENUE */}

            <article className="ed-event-panel">
              <div className="ed-panel-heading">
                <div className="ed-panel-kicker">
                  LOCATION / DESTINATION
                </div>

                <h3 className="ed-panel-title">
                  Event Venue
                </h3>

                <p className="ed-panel-subtitle">
                  Find your way to the REV-A-THON host campus.
                </p>
              </div>

              <div
                className="ed-venue-content"
                ref={venueContentRef}
              >
                <div>
                  <div
                    className="ed-venue-head"
                    onClick={() => setVenueExpanded((prev) => !prev)}
                    style={{ cursor: "pointer" }}
                  >
                    <MapPin
                      className="ed-venue-icon"
                      size={25}
                    />

                    <div>
                      <h4 className="ed-venue-name">
                        {VENUE.name}
                      </h4>

                      <div className="ed-venue-tag">
                        {VENUE.tag}
                      </div>

                      <p className="ed-venue-address">
                        {VENUE.address}
                      </p>
                    </div>
                  </div>

                  {venueExpanded && (
                    <div>
                      <div className="ed-venue-map-row">
                        <iframe
                          className="ed-map-frame"
                          src={VENUE.mapEmbedUrl}
                          title="REV-A-THON event venue map"
                          loading="lazy"
                          referrerPolicy="no-referrer-when-downgrade"
                          allowFullScreen
                        />

                        <a
                          className="ed-map-link"
                          href={VENUE.mapLink}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          OPEN IN GOOGLE MAPS
                          <ExternalLink size={13} />
                        </a>
                      </div>

                      <button
                        type="button"
                        className="ed-collapse-btn"
                        onClick={() => setVenueExpanded(false)}
                      >
                        <ChevronDown
                          size={14}
                          style={{ transform: "rotate(180deg)" }}
                        />
                        COLLAPSE VENUE
                      </button>
                    </div>
                  )}

                  {!venueExpanded && (
                    <button
                      type="button"
                      className="ed-all-dates"
                      onClick={() => setVenueExpanded(true)}
                    >
                      EXPLORE VENUE
                      <ChevronRight
                        size={13}
                        style={{
                          display: "inline",
                          verticalAlign: "middle",
                          marginLeft: 8,
                        }}
                      />
                    </button>
                  )}
                </div>
              </div>
            </article>

          </div>
        </div>
      </section>
    </>
  );
}

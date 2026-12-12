
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import mechsuitUrl from "../../assets/revathon3/tickets/Mechsuit.otf";
import {
  BrainCircuit,
  Search,
  Workflow,
  Wrench,
  Cpu,
  History,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

/* --------------------------------
   REDUCED MOTION
-------------------------------- */

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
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
  font-family: "Revathon Mechsuit";
  src: url("${mechsuitUrl}") format("opentype");
  font-style: normal;
  font-weight: 400;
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
  --ed-display: 'Revathon Mechsuit', 'Inter', sans-serif;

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
}

.ed-bay-cell {
  min-width: 0;
  perspective: 1200px;
  --ed-accent: var(--ed-green);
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
  font-family: var(--ed-display);
  font-size: clamp(22px, 2.5vw, 30px);
  font-weight: 400;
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
  font-family: var(--ed-display);
  font-weight: 400;
  font-size: 20px;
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
  }

  .ed-bay-wrap {
    height: 260px;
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
   REV-A-THON 3.0 CARD DATA
-------------------------------- */

const CARDS = [
  {
    label: "THE FOUNDATION",
    frontVal: "Reverse Engineering",
    frontSub: "Understand before you create.",
    status: "01 / THE CONCEPT",
    backTitle: "The Concept",
    description:
      "Go beyond conventional hacking. Analyse existing systems, examine their components, and understand the mechanisms behind how they work.",
    chips: ["Analysis", "Understanding"],
    Icon: BrainCircuit,
    accent: "#53A40D",
  },
  {
    label: "QUESTION EVERYTHING",
    frontVal: "Think Differently",
    frontSub: "Investigate. Analyse. Discover.",
    status: "02 / THE CHALLENGE",
    backTitle: "The Challenge",
    description:
      "Break down a system into its components, understand their functionality and interactions, and question how things work.",
    chips: ["Investigation", "Problem Solving"],
    Icon: Search,
    accent: "#0D56A4",
  },
  {
    label: "REBUILD",
    frontVal: "Reverse. Rethink.",
    frontSub: "Three principles. One experience.",
    status: "03 / THE PROCESS",
    backTitle: "The Process",
    description:
      "Reverse existing systems, rethink their design and logic, then rebuild, modify or improve them.",
    chips: ["Reverse", "Rethink", "Rebuild"],
    Icon: Workflow,
    accent: "#D6F700",
  },
  {
    label: "EXPERIMENT / CREATE",
    frontVal: "Hands-on Engineering",
    frontSub: "Learn by taking things apart.",
    status: "04 / THE EXPERIENCE",
    backTitle: "The Experience",
    description:
      "Develop practical engineering skills through experimentation, reconstruction and collaborative problem-solving.",
    chips: ["Practical", "Collaborative"],
    Icon: Wrench,
    accent: "#A40D0D",
  },
  {
    label: "ENGINEERING FOCUS",
    frontVal: "Robotics & Electronics",
    frontSub: "Explore the systems beneath.",
    status: "05 / TECHNICAL DOMAINS",
    backTitle: "Technical Domains",
    description:
      "Explore the engineering principles behind robotics, electronics and embedded systems through practical technical challenges.",
    chips: ["Robotics", "Electronics", "Embedded"],
    Icon: Cpu,
    accent: "#D6F700",
  },
  {
    label: "CONTINUING THE JOURNEY",
    frontVal: "Edition 03",
    frontSub: "A new chapter begins.",
    status: "06 / THE LEGACY",
    backTitle: "The Legacy",
    description:
      "Building on the foundation of REV-A-THON 1.0 and 2.0, the third edition continues the journey of hands-on reverse engineering.",
    chips: ["REV-A-THON 1.0", "REV-A-THON 2.0"],
    Icon: History,
    accent: "#53A40D",
  },
];

/* --------------------------------
   TELEMETRY BAY CARD
-------------------------------- */

function TelemetryBay({ card, index }) {
  const [flipped, setFlipped] = useState(false);
  const cardRef = useRef(null);
  const Icon = card.Icon;

  // Mobile cards flip as they enter the central viewing area.
  useEffect(() => {
    const element = cardRef.current;
    if (!element) return;

    const mobile = window.matchMedia("(max-width: 639px)");
    if (!mobile.matches) return;

    const observer = new IntersectionObserver(
      ([entry]) => setFlipped(entry.isIntersecting),
      { rootMargin: "-40% 0px -40% 0px", threshold: 0 }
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
    <div className="ed-bay-cell" style={{ "--ed-accent": card.accent }}>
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
              <span className="ed-bay-number">0{index + 1} / 06</span>
            </div>

            <div>
              <div className="ed-bay-label">{card.label}</div>
              <h3 className="ed-bay-value">{card.frontVal}</h3>
              <p className="ed-bay-sub">{card.frontSub}</p>
              <div className="ed-bay-hint">{card.status}</div>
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
  const prefersReducedMotion = usePrefersReducedMotion();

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
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <>
      <style>{STYLES}</style>

      <section
        id="event-details"
        className="ed-section"
        ref={sectionRef}
      >
        <div className="ed-container">
          <header className="ed-header">
            <div className="ed-eyebrow">
              EVENT INTELLIGENCE / 01
            </div>

            <h2 className="ed-title">
              EVENT <span>DETAILS</span>
            </h2>

            <p className="ed-description">
              Discover the philosophy, process and engineering
              experience behind REV-A-THON 3.0.
            </p>
          </header>

          <div className="ed-bay-grid">
            {CARDS.map((card, index) => (
              <TelemetryBay
                key={card.label}
                card={card}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

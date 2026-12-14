
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Activity,
  ArrowDownRight,
  ArrowRight,
  Cpu,
  Layers3,
  MapPin,
  Wrench,
  CircuitBoard,
  Workflow,
  History,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

/* ================================================
   REDUCED MOTION
================================================ */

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

/* ================================================
   STYLES
================================================ */

const STYLES = `
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=Share+Tech+Mono&display=swap');

.ed-section {
  --ed-red: #dc263d;
  --ed-red-dim: rgba(220, 38, 61, .13);
  --ed-red-line: rgba(220, 38, 61, .35);
  --ed-bg: #080809;
  --ed-panel: #101012;
  --ed-panel-light: #151517;
  --ed-border: rgba(255,255,255,.10);
  --ed-text: #eeeae7;
  --ed-muted: #858184;
  --ed-mono: 'Share Tech Mono', monospace;
  --ed-display: 'Mechsuit', 'Inter', sans-serif;

  position: relative;
  width: 100%;
  overflow: hidden;
  padding: 125px 6%;
  color: var(--ed-text);
  background: var(--ed-bg);
  font-family: 'Inter', sans-serif;
  isolation: isolate;
}

.ed-section *,
.ed-section *::before,
.ed-section *::after {
  box-sizing: border-box;
}

.ed-section::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -2;
  pointer-events: none;
  opacity: .20;
  background-image:
    linear-gradient(rgba(255,255,255,.025) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255,255,255,.025) 1px, transparent 1px);
  background-size: 48px 48px;
}

.ed-section::after {
  content: '';
  position: absolute;
  width: 650px;
  height: 650px;
  top: 2%;
  right: -25%;
  z-index: -1;
  pointer-events: none;
  background: radial-gradient(
    circle,
    rgba(160, 15, 34, .12),
    transparent 68%
  );
}

.ed-container {
  max-width: 1400px;
  margin: 0 auto;
}

/* HEADER */

.ed-header {
  display: grid;
  grid-template-columns: 1fr minmax(260px, 400px);
  align-items: end;
  gap: 40px;
  margin-bottom: 70px;
}

.ed-status {
  margin-top: 5px;
}

.ed-title {
  margin: 0;
  font-family: var(--ed-display);
  font-size: clamp(46px, 7.5vw, 100px);
  line-height: .96;
  font-weight: 400;
  letter-spacing: -2px;
  text-transform: uppercase;
}

.ed-title span {
  display: block;
  color: var(--ed-red);
}

.ed-header-side {
  padding-bottom: 8px;
}

.ed-header-side p {
  margin: 0;
  max-width: 390px;
  color: var(--ed-muted);
  font-size: 14px;
  line-height: 1.9;
}

.ed-header-index {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: 24px;
  color: var(--ed-red);
  font-family: var(--ed-mono);
  font-size: 11px;
  letter-spacing: 1.5px;
}

.ed-header-index::before {
  content: '';
  width: 30px;
  height: 1px;
  background: var(--ed-red);
}

/* SECTION LABELS */

.ed-section-label {
  display: flex;
  align-items: center;
  gap: 14px;
  color: var(--ed-red);
  font-family: var(--ed-mono);
  font-size: 11px;
  letter-spacing: 2px;
  text-transform: uppercase;
}

.ed-section-label span {
  color: var(--ed-muted);
}

.ed-section-label::after {
  content: '';
  height: 1px;
  flex: 1;
  background: var(--ed-border);
}

/* PROCESS */

.ed-process {
  margin-bottom: 105px;
}

.ed-process-heading {
  display: flex;
  justify-content: space-between;
  align-items: end;
  gap: 25px;
  margin: 24px 0 40px;
}

.ed-process-heading h3 {
  margin: 0;
  font-family: var(--ed-display);
  font-size: clamp(30px, 4.5vw, 55px);
  font-weight: 400;
  text-transform: uppercase;
}

.ed-process-heading p {
  max-width: 300px;
  margin: 0;
  color: var(--ed-muted);
  font-size: 12px;
  line-height: 1.8;
}

.ed-process-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  border-top: 1px solid var(--ed-border);
  border-bottom: 1px solid var(--ed-border);
}

.ed-process-step {
  position: relative;
  padding: 35px 32px 40px 0;
  min-width: 0;
}

.ed-process-step + .ed-process-step {
  padding-left: 32px;
  border-left: 1px solid var(--ed-border);
}

.ed-process-step-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 48px;
}

.ed-process-number {
  color: var(--ed-red);
  font-family: var(--ed-mono);
  font-size: 12px;
  letter-spacing: 2px;
}

.ed-process-arrow {
  color: var(--ed-muted);
  width: 18px;
  height: 18px;
}

.ed-process-step h4 {
  margin: 0 0 14px;
  font-family: var(--ed-display);
  font-size: clamp(25px, 3.4vw, 40px);
  font-weight: 400;
  text-transform: uppercase;
}

.ed-process-step p {
  max-width: 290px;
  margin: 0;
  color: var(--ed-muted);
  font-size: 12px;
  line-height: 1.8;
}

.ed-process-line {
  width: 100%;
  height: 2px;
  margin-top: 32px;
  background: var(--ed-border);
  overflow: hidden;
}

.ed-process-line span {
  display: block;
  height: 100%;
  width: 0;
  background: var(--ed-red);
}

/* TECHNICAL DOMAINS */

.ed-domains {
  margin-bottom: 105px;
}

.ed-domains-heading {
  margin: 24px 0 38px;
  font-family: var(--ed-display);
  font-size: clamp(30px, 4.5vw, 55px);
  font-weight: 400;
  text-transform: uppercase;
}

.ed-domains-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
}

.ed-domain {
  position: relative;
  min-height: 215px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 28px;
  border: 1px solid var(--ed-border);
  background: var(--ed-panel);
  transition:
    border-color .3s ease,
    background .3s ease,
    transform .3s ease;
  overflow: hidden;
}

.ed-domain::after {
  content: '';
  position: absolute;
  width: 100px;
  height: 100px;
  right: -30px;
  bottom: -35px;
  border: 1px solid rgba(220,38,61,.14);
  transform: rotate(45deg);
  transition: transform .4s ease;
}

.ed-domain:hover {
  border-color: var(--ed-red-line);
  background: #151113;
  transform: translateY(-4px);
}

.ed-domain:hover::after {
  transform: rotate(90deg) scale(1.3);
}

.ed-domain-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.ed-domain-icon {
  color: var(--ed-red);
  width: 26px;
  height: 26px;
}

.ed-domain-number {
  color: var(--ed-muted);
  font-family: var(--ed-mono);
  font-size: 11px;
}

.ed-domain h4 {
  margin: 30px 0 0;
  font-family: var(--ed-display);
  font-size: clamp(22px, 2.5vw, 31px);
  font-weight: 400;
  text-transform: uppercase;
}

/* EXPERIENCE + LEGACY */

.ed-experience {
  display: grid;
  grid-template-columns: 1fr .55fr;
  border: 1px solid var(--ed-border);
  background: var(--ed-panel);
}

.ed-experience-main {
  padding: clamp(30px, 5vw, 55px);
}

.ed-experience-main h3 {
  margin: 24px 0 20px;
  max-width: 650px;
  font-family: var(--ed-display);
  font-size: clamp(32px, 4.5vw, 57px);
  line-height: 1.1;
  font-weight: 400;
  text-transform: uppercase;
}

.ed-experience-main h3 span {
  color: var(--ed-red);
}

.ed-experience-main p {
  max-width: 560px;
  margin: 0;
  color: var(--ed-muted);
  font-size: 13px;
  line-height: 1.9;
}

.ed-experience-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 9px;
  margin-top: 30px;
}

.ed-experience-tag {
  padding: 9px 12px;
  border: 1px solid var(--ed-border);
  color: #c5bfc0;
  font-family: var(--ed-mono);
  font-size: 10px;
  letter-spacing: 1px;
}

.ed-legacy {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 35px;
  border-left: 1px solid var(--ed-border);
  background: linear-gradient(
    145deg,
    rgba(220,38,61,.08),
    transparent 70%
  );
}

.ed-legacy-icon {
  color: var(--ed-red);
  width: 27px;
  height: 27px;
}

.ed-legacy-content {
  margin-top: 55px;
}

.ed-legacy-label {
  color: var(--ed-muted);
  font-family: var(--ed-mono);
  font-size: 10px;
  letter-spacing: 2px;
  margin-bottom: 15px;
}

.ed-legacy-title {
  margin: 0;
  font-family: var(--ed-display);
  font-size: clamp(27px, 3vw, 38px);
  line-height: 1.15;
  font-weight: 400;
}

.ed-legacy-editions {
  display: flex;
  gap: 8px;
  margin-top: 20px;
}

.ed-legacy-editions span {
  padding: 8px 10px;
  border: 1px solid var(--ed-red-line);
  color: var(--ed-red);
  font-family: var(--ed-mono);
  font-size: 10px;
}

/* VENUE */

.ed-venue {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 30px;
  margin-top: 60px;
  padding: 25px 30px;
  border: 1px solid var(--ed-border);
  background: linear-gradient(
    110deg,
    rgba(220, 38, 61, .08),
    var(--ed-panel) 65%
  );
}

.ed-venue-label {
  color: var(--ed-red);
  font-family: var(--ed-mono);
  font-size: 11px;
  letter-spacing: 2px;
  margin-bottom: 10px;
}

.ed-venue-name {
  margin: 0;
  color: var(--ed-text);
  font-family: var(--ed-display);
  font-size: clamp(20px, 3vw, 32px);
  font-weight: 400;
  text-transform: uppercase;
}

.ed-venue-icon {
  flex-shrink: 0;
  color: var(--ed-red);
  width: 28px;
  height: 28px;
}

/* FOOTER */

.ed-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  margin-top: 60px;
  padding-top: 20px;
  border-top: 1px solid var(--ed-border);
  color: var(--ed-muted);
  font-family: var(--ed-mono);
  font-size: 10px;
  letter-spacing: 1.5px;
}

.ed-footer-right {
  display: flex;
  align-items: center;
  gap: 9px;
  color: var(--ed-red);
}

/* RESPONSIVE */

@media (max-width: 850px) {
  .ed-section {
    padding: 95px 5%;
  }

  .ed-header {
    grid-template-columns: 1fr;
    gap: 25px;
  }

  .ed-header-side {
    max-width: 550px;
  }

  .ed-process-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .ed-process-step {
    padding: 30px 25px 35px 0;
  }

  .ed-process-step + .ed-process-step {
    padding-left: 25px;
  }

  .ed-process-step:nth-child(3) {
    padding-left: 0;
    border-left: 0;
    border-top: 1px solid var(--ed-border);
  }

  .ed-domains-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .ed-experience {
    grid-template-columns: 1fr;
  }

  .ed-legacy {
    border-left: 0;
    border-top: 1px solid var(--ed-border);
    min-height: 230px;
  }
}

@media (max-width: 580px) {
  .ed-section {
    padding: 75px 5%;
  }

  .ed-header {
    margin-bottom: 48px;
  }

  .ed-title {
    font-size: clamp(43px, 12vw, 65px);
    letter-spacing: -1px;
  }

  .ed-header-side p {
    font-size: 13px;
  }

  .ed-process,
  .ed-domains {
    margin-bottom: 75px;
  }

  .ed-process-heading {
    flex-direction: column;
    align-items: flex-start;
    gap: 15px;
  }

  .ed-process-grid {
    grid-template-columns: 1fr;
  }

  .ed-process-step,
  .ed-process-step + .ed-process-step {
    padding: 25px 0;
    border-left: 0;
  }

  .ed-process-step + .ed-process-step {
    border-top: 1px solid var(--ed-border);
  }

  .ed-process-step-top {
    margin-bottom: 25px;
  }

  .ed-process-step h4 {
    font-size: 34px;
  }

  .ed-domains-grid {
    grid-template-columns: 1fr;
    gap: 10px;
  }

  .ed-domain {
    min-height: 155px;
    padding: 22px;
  }

  .ed-domain h4 {
    margin-top: 20px;
    font-size: 27px;
  }

  .ed-experience-main {
    padding: 28px 23px;
  }

  .ed-experience-main h3 {
    font-size: 36px;
  }

  .ed-legacy {
    padding: 27px 23px;
  }

  .ed-venue {
    padding: 22px;
    gap: 15px;
  }

  .ed-venue-name {
    font-size: 21px;
    line-height: 1.3;
  }

  .ed-footer {
    flex-direction: column;
    align-items: flex-start;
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

/* ================================================
   EVENT DETAILS
================================================ */

export default function EventDetails() {
  const sectionRef = useRef(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;

    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const reveal = (selector, options = {}) => {
        const elements = gsap.utils.toArray(selector, section);

        if (!elements.length) return;

        const {
          trigger,
          scrollTrigger: scrollTriggerOptions,
          ...animationOptions
        } = options;

        gsap.from(elements, {
          opacity: 0,
          y: 35,
          duration: 0.85,
          stagger: 0.12,
          ease: "power3.out",
          ...animationOptions,
          scrollTrigger: {
            trigger: trigger || elements[0],
            start: "top 85%",
            once: true,
            ...scrollTriggerOptions,
          },
        });
      };

      reveal(".ed-header", {
        y: 45,
        duration: 1,
      });

      reveal(".ed-process-step", {
        y: 30,
        stagger: 0.18,
        scrollTrigger: {
          trigger: ".ed-process-grid",
          start: "top 82%",
          once: true,
        },
      });

      reveal(".ed-domain", {
        y: 35,
        stagger: 0.14,
        scrollTrigger: {
          trigger: ".ed-domains-grid",
          start: "top 82%",
          once: true,
        },
      });

      reveal(".ed-experience", {
        y: 40,
        duration: 1,
        scrollTrigger: {
          trigger: ".ed-experience",
          start: "top 85%",
          once: true,
        },
      });

      reveal(".ed-venue", {
        y: 30,
        duration: 0.8,
      });

      gsap.to(".ed-process-line span", {
        width: "100%",
        duration: 1.4,
        stagger: 0.2,
        ease: "power2.inOut",
        scrollTrigger: {
          trigger: ".ed-process-grid",
          start: "top 75%",
          once: true,
        },
      });
    }, section);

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

          {/* HEADER */}

          <header className="ed-header">
            <div>
              <h2 className="ed-title">
                EVENT
                <span className="ed-status">DETAILS</span>
              </h2>
            </div>

            <div className="ed-header-side">
              <p>
                Every system has a story beneath its surface.
                Discover the philosophy, process and engineering
                experience behind REV-A-THON 3.0.
              </p>

              <div className="ed-header-index">
                SYSTEM OVERVIEW / REV-03
              </div>
            </div>
          </header>

          {/* PROCESS */}

          <section className="ed-process">
            <div className="ed-section-label">
              01 <span>/</span> THE PROCESS
            </div>

            <div className="ed-process-heading">
              <h3>THREE STEPS. ONE MINDSET.</h3>

              <p>
                A continuous cycle of investigation,
                reconsideration and reconstruction.
              </p>
            </div>

            <div className="ed-process-grid">

              <article className="ed-process-step">
                <div className="ed-process-step-top">
                  <span className="ed-process-number">
                    STEP / 01
                  </span>
                  <Activity className="ed-process-arrow" />
                </div>

                <h4>REVERSE.</h4>

                <p>
                  Break down existing systems. Examine their
                  components, functionality and interactions.
                </p>

                <div className="ed-process-line">
                  <span />
                </div>
              </article>

              <article className="ed-process-step">
                <div className="ed-process-step-top">
                  <span className="ed-process-number">
                    STEP / 02
                  </span>
                  <Layers3 className="ed-process-arrow" />
                </div>

                <h4>RETHINK.</h4>

                <p>
                  Question existing designs and logic.
                  Investigate how systems work and how they
                  could work differently.
                </p>

                <div className="ed-process-line">
                  <span />
                </div>
              </article>

              <article className="ed-process-step">
                <div className="ed-process-step-top">
                  <span className="ed-process-number">
                    STEP / 03
                  </span>
                  <Wrench className="ed-process-arrow" />
                </div>

                <h4>REBUILD.</h4>

                <p>
                  Reconstruct, modify or improve.
                  Turn understanding into practical engineering.
                </p>

                <div className="ed-process-line">
                  <span />
                </div>
              </article>

            </div>
          </section>

          {/* TECHNICAL DOMAINS */}

          <section className="ed-domains">
            <div className="ed-section-label">
              02 <span>/</span> TECHNICAL ARENA
            </div>

            <h3 className="ed-domains-heading">
              BUILT ON ENGINEERING.
            </h3>

            <div className="ed-domains-grid">

              <article className="ed-domain">
                <div className="ed-domain-top">
                  <Cpu className="ed-domain-icon" />
                  <span className="ed-domain-number">01</span>
                </div>
                <h4>ROBOTICS</h4>
              </article>

              <article className="ed-domain">
                <div className="ed-domain-top">
                  <CircuitBoard className="ed-domain-icon" />
                  <span className="ed-domain-number">02</span>
                </div>
                <h4>ELECTRONICS</h4>
              </article>

              <article className="ed-domain">
                <div className="ed-domain-top">
                  <Workflow className="ed-domain-icon" />
                  <span className="ed-domain-number">03</span>
                </div>
                <h4>EMBEDDED SYSTEMS</h4>
              </article>

            </div>
          </section>

          {/* EXPERIENCE + LEGACY */}

          <section className="ed-experience">

            <div className="ed-experience-main">
              <div className="ed-section-label">
                03 <span>/</span> THE EXPERIENCE
              </div>

              <h3>
                THINK BEYOND
                <br />
                THE <span>OBVIOUS.</span>
              </h3>

              <p>
                Step into a hands-on engineering experience
                built around investigation, experimentation
                and practical problem-solving. Explore how
                systems work, challenge existing ideas and
                turn your understanding into something tangible.
              </p>

              <div className="ed-experience-tags">
                <span className="ed-experience-tag">
                  ANALYSE
                </span>
                <span className="ed-experience-tag">
                  EXPERIMENT
                </span>
                <span className="ed-experience-tag">
                  RECONSTRUCT
                </span>
              </div>
            </div>

            <div className="ed-legacy">
              <History className="ed-legacy-icon" />

              <div className="ed-legacy-content">
                <div className="ed-legacy-label">
                  THE CONTINUING SERIES
                </div>

                <h3 className="ed-legacy-title">
                  BUILT ON
                  <br />
                  WHAT CAME
                  <br />
                  BEFORE.
                </h3>

                <div className="ed-legacy-editions">
                  <span>REV 01</span>
                  <span>REV 02</span>
                  <span>REV 03</span>
                </div>
              </div>
            </div>

          </section>

          {/* VENUE */}

          <div className="ed-venue">
            <div>
              <div className="ed-venue-label">
                EVENT VENUE
              </div>

              <h3 className="ed-venue-name">
                College of Engineering Chengannur
              </h3>
            </div>

            <MapPin className="ed-venue-icon" />
          </div>

          {/* FOOTER STRIP */}

          <div className="ed-footer">
            <span>REV-A-THON 3.0 / EVENT DETAILS</span>

            <div className="ed-footer-right">
              <span>REVERSE / RETHINK / REBUILD</span>
              <ArrowDownRight size={14} />
            </div>
          </div>

        </div>
      </section>
    </>
  );
}

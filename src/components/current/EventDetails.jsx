import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MapPin } from "lucide-react";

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
  --ed-red-line: rgba(220, 38, 61, .35);
  --ed-bg: #080809;
  --ed-panel: #101012;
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

/* EVENT QUICK INFO */

.ed-quick-info {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  margin: 55px 0 90px;
  border: 1px solid var(--ed-border);
  background: var(--ed-panel);
}

.ed-info-item {
  position: relative;
  padding: 28px;
  min-width: 0;
  overflow: hidden;
  transition: background .3s ease;
}

.ed-info-item:hover {
  background: #151113;
}

.ed-info-item + .ed-info-item {
  border-left: 1px solid var(--ed-border);
}

.ed-info-label {
  color: var(--ed-red);
  font-family: var(--ed-mono);
  font-size: 10px;
  letter-spacing: 2px;
  margin-bottom: 16px;
}

.ed-info-value {
  margin: 0;
  color: var(--ed-text);
  font-family: var(--ed-display);
  font-size: clamp(19px, 2.5vw, 29px);
  line-height: 1.2;
  font-weight: 400;
  text-transform: uppercase;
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

  .ed-quick-info {
    margin: 45px 0 75px;
  }

  .ed-info-item {
    padding: 22px;
  }
}

/* Stack the quick-info cards earlier so long words don't clip */
@media (max-width: 720px) {
  .ed-quick-info {
    grid-template-columns: 1fr;
    margin: 40px 0 65px;
  }

  .ed-info-item {
    padding: 21px;
  }

  .ed-info-item + .ed-info-item {
    border-left: 0;
    border-top: 1px solid var(--ed-border);
  }

  .ed-info-value {
    font-size: 25px;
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

/* Very small phones (320 to 380px) */
@media (max-width: 380px) {
  .ed-title {
    font-size: 38px;
  }

  .ed-venue > div {
    min-width: 0;
  }

  .ed-venue-name {
    font-size: 17px;
    overflow-wrap: anywhere;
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

      reveal(".ed-info-item", {
        y: 30,
        stagger: 0.15,
        scrollTrigger: {
          trigger: ".ed-quick-info",
          start: "top 82%",
          once: true,
        },
      });

      reveal(".ed-venue", {
        y: 30,
        duration: 0.8,
      });

      reveal(".ed-footer", {
        y: 20,
        duration: 0.8,
      });
    }, section);

    // Re-measure trigger positions once fonts finish loading
    document.fonts?.ready.then(() => ScrollTrigger.refresh());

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
            </div>
          </header>

          {/* EVENT QUICK INFO */}

          <div className="ed-quick-info">

            <div className="ed-info-item">
              <div className="ed-info-label">
                EVENT FORMAT
              </div>
              <h3 className="ed-info-value">
                OVERNIGHT EVENT
              </h3>
            </div>

            <div className="ed-info-item">
              <div className="ed-info-label">
                PARTICIPATION MODE
              </div>
              <h3 className="ed-info-value">
                OFFLINE / ON CAMPUS
              </h3>
            </div>

            <div className="ed-info-item">
              <div className="ed-info-label">
                TOTAL PRIZE POOL
              </div>
              <h3 className="ed-info-value">
                ₹50,000
              </h3>
            </div>

          </div>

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
              <span>23 / 24 JANUARY 2027</span>
            </div>
          </div>

        </div>
      </section>
    </>
  );
}
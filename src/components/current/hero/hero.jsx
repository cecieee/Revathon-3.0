
import { useCallback, useRef } from "react";
import gsap from "gsap";

import HelmetDraw from "./HelmetDraw";
import "./hero.css";


export default function Hero({ startAnimation = false }) {
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const ctaRef = useRef(null);

  const revealHero = useCallback(() => {
  const elements = [
    titleRef.current,
    subtitleRef.current,
    ctaRef.current,
  ];

  gsap.killTweensOf(elements);

  gsap.timeline()
    .to(titleRef.current, {
      autoAlpha: 1,
      y: 0,
      duration: 0.7,
      ease: "power3.out",
    })
    .to(subtitleRef.current, {
      autoAlpha: 1,
      y: 0,
      duration: 0.5,
      ease: "power2.out",
    }, "-=0.2")
    .to(ctaRef.current, {
      autoAlpha: 1,
      y: 0,
      duration: 0.5,
      ease: "back.out(1.5)",
    }, "-=0.15");
}, []);

  return (
    <section className="hero">
      {/* BACKGROUND HELMET */}
      <div className="hero__visual">
        <HelmetDraw
          start={startAnimation}
          onDrawComplete={revealHero}
        />
      </div>

      {/* EVENT BRANDING */}
      <div className="hero__content">
        <h1 ref={titleRef} className="hero__title">
          <span className="hero__title-main">REV-A-THON</span>
          <span className="hero__edition">3.0</span>
        </h1>

        <p ref={subtitleRef} className="hero__subtitle">
          Reverse. Rethink. Rebuild.
        </p>

        <a
          ref={ctaRef}
          className="hero__cta"
          href="#register"
          aria-label="Register for REV-A-THON 3.0"
        >
          <span>REGISTER NOW</span>
          <span className="hero__cta-arrow" aria-hidden="true">
            ↗
          </span>
        </a>
      </div>
    </section>
  );
}

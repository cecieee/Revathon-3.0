
import { useCallback, useRef } from "react";
import gsap from "gsap";

import HelmetDraw from "./HelmetDraw";
import "./Hero.css";

const PETAL_COUNT = 18;

function SakuraPetals({ foreground = false }) {
  return (
    <div
      className={`hero__petals ${
        foreground ? "hero__petals--front" : "hero__petals--back"
      }`}
      aria-hidden="true"
    >
      {Array.from({ length: PETAL_COUNT }, (_, i) => {
        const size = 7 + (i % 4) * 2;

        return (
          <span
            key={i}
            className="hero__petal"
            style={{
              left: `${(i * 37 + 11) % 100}%`,
              width: `${size}px`,
              height: `${size * 1.45}px`,
              animationDuration: `${14 + ((i * 7) % 13)}s`,
              animationDelay: `-${(i * 3) % 20}s`,
              opacity: foreground
                ? 0.45 + (i % 3) * 0.12
                : 0.2 + (i % 4) * 0.09,
            }}
          />
        );
      })}
    </div>
  );
}

export default function Hero({ startAnimation = false }) {
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);

  const revealHero = useCallback(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) {
      gsap.set([titleRef.current, subtitleRef.current], {
        autoAlpha: 1,
        y: 0,
      });

      return;
    }

    const timeline = gsap.timeline();

    timeline.to(titleRef.current, {
      autoAlpha: 1,
      y: 0,
      duration: 0.55,
      ease: "power2.out",
    });

    timeline.to(
      subtitleRef.current,
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.45,
        ease: "power2.out",
      },
      "-=0.25"
    );
  }, []);

  return (
    <section
      className="hero"
      style={{
        position: "relative",
        display: "block",
        width: "100%",
        minHeight: "100vh",
        minHeight: "100svh",
        overflow: "hidden",
      }}
    >
      {/* BACKGROUND PETALS */}
      <SakuraPetals />

      {/* BACKGROUND HELMET */}
      <div
        className="hero__visual"
        style={{
          position: "absolute",
          zIndex: 1,
          width: "min(78vw, 850px)",
          top: "50%",
          left: "calc(50% + 45px)",
          transform: "translate(-50%, -50%)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          pointerEvents: "none",
        }}
      >
        <HelmetDraw
          start={startAnimation}
          onDrawComplete={revealHero}
        />
      </div>

      {/* FOREGROUND PETALS */}
      <SakuraPetals foreground />

      {/* CENTRED EVENT BRANDING */}
      <div
        className="hero__content"
        style={{
          position: "absolute",
          zIndex: 3,
          inset: 0,
          width: "100%",
          minHeight: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
          padding: "30px 20px",
          pointerEvents: "none",
        }}
      >
        <h1
          ref={titleRef}
          className="hero__title"
          style={{
            display: "block",
            width: "100%",
            textAlign: "center",
            margin: 0,
          }}
        >
          REV-A-THON
          <span className="hero__edition">3.0</span>
        </h1>

        <p
          ref={subtitleRef}
          className="hero__subtitle"
          style={{
            width: "100%",
            textAlign: "center",
          }}
        >
          Reverse. Rethink. Rebuild.
        </p>
      </div>
    </section>
  );
}

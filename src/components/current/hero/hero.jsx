
import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import GradientASCII from "./GradientASCII";
import HelmetDraw from "./HelmetDraw";
import TechText from "./TechText";
import awakeningScene from "../../../assets/revathon3/about/bg.webp";
import fightSamurai from "../../../assets/revathon3/about/fight.webp";
import "./hero.css";

gsap.registerPlugin(ScrollTrigger);


export default function Hero({ startAnimation = false }) {
  const heroRef = useRef(null);
  const leftSamuraiRef = useRef(null);
  const rightSamuraiRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const ctaRef = useRef(null);
  const [samuraiDone, setSamuraiDone] = useState(false);
  const [eclipseReady, setEclipseReady] = useState(false);
  const [horizonReady, setHorizonReady] = useState(false);
  const [helmetStarted, setHelmetStarted] = useState(false);

  useEffect(() => {
    if (!samuraiDone) return;
    setEclipseReady(true);
    const horizonTimer = setTimeout(() => setHorizonReady(true), 600);
    const helmetTimer = setTimeout(() => setHelmetStarted(true), 1300);
    return () => {
      clearTimeout(horizonTimer);
      clearTimeout(helmetTimer);
    };
  }, [samuraiDone]);

  useEffect(() => {
    const hero = heroRef.current;
    const left = leftSamuraiRef.current;
    const right = rightSamuraiRef.current;
    if (!hero || !left || !right) return;

    const ctx = gsap.context(() => {
      gsap.set(left, { x: "-65vw", autoAlpha: 0 });
      gsap.set(right, { x: "65vw", autoAlpha: 0 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: hero,
          start: "top top",
          end: "+=700",
          pin: true,
          scrub: 0.8,
          onUpdate: (self) => {
            if (self.progress >= 0.85) {
              setSamuraiDone(true);
            }
          },
          onLeave: () => setSamuraiDone(true),
        },
      });

      tl.to(
        left,
        {
          x: 0,
          autoAlpha: 1,
          ease: "power2.out",
        },
        0
      ).to(
        right,
        {
          x: 0,
          autoAlpha: 1,
          ease: "power2.out",
        },
        0
      );
    }, hero);

    return () => ctx.revert();
  }, []);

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
    .set(subtitleRef.current, {
      autoAlpha: 1,
      y: 0,
    }, "+=0.1")
    .fromTo(
      subtitleRef.current.querySelectorAll(".hero__subtitle-word"),
      { autoAlpha: 0, y: 14 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.75,
        stagger: 0.55,
        ease: "power2.out",
      }
    )
    .to(ctaRef.current, {
      autoAlpha: 1,
      y: 0,
      duration: 0.5,
      ease: "back.out(1.5)",
    }, "+=0.1");
}, []);

  return (
    <section ref={heroRef} className="hero">
      {/* BACKGROUND ASCII GRADIENT */}
      <div className="hero__bg" aria-hidden="true">
        <GradientASCII
          className={`hero__bg-layer hero__bg-layer--horizon${horizonReady ? " is-visible" : ""}`}
          colors={["#450a0a", "#dc2626", "#f87171", "#fecaca"]}
          shape="horizon"
          characters=" 01"
          cellSize={18}
          density={0.8}
        />
        <div className={`hero__eclipse-core${eclipseReady ? " is-visible" : ""}`} />
        <GradientASCII
          className={`hero__bg-layer hero__bg-layer--eclipse${eclipseReady ? " is-visible" : ""}`}
          colors={["#450a0a", "#dc2626", "#f87171", "#fecaca"]}
          shape="eclipse"
          characters=" 01"
          cellSize={18}
          density={0.8}
        />
      </div>

      {/* BOTTOM DOJO SCENE */}
      <img
        className="hero__bottom-img"
        src={awakeningScene}
        alt=""
        aria-hidden="true"
      />

      {/* CLASHING SAMURAIS */}
      <div className="hero__clash" aria-hidden="true">
        <img
          ref={leftSamuraiRef}
          className="hero__samurai hero__samurai--left"
          src={fightSamurai}
          alt=""
        />
        <img
          ref={rightSamuraiRef}
          className="hero__samurai hero__samurai--right"
          src={fightSamurai}
          alt=""
        />
      </div>

      {/* BACKGROUND HELMET */}
      <div className={`hero__visual${helmetStarted ? " hero__visual--active" : ""}`}>
        <HelmetDraw
          start={startAnimation && helmetStarted}
          onDrawComplete={revealHero}
        />
      </div>

      {/* EVENT BRANDING */}
      <div className="hero__content">
        <h1 ref={titleRef} className="hero__title">
          <span className="hero__title-text">
            REV-A-THON 3.0 — Reverse Engineering Hackathon in Kerala
          </span>
          <span className="hero__title-canvas" aria-hidden="true">
            <TechText
              text="REV-A-THON 3.0"
              fontFamily='"Mechsuit", sans-serif'
              fontWeight={400}
              fontSize={120}
              letterSpacing={0.02}
              color="#eee5d3"
              accentColor={["#ef4444", "#3b82f6", "#eab308", "#22c55e"]}
              reveal="letter"
              dashLength={4}
              dashGap={2}
              specks={15}
              intro="none"
              lineStyle="solid"
              clickKick
              guides={false}
            />
          </span>
        </h1>

        <p ref={subtitleRef} className="hero__subtitle">
          <span className="hero__subtitle-word">Reverse.</span>
          <span className="hero__subtitle-word">Rethink.</span>
          <span className="hero__subtitle-word">Rebuild.</span>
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

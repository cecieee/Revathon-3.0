
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import "./LoadingScreen.css";

function LoadingScreen({ onComplete }) {
  const rootRef = useRef(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const counter = { value: 0 };

    const ctx = gsap.context(() => {
      const timeline = gsap.timeline({
        onComplete: () => {
          onComplete?.();
        },
      });

      timeline
        // Reveal REV-A-THON title
        .fromTo(
          ".loading-title",
          {
            autoAlpha: 0,
            y: 30,
            letterSpacing: "0.3em",
          },
          {
            autoAlpha: 1,
            y: 0,
            letterSpacing: "0.12em",
            duration: 1.2,
            ease: "power3.out",
          }
        )

        // Reveal subtitle
        .fromTo(
          ".loading-subtitle",
          {
            autoAlpha: 0,
            y: 10,
          },
          {
            autoAlpha: 0.65,
            y: 0,
            duration: 0.7,
            ease: "power2.out",
          },
          "-=0.5"
        )

        // Animate progress
        .to(
          counter,
          {
            value: 100,
            duration: 3,
            ease: "power1.inOut",

            onUpdate: () => {
              setProgress(Math.round(counter.value));
            },
          },
          "-=0.2"
        );
    }, root);

    return () => ctx.revert();
  }, [onComplete]);

  return (
    <div ref={rootRef} className="loading-screen">
      <div className="loading-content">

        <h1 className="loading-title">
          REV-A-THON <span>3.0</span>
        </h1>

        <p className="loading-subtitle">
          PREPARING THE EXPERIENCE
        </p>

        <div className="loading-progress">

          <div className="loading-progress__track">
            <div
              className="loading-progress__fill"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="loading-progress__info">
            <span>INITIALIZING</span>
            <span>{progress}%</span>
          </div>

        </div>
      </div>
    </div>
  );
}

export default LoadingScreen;

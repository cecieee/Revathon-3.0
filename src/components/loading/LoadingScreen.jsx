
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import "./LoadingScreen.css";

function LoadingScreen({ onComplete }) {
  const rootRef = useRef(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const bodyOverflow = document.body.style.overflow;
    const documentOverflow = document.documentElement.style.overflow;

    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = bodyOverflow;
      document.documentElement.style.overflow = documentOverflow;
    };
  }, []);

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
        .fromTo(
          ".wandering-eyes",
          {
            autoAlpha: 0,
            scale: 0.82,
            y: 12,
          },
          {
            autoAlpha: 1,
            scale: 1,
            y: 0,
            duration: 0.9,
            ease: "power3.out",
          },
        )
        .to(
          counter,
          {
            value: 100,
            duration: 3.1,
            ease: "power1.inOut",
            onUpdate: () => setProgress(Math.round(counter.value)),
          },
          0.2,
        )
        .to(
          ".wandering-eyes",
          {
            autoAlpha: 0,
            scale: 1.08,
            duration: 0.55,
            delay: 2.2,
            ease: "power2.in",
          },
        );
    }, root);

    return () => ctx.revert();
  }, [onComplete]);

  return (
    <div ref={rootRef} className="loading-screen">
      <div className="loading-content">
        <span
          className="wandering-eyes"
          role="status"
          aria-label="Loading"
        >
          <span className="wandering-eyes__pair" aria-hidden="true">
            <span className="wandering-eyes__eye" />
            <span className="wandering-eyes__eye" />
          </span>
        </span>
        <div
          className="loading-progress"
          role="progressbar"
          aria-label="Loading progress"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={progress}
        >
          <svg
            className="loading-progress__curve"
            viewBox="0 0 320 56"
            role="presentation"
            aria-hidden="true"
          >
            <path
              className="loading-progress__track"
              d="M 4 6 Q 160 58 316 6"
              pathLength="100"
            />
            <path
              className="loading-progress__fill"
              d="M 4 6 Q 160 58 316 6"
              pathLength="100"
              strokeDasharray={`${progress} 100`}
            />
          </svg>
          <span className="loading-progress__value">{progress}%</span>
        </div>
      </div>
    </div>
  );
}

export default LoadingScreen;


import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

import img08447 from "../assets/highlights/DSC08447.webp";
import img08453 from "../assets/highlights/DSC08453.webp";
import img08474 from "../assets/highlights/DSC08474.webp";
import img08476 from "../assets/highlights/DSC08476.webp";
import img08519 from "../assets/highlights/DSC08519.webp";
import img08527 from "../assets/highlights/DSC08527.webp";
import img08533 from "../assets/highlights/DSC08533.webp";
import img08537 from "../assets/highlights/DSC08537.webp";
import img08642 from "../assets/highlights/DSC08642.webp";
import img09478 from "../assets/highlights/DSC09478.webp";
import img09510 from "../assets/highlights/DSC09510.webp";
import img09524 from "../assets/highlights/DSC09524.webp";

import "./Highlights.css";

const HIGHLIGHTS = [
  img08447,
  img08453,
  img08474,
  img08476,
  img08519,
  img08527,
  img08533,
  img08537,
  img08642,
  img09478,
  img09510,
  img09524,
];

const PANELS = [
  { id: "left", transition: "shutter" },
  { id: "center", transition: "focus" },
  { id: "right", transition: "wipe" },
];

const ROTATION_INTERVAL = 1800;

function HighlightCard({ panel, index, paused }) {
  const imageRef = useRef(null);
  const overlayRef = useRef(null);

  const [itemIndex, setItemIndex] = useState(index);
  const itemIndexRef = useRef(index);

  useEffect(() => {
    const image = imageRef.current;
    const overlay = overlayRef.current;

    if (!image || (panel.transition !== "focus" && !overlay)) {
      return;
    }

    let timer;
    let timeline;

    const resetAnimation = () => {
      timeline?.kill();

      if (panel.transition === "shutter") {
        gsap.set(overlay, {
          scaleY: 0,
          transformOrigin: "top",
        });
      }

      if (panel.transition === "wipe") {
        gsap.set(overlay, {
          scaleX: 0,
          transformOrigin: "right",
        });
      }

      if (panel.transition === "focus") {
        gsap.set(image, {
          filter: "blur(0px)",
          scale: 1.02,
          opacity: 1,
        });
      }
    };

    // Reset any interrupted animation before doing anything else.
    resetAnimation();

    if (
      paused ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const rotate = () => {
      const nextIndex =
        (itemIndexRef.current + 3) % HIGHLIGHTS.length;

      const changeImage = () => {
        itemIndexRef.current = nextIndex;
        setItemIndex(nextIndex);
      };

      timeline = gsap.timeline({
        onComplete: () => {
          timer = window.setTimeout(rotate, ROTATION_INTERVAL);
        },
      });

      if (panel.transition === "shutter") {
        timeline
          .to(overlay, {
            scaleY: 1,
            transformOrigin: "bottom",
            duration: 0.45,
            ease: "power3.in",
          })
          .call(changeImage)
          .set(overlay, {
            transformOrigin: "top",
          })
          .to(overlay, {
            scaleY: 0,
            duration: 0.55,
            ease: "power3.out",
          });
      }

      if (panel.transition === "focus") {
        timeline
          .to(image, {
            filter: "blur(16px)",
            scale: 1.08,
            opacity: 0.2,
            duration: 0.45,
            ease: "power2.in",
          })
          .call(changeImage)
          .to(image, {
            filter: "blur(0px)",
            scale: 1.02,
            opacity: 1,
            duration: 0.65,
            ease: "power2.out",
          });
      }

      if (panel.transition === "wipe") {
        timeline
          .to(overlay, {
            scaleX: 1,
            transformOrigin: "left",
            duration: 0.45,
            ease: "power3.in",
          })
          .call(changeImage)
          .set(overlay, {
            transformOrigin: "right",
          })
          .to(overlay, {
            scaleX: 0,
            duration: 0.55,
            ease: "power3.out",
          });
      }
    };

    timer = window.setTimeout(rotate, ROTATION_INTERVAL);

    return () => {
      window.clearTimeout(timer);
      resetAnimation();
    };
  }, [paused, panel.transition]);

  return (
    <article className={`highlight-card highlight-card--${panel.id}`}>
      <div className="highlight-card__image">
        <img
          ref={imageRef}
          src={HIGHLIGHTS[itemIndex]}
          alt={`REV-A-THON event highlight ${itemIndex + 1}`}
          loading="eager"
          decoding="async"
          draggable="false"
        />

        <div
          ref={overlayRef}
          className={`highlight-card__overlay highlight-card__overlay--${panel.transition}`}
        />

        <div className="highlight-card__shade" />

        <span className="highlight-card__number">
          0{index + 1}
        </span>
      </div>
    </article>
  );
}

export default function Highlights() {
  const [paused, setPaused] = useState(false);

  // Preload all gallery images so transitions don't wait for downloads.
  useEffect(() => {
    HIGHLIGHTS.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  return (
    <section
      className="highlights"
      id="highlights"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <header className="highlights__header">
        <div>
          <h2>HIGHLIGHTS</h2>
        </div>
      </header>

      <div className="highlights__grid">
        {PANELS.map((panel, index) => (
          <HighlightCard
            key={panel.id}
            panel={panel}
            index={index}
            paused={paused}
          />
        ))}
      </div>
    </section>
  );
}


import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";

import SamuraiHelmet from "./SamuraiHelmet";
import "./HelmetDraw.css";

const STARTING_PATHS = [
  // Horn entry points
  "hornInnerLeft",
  "hornInnerRight",

  // Lower side entry points
  "neckEdgeLeft",
  "neckEdgeRight",

  // Central construction entry points
  "axis",
  "bowlArc",
  "bowlCentreRidge",
  "crestBaseOutline",
  "visorCentre",
  "noseRidge",
];

export default function HelmetDraw({
  className = "",
  start = false,
  onDrawComplete,
}) {
  const containerRef = useRef(null);

  useLayoutEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const svg = container.querySelector("svg");
    const artwork = container.querySelector(".helmet-draw__art");

    if (!svg || !artwork) return;

    const paths = Array.from(
      svg.querySelectorAll("path[id]")
    );

    // Prepare all SVG paths.
    paths.forEach((path) => {
      const length = path.getTotalLength();

      path.style.strokeDasharray = `${length}`;
      path.style.strokeDashoffset = `${length}`;
    });

    gsap.set(artwork, {
      filter: "blur(0px)",
      opacity: 1,
    });

    // Wait for the Shoji doors to begin opening.
    if (!start) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) {
      paths.forEach((path) => {
        path.style.strokeDasharray = "none";
        path.style.strokeDashoffset = "0";
      });

      gsap.set(artwork, {
        filter: "blur(14px)",
        opacity: 0.48,
      });

      onDrawComplete?.();
      return;
    }

    const ctx = gsap.context(() => {
      const drawn = new Set();

      const timeline = gsap.timeline({
        defaults: {
          ease: "power2.inOut",
        },
      });

      const getPaths = (ids) =>
        ids
          .map((id) => svg.querySelector(`#${id}`))
          .filter(Boolean);

      const draw = (
        ids,
        duration = 0.45,
        stagger = 0.008,
        position = ">-0.3"
      ) => {
        const selected = getPaths(ids).filter(
          (path) => !drawn.has(path.id)
        );

        if (!selected.length) return;

        selected.forEach((path) => {
          drawn.add(path.id);
        });

        timeline.to(
          selected,
          {
            strokeDashoffset: 0,
            duration,
            stagger,
          },
          position
        );
      };

      const drawLayer = (
        layerName,
        duration = 0.8,
        stagger = 0.008
      ) => {
        const layer = svg.querySelector(
          `[data-layer="${layerName}"]`
        );

        if (!layer) return;

        const ids = Array.from(
          layer.querySelectorAll("path[id]")
        ).map((path) => path.id);

        draw(ids, duration, stagger);
      };

      /* STARTING POINTS */

      draw(STARTING_PATHS, 0.85, 0, 0);

      /* CONSTRUCTION */

      drawLayer("construction", 0.45, 0.005);

      /* HORNS AND CREST */

      drawLayer("horns", 0.65, 0.008);
      drawLayer("ornament", 0.45, 0.008);

      /* KABUTO SHELL */

      drawLayer("shell", 0.65, 0.008);
      drawLayer("frontalBand", 0.5, 0.008);

      /* SIDE ARMOUR */

      drawLayer("sideOrnaments", 0.5, 0.008);
      drawLayer("neckGuard", 0.6, 0.008);

      /* FACEPLATE */

      drawLayer("visor", 0.45, 0.008);
      drawLayer("face", 0.75, 0.008);

      /* FINE DETAILS */

      drawLayer("details", 0.55, 0.005);

      /* BLUR AFTER DRAWING */

      timeline.to(
        artwork,
        {
          filter: "blur(14px)",
          opacity: 0.48,
          duration: 2.3,
          ease: "power2.out",
        },
        ">-0.1"
      );

      /* NOTIFY HERO */

      timeline.call(() => {
        onDrawComplete?.();
      },
      [],
      "<+0.5"
    );

    }, container);

    return () => ctx.revert();
  }, [start, onDrawComplete]);

  return (
    <div
      ref={containerRef}
      className={`helmet-draw ${className}`}
    >
      <div className="helmet-draw__art">
        <SamuraiHelmet className="helmet-draw__svg" />
      </div>
    </div>
  );
}

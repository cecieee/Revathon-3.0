
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";

import "./Shoji.css";

function ShojiTransition({
  onDoorsClosed,
  onDoorsOpening,
  onComplete,
}) {
  const rootRef = useRef(null);

  const renderLattice = () => (
    <div className="shoji-panel__lattice">
      {/* 8 horizontal wooden bars */}
      {Array.from({ length: 8 }, (_, i) => (
        <div
          key={`h-${i}`}
          className="shoji-panel__horizontal"
          style={{
            top: `${((i + 1) / 9) * 100}%`,
          }}
        />
      ))}

      {/* 8 vertical wooden bars */}
      {Array.from({ length: 8 }, (_, i) => (
        <div
          key={`v-${i}`}
          className="shoji-panel__vertical"
          style={{
            left: `${((i + 1) / 9) * 100}%`,
          }}
        />
      ))}
    </div>
  );

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const left = root.querySelector(".shoji-panel--left");
    const right = root.querySelector(".shoji-panel--right");

    if (!left || !right) {
      console.error("Shoji panels not found.");
      return;
    }

    const ctx = gsap.context(() => {
      const timeline = gsap.timeline({
        onComplete: () => onComplete?.(),
      });

      /* CLOSE */

      timeline.fromTo(
        left,
        { xPercent: -100 },
        {
          xPercent: 0,
          duration: 2,
          ease: "power3.inOut",
        },
        0
      );

      timeline.fromTo(
        right,
        { xPercent: 100 },
        {
          xPercent: 0,
          duration: 2,
          ease: "power3.inOut",
        },
        0
      );

      /* DOORS COMPLETELY CLOSED */

      timeline.call(() => {
        onDoorsClosed?.();
      });

      /* HOLD */

      timeline.to({}, {
        duration: 0.9,
      });

      /* OPEN */

      timeline.addLabel("open");

      // Start helmet drawing at the beginning of the opening.
      timeline.call(
        () => {
          onDoorsOpening?.();
        },
        [],
        "open"
      );

      timeline.to(
        left,
        {
          xPercent: -100,
          duration: 2,
          ease: "power3.inOut",
        },
        "open"
      );

      timeline.to(
        right,
        {
          xPercent: 100,
          duration: 2,
          ease: "power3.inOut",
        },
        "open"
      );

    }, root);

    return () => ctx.revert();
  }, [onDoorsClosed, onDoorsOpening, onComplete]);

  return (
    <div
      ref={rootRef}
      className="shoji-transition"
    >
      {["left", "right"].map((side) => (
        <div
          key={side}
          className={`shoji-panel shoji-panel--${side}`}
        >
          <div className="shoji-panel__paper">
            {renderLattice()}
          </div>

          <div className="shoji-panel__frame">
            <div className="shoji-panel__frame-inner" />
          </div>
        </div>
      ))}
    </div>
  );
}

export default ShojiTransition;

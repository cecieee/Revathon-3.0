
import React from "react";

import {
  VIEW,
  LAYERS,
  TONES,
  STROKE_WIDTH,
} from "./helmetGeometry";

export default function SamuraiHelmet({
  className = "",
  style = {},
}) {
  return (
    <svg
      className={className}
      viewBox={`${VIEW.x} ${VIEW.y} ${VIEW.w} ${VIEW.h}`}
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Samurai kabuto helmet with twin crescent horns and detailed menpo faceplate"
      preserveAspectRatio="xMidYMid meet"
      style={{
        display: "block",
        width: "100%",
        height: "auto",
        overflow: "visible",
        pointerEvents: "none",
        ...style,
      }}
    >
      {LAYERS.map((layer) => {
        const layerTone = TONES[layer.tone] || TONES.main;

        return (
          <g
            key={layer.id}
            id={`layer-${layer.id}`}
            data-layer={layer.id}
            data-phase={layer.phase}
          >
            {/* SVG paths */}
            {layer.paths?.map((path) => {
              const stroke =
                TONES[path.tone] || layerTone;

              const fill = path.fill
                ? (path.fillTone ? TONES[path.fillTone] : TONES.occluder)
                : "none";

              const strokeWidth = path.fine
                ? STROKE_WIDTH.fine
                : STROKE_WIDTH[path.tone || layer.tone] ||
                  STROKE_WIDTH.main;

              return (
                <path
                  key={path.id}
                  id={path.id}
                  data-path-id={path.id}
                  d={path.d}
                  fill={fill}
                  stroke={stroke}
                  strokeWidth={strokeWidth}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  vectorEffect="non-scaling-stroke"
                />
              );
            })}

            {/* Technical annotations */}
            {layer.labels?.map((label) => {
              const anchor =
                label.x < 80 || label.x > 520
                  ? "start"
                  : "middle";

              return (
                <text
                  key={label.id}
                  id={label.id}
                  data-label-id={label.id}
                  x={label.x}
                  y={label.y}
                  textAnchor={anchor}
                  dominantBaseline="middle"
                  transform={
                    label.rotate
                      ? `rotate(${label.rotate} ${label.x} ${label.y})`
                      : undefined
                  }
                  fill={TONES.annotation}
                  fontFamily="'Share Tech Mono', monospace"
                  fontSize="10"
                  letterSpacing="1.5"
                >
                  {label.text}
                </text>
              );
            })}
          </g>
        );
      })}
    </svg>
  );
}

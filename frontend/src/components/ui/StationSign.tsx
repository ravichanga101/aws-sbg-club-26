"use client";

import type { Ref } from "react";

/**
 * Small neon "station" plate that stands next to the end of a rail.
 *
 * Everything is drawn in pixel-sized units around the point (0, 0), so the
 * parent just moves it to the rail end and (if the SVG is scaled) scales it
 * back up, which keeps the text readable on phones and desktops alike.
 */

type StationSignProps = {
  /** Full name, shown on tablets / desktops. */
  label: string;
  /** Short name, shown on phones so the plate always fits on screen. */
  short?: string;
  /** +1 = plate sits on the right of the rail end, -1 = on the left. */
  side?: 1 | -1;
  /** Moves the plate further away from the rail end (in px) when the rail would run behind it. */
  offset?: number;
  x: number;
  y: number;
  /** Lets the parent re-scale the sign when the SVG is resized. */
  gRef?: Ref<SVGGElement>;
};

const CHAR = 7.1; // width of one letter (9.5px mono + letter spacing)

function Plate({ text, side, offset }: { text: string; side: 1 | -1; offset: number }) {
  const w = 30 + text.length * CHAR;
  const x0 = side > 0 ? offset + 12 : -offset - 12 - w;
  return (
    <g>
      {/* little bracket from the rail end to the plate */}
      <path d={`M 0 -4 L ${side * offset} -4 L ${side * (offset + 12)} -14`} stroke="rgba(0,230,118,0.55)" strokeWidth="1" fill="none" />
      <rect x={x0 + 1.2} y="-22.6" width={w} height="20" rx="4" fill="#000" opacity="0.5" />
      <rect x={x0} y="-24" width={w} height="20" rx="4" fill="#050f0b" fillOpacity="0.94" stroke="rgba(0,230,118,0.7)" strokeWidth="1" />
      <rect x={x0 + 1.5} y="-22.5" width={w - 3} height="1.2" rx="0.6" fill="#ffffff" opacity="0.14" />
      {/* blinking signal lamp */}
      <circle cx={x0 + 11} cy="-14" r="2.4" fill="#00e676">
        <animate attributeName="opacity" values="1;0.3;1" dur="2.4s" repeatCount="indefinite" />
      </circle>
      <circle cx={x0 + 11} cy="-14" r="4.6" fill="#00e676" opacity="0.18" />
      <text
        x={x0 + 20}
        y="-10.6"
        fontSize="9.5"
        fontWeight="700"
        letterSpacing="1.4"
        fill="#b9ffda"
        fontFamily="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
      >
        {text}
      </text>
    </g>
  );
}

export function StationSign({ label, short, side = 1, offset = 0, x, y, gRef }: StationSignProps) {
  return (
    <g ref={gRef} transform={`translate(${x} ${y})`}>
      <g className={short ? "hidden md:inline" : undefined}>
        <Plate text={label} side={side} offset={offset} />
      </g>
      {short && (
        <g className="md:hidden">
          <Plate text={short} side={side} offset={offset} />
        </g>
      )}
    </g>
  );
}

export default StationSign;

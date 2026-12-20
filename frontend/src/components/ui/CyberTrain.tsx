"use client";

import { useEffect, useState, type MutableRefObject, type RefObject } from "react";

/**
 * One shared train for every circuit rail on the site.
 *
 * It is drawn in "plan view" (looking down on the track), pointing along +x.
 * Every car is its own <g> so each one follows the track separately and the
 * train bends around curves like a real one. Position it with `placeTrain`.
 */

export type TrainPoint = { x: number; y: number; angle: number };
export type TrainSampler = (distance: number) => TrainPoint;

type CarKind = "loco" | "tender" | "coach";

// Distance (in unscaled units) from the engine's centre back to each car's centre.
const CARS: { kind: CarKind; back: number }[] = [
  { kind: "loco", back: 0 },
  { kind: "tender", back: 42.5 },
  { kind: "coach", back: 84 },
];

const GREEN = "#00e676";
const BRASS = "#d9b24b";

/**
 * The train drawing has a lot of little parts, so we build it late: `delay` ms after the page
 * has started (for rails at the top), which keeps the first paint fast.
 */
export function useTrainReady(delay: number): boolean {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setReady(true), delay);
    return () => clearTimeout(t);
  }, [delay]);
  return ready;
}

/** True while `ref` is within `margin` of the screen (rails far down the page build their train only when needed). */
export function useNearScreen(ref: RefObject<Element | null>, margin = "500px 0px"): boolean {
  const [near, setNear] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setNear(entry.isIntersecting), { rootMargin: margin });
    io.observe(el);
    return () => io.disconnect();
  }, [ref, margin]);
  return near;
}

/** Sampler for a straight vertical track at `x`, travelling down (+y). */
export function verticalSampler(x: number, startY: number): TrainSampler {
  return (d) => ({ x, y: startY + d, angle: 90 });
}

/** Sampler for any SVG path. Looks ahead for the heading (or back at the very end). */
export function pathSampler(path: SVGPathElement, length: number): TrainSampler {
  return (d) => {
    const c = Math.max(0, Math.min(length, d));
    const p = path.getPointAtLength(c);
    const other = c + 2 <= length ? path.getPointAtLength(c + 2) : path.getPointAtLength(Math.max(0, c - 2));
    const forward = c + 2 <= length ? 1 : -1;
    const angle = (Math.atan2((other.y - p.y) * forward, (other.x - p.x) * forward) * 180) / Math.PI;
    return { x: p.x, y: p.y, angle };
  };
}

/**
 * Moves every car. `headDistance` is how far the front of the train has travelled
 * along the track. Cars that have not entered the track yet stay hidden.
 */
export function placeTrain(
  cars: (SVGGElement | null)[],
  headDistance: number,
  sample: TrainSampler,
  scale: number,
) {
  cars.forEach((el, i) => {
    if (!el) return;
    const d = headDistance - CARS[i].back * scale;
    if (d < 0) {
      el.setAttribute("opacity", "0");
      return;
    }
    const p = sample(d);
    el.setAttribute("transform", `translate(${p.x} ${p.y}) rotate(${p.angle}) scale(${scale})`);
    el.setAttribute("opacity", String(Math.min(1, d / (5 * scale))));
  });
}

type Ids = Record<string, string>;

function Wheel({ cx, cy, r, tyre = "#0d1114", rim = "#8a2a2a" }: { cx: number; cy: number; r: number; tyre?: string; rim?: string }) {
  let spokes = "";
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3;
    spokes += `M ${cx} ${cy} L ${(cx + Math.cos(a) * r * 0.8).toFixed(2)} ${(cy + Math.sin(a) * r * 0.8).toFixed(2)} `;
  }
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={tyre} />
      <circle cx={cx} cy={cy} r={r * 0.84} fill={rim} />
      <circle cx={cx} cy={cy} r={r * 0.62} fill="#0d1114" />
      <path d={spokes} stroke={rim} strokeWidth={Math.max(0.35, r * 0.16)} />
      <circle cx={cx} cy={cy} r={r * 0.24} fill={BRASS} />
      <path d={`M ${cx - r * 0.7} ${cy - r * 0.55} A ${r * 0.9} ${r * 0.9} 0 0 1 ${cx + r * 0.2} ${cy - r * 0.9}`} stroke="#ffffff" strokeOpacity="0.35" strokeWidth="0.3" fill="none" />
    </g>
  );
}

/** Warm-lit passenger window with a frame and a shine. */
function Window({ x, y, w = 4.4, h = 2.6, warm }: { x: number; y: number; w?: number; h?: number; warm: string }) {
  return (
    <g>
      <rect x={x - 0.4} y={y - 0.4} width={w + 0.8} height={h + 0.8} rx="0.9" fill="#07100c" />
      <rect x={x} y={y} width={w} height={h} rx="0.6" fill={`url(#${warm})`} />
      <path d={`M ${x + w / 2} ${y} V ${y + h}`} stroke="#07100c" strokeWidth="0.35" />
      <rect x={x + 0.4} y={y + 0.3} width={w * 0.28} height="0.4" rx="0.2" fill="#ffffff" opacity="0.6" />
    </g>
  );
}

/** Same pile of coal every time (no Math.random, so server and browser agree). */
function coalPile() {
  let seed = 11;
  const rnd = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  const blobs = [];
  for (let i = 0; i < 44; i++) {
    const x = -12 + rnd() * 24;
    const y = -5.4 + rnd() * 9.6;
    const r = 0.9 + rnd() * 1.1;
    let pts = "";
    const n = 6;
    for (let k = 0; k < n; k++) {
      const a = (k / n) * Math.PI * 2 + rnd() * 0.6;
      const rr = r * (0.65 + rnd() * 0.5);
      pts += `${(x + Math.cos(a) * rr).toFixed(2)},${(y + Math.sin(a) * rr).toFixed(2)} `;
    }
    blobs.push({ x, y, r, pts, shade: Math.floor(rnd() * 3), shine: rnd() > 0.55 });
  }
  return blobs.sort((p, q) => p.y - q.y);
}
const COAL = coalPile();
const COAL_FILL = ["#151b20", "#222a30", "#303940"];

function Shadow({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  return (
    <>
      <rect x={x + 1.6} y={y + 3} width={w} height={h} rx="2.5" fill="#000" opacity="0.4" />
      {/* neon under-glow to match the rails */}
      <rect x={x - 0.6} y={y - 0.6} width={w + 1.2} height={h + 1.2} rx="3" fill="none" stroke={GREEN} strokeWidth="2.6" strokeOpacity="0.13" />
    </>
  );
}

function Locomotive({ ids, headlightId }: { ids: Ids; headlightId: string }) {
  const u = (n: string) => `url(#${ids[n]})`;
  return (
    <>
      {/* headlight beam */}
      <polygon points="24,-1.2 88,-17 88,17 24,1.2" transform="translate(0 0.7)" fill={`url(#${headlightId})`} />
      <Shadow x={-26} y={-9.5} w={52} h={24} />

      {/* wheels, rods and cylinders (side of the engine) */}
      <rect x="-25" y="8.2" width="50" height="2.4" rx="0.5" fill={u("steel")} />
      <path d="M -25 8.8 H 25" stroke={BRASS} strokeWidth="0.35" strokeOpacity="0.8" />
      <rect x="14.5" y="8.6" width="9" height="3.1" rx="1" fill={u("steel")} stroke="#0d1114" strokeWidth="0.3" />
      <circle cx="23.2" cy="10.15" r="1.35" fill={u("dome")} />
      <Wheel cx={21} cy={13.2} r={1.8} />
      <Wheel cx={-21} cy={12.9} r={2.2} />
      <Wheel cx={-9} cy={12.2} r={2.9} />
      <Wheel cx={1} cy={12.2} r={2.9} />
      <Wheel cx={11} cy={12.2} r={2.9} />
      <path d="M -9 12.9 H 11" stroke="#cfd6db" strokeWidth="0.8" strokeLinecap="round" />
      <path d="M -9 12.9 H 11" stroke="#6b757c" strokeWidth="0.3" />
      <path d="M 11 12.9 L 22 10.3" stroke="#cfd6db" strokeWidth="0.55" strokeLinecap="round" />

      {/* footplate */}
      <rect x="-26" y="-9.5" width="52" height="18" rx="2" fill={u("plate")} stroke={BRASS} strokeWidth="0.4" strokeOpacity="0.85" />
      {/* pilot / cow-catcher */}
      <path d="M 26 -6.2 L 31.5 -2 L 31.5 2.4 L 26 6.6 Z" fill={u("steel")} stroke="#0d1114" strokeWidth="0.3" />
      <path d="M 26 -3.4 L 31.5 -1.2 M 26 0.2 L 31.5 0.2 M 26 3.8 L 31.5 1.6" stroke="#aeb7bd" strokeWidth="0.35" />
      {/* red buffer beam + brass buffers */}
      <rect x="23.4" y="-8.8" width="2.8" height="16.4" rx="0.8" fill={u("red")} />
      <circle cx="25" cy="-6.6" r="1.35" fill={u("dome")} />
      <circle cx="25" cy="5.6" r="1.35" fill={u("dome")} />

      {/* boiler: a green cylinder lit from above */}
      <rect x="-10" y="-5.8" width="34" height="13.2" rx="3" fill={u("boiler")} />
      <path d="M -9 -4 H 13" stroke="#ffffff" strokeOpacity="0.35" strokeWidth="0.5" strokeLinecap="round" />
      {/* smokebox */}
      <rect x="11" y="-5.8" width="12.8" height="13.2" rx="3" fill={u("smoke")} />
      <path d="M 12.5 -4 H 21" stroke="#ffffff" strokeOpacity="0.25" strokeWidth="0.45" strokeLinecap="round" />
      {/* brass boiler bands */}
      <rect x="-6.8" y="-5.8" width="1.3" height="13.2" rx="0.4" fill={u("band")} />
      <rect x="7.6" y="-5.8" width="1.3" height="13.2" rx="0.4" fill={u("band")} />
      {/* steam dome and safety valves */}
      <circle cx="2" cy="0.6" r="3.1" fill={u("dome")} stroke="#5b430f" strokeWidth="0.3" />
      <circle cx="-3.2" cy="0.4" r="1.25" fill={u("dome")} />
      {/* chimney */}
      <circle cx="16.2" cy="0.6" r="2.9" fill={u("stack")} stroke={BRASS} strokeWidth="0.55" />
      <circle cx="16.2" cy="0.6" r="1.7" fill="#020405" />
      <path d="M 14 -0.8 A 2.6 2.6 0 0 1 17.4 -1.9" stroke="#ffffff" strokeOpacity="0.5" strokeWidth="0.4" fill="none" />

      {/* handrails along the boiler, sand box, whistle */}
      <path d="M -9 -7.6 H 22" stroke="#e8c766" strokeWidth="0.5" strokeLinecap="round" />
      <path d="M -9 -7.6 H 22" stroke="#6b4d12" strokeWidth="0.15" />
      {[-7, 0, 7, 14, 20].map((x) => (
        <circle key={x} cx={x} cy="-7.6" r="0.5" fill="#e8c766" />
      ))}
      <path d="M -9 8.4 H 22" stroke="#e8c766" strokeWidth="0.4" strokeLinecap="round" opacity="0.9" />
      <rect x="-1.5" y="-9" width="5" height="2.8" rx="0.9" fill={u("band")} stroke="#5b430f" strokeWidth="0.25" />
      <path d="M -7.5 0.1 V -2.6" stroke="#e8c766" strokeWidth="0.55" strokeLinecap="round" />
      <circle cx="-7.5" cy="-2.9" r="0.6" fill="#fff0b0" />

      {/* cab */}
      <rect x="-25.8" y="7.2" width="16" height="3.6" rx="0.6" fill={u("wall")} />
      <rect x="-23" y="7.7" width="9.6" height="2.5" rx="0.5" fill="#07100c" />
      <rect x="-22.6" y="8" width="3.9" height="1.9" rx="0.4" fill={u("warm")} />
      <rect x="-17.7" y="8" width="3.9" height="1.9" rx="0.4" fill={u("warm")} />
      <rect x="-26" y="-9.7" width="17.4" height="17.6" rx="2" fill={u("cabroof")} stroke="#07100c" strokeWidth="0.4" />
      <rect x="-19.5" y="-4.4" width="6.4" height="5.2" rx="1.1" fill="#0b1411" stroke="#3e5a4c" strokeWidth="0.35" />
      <path d="M -18.4 -2.8 H -14.2 M -18.4 -1.3 H -14.2" stroke="#3e5a4c" strokeWidth="0.3" />
      <path d="M -24 -8.4 H -10.4" stroke="#ffffff" strokeOpacity="0.28" strokeWidth="0.45" strokeLinecap="round" />

      {/* headlamp */}
      <circle cx="22.4" cy="0.6" r="4.4" fill={u("lamp")} />
      <circle cx="22.4" cy="0.6" r="1.5" fill="#ffffff" stroke="#8c6a1f" strokeWidth="0.4" />
    </>
  );
}

function Tender({ ids }: { ids: Ids }) {
  const u = (n: string) => `url(#${ids[n]})`;
  return (
    <>
      <Shadow x={-15} y={-8.5} w={30} h={22.5} />
      <rect x="14" y="-1" width="4" height="2" rx="0.8" fill="#3b444b" />
      <rect x="-14" y="8.2" width="28" height="2.2" rx="0.5" fill={u("steel")} />
      <Wheel cx={-9.5} cy={12.6} r={2.2} />
      <Wheel cx={-4.5} cy={12.6} r={2.2} />
      <Wheel cx={4.5} cy={12.6} r={2.2} />
      <Wheel cx={9.5} cy={12.6} r={2.2} />
      <rect x="-15" y="6.6" width="30" height="4.2" rx="0.7" fill={u("wall")} />
      <path d="M -14.4 7.4 H 14.4 M -14.4 10 H 14.4" stroke={BRASS} strokeWidth="0.3" strokeOpacity="0.7" />
      <rect x="-15" y="-8.5" width="30" height="15.6" rx="2" fill={u("tbody")} stroke={BRASS} strokeWidth="0.4" strokeOpacity="0.8" />
      {/* coal bunker */}
      <rect x="-13.2" y="-6.6" width="26.4" height="11.6" rx="1.4" fill="#0b0f12" stroke="#334047" strokeWidth="0.5" />
      {COAL.map((c, i) => (
        <g key={i}>
          <polygon points={c.pts} fill={COAL_FILL[c.shade]} stroke="#05080a" strokeWidth="0.2" />
          {c.shine && <path d={`M ${c.x - c.r * 0.5} ${c.y - c.r * 0.2} L ${c.x - c.r * 0.1} ${c.y - c.r * 0.55}`} stroke="#a9bcc8" strokeWidth="0.3" strokeLinecap="round" opacity="0.7" />}
        </g>
      ))}
      <path d="M -12 -5.6 H 12" stroke="#ffffff" strokeOpacity="0.18" strokeWidth="0.4" />
    </>
  );
}

function Coach({ ids }: { ids: Ids }) {
  const u = (n: string) => `url(#${ids[n]})`;
  const xs = [-21, -14, -7, 0, 7, 14];
  return (
    <>
      <Shadow x={-25} y={-8.5} w={50} h={23.5} />
      <rect x="24" y="-1" width="4" height="2" rx="0.8" fill="#3b444b" />
      {/* under-frame, bogies and wheels */}
      <rect x="-24" y="10.8" width="48" height="1.3" rx="0.4" fill="#1b2227" />
      <path d="M -17 12.5 L -3 11.6 L 3 11.6 L 17 12.5" stroke="#3b454c" strokeWidth="0.35" fill="none" />
      <Wheel cx={-17.5} cy={12.9} r={2.1} />
      <Wheel cx={-12.5} cy={12.9} r={2.1} />
      <Wheel cx={12.5} cy={12.9} r={2.1} />
      <Wheel cx={17.5} cy={12.9} r={2.1} />
      {/* side wall with lit windows */}
      <rect x="-25" y="6" width="50" height="5.4" rx="0.8" fill={u("cwall")} />
      <path d="M -24.4 6.6 H 24.4 M -24.4 10.6 H 24.4" stroke={BRASS} strokeWidth="0.3" strokeOpacity="0.8" />
      {xs.map((x) => (
        <Window key={x} x={x} y={7.3} warm={ids.warm} />
      ))}
      <rect x="20.3" y="6.9" width="3.4" height="3.8" rx="0.5" fill="#0a3023" stroke="#07100c" strokeWidth="0.3" />
      <circle cx="21" cy="8.8" r="0.3" fill={BRASS} />
      {/* curved cream roof */}
      <rect x="-25.5" y="-8.5" width="51" height="14.8" rx="3.4" fill={u("croof")} stroke="#6f746b" strokeWidth="0.3" />
      <rect x="-22" y="-3.4" width="44" height="5.2" rx="2.6" fill={u("ridge")} stroke="#8d9086" strokeWidth="0.3" />
      {[-16, -8, 0, 8, 16].map((x) => (
        <g key={x}>
          <circle cx={x} cy="-0.8" r="1.1" fill="#8e938a" stroke="#6b7068" strokeWidth="0.25" />
          <circle cx={x - 0.3} cy="-1.1" r="0.35" fill="#ffffff" opacity="0.7" />
        </g>
      ))}
      {[-20, -12, -4, 4, 12, 20].map((x) => (
        <path key={x} d={`M ${x} -8.1 V -3.6 M ${x} 1.9 V 5.9`} stroke="#9a9f96" strokeWidth="0.25" strokeOpacity="0.8" />
      ))}
      <path d="M -23 -7.4 H 23" stroke="#ffffff" strokeOpacity="0.55" strokeWidth="0.45" strokeLinecap="round" />
      {/* green livery edge on the roof */}
      <path d="M -24 5.4 H 24" stroke={GREEN} strokeWidth="0.45" strokeOpacity="0.75" />
    </>
  );
}

/** Soft puffs of steam drifting back over the engine (cheap SVG animation). */
function Steam({ puff }: { puff: string }) {
  return (
    <g fill={`url(#${puff})`}>
      {[0, 1, 2, 3].map((i) => (
        <circle key={i} cy="0.6" cx="16.2" r="1.4" opacity="0">
          <animate attributeName="cx" from="16" to="-36" dur="3.6s" begin={`${-i * 0.9}s`} repeatCount="indefinite" />
          <animate attributeName="r" from="1.4" to="6.5" dur="3.6s" begin={`${-i * 0.9}s`} repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.6;0.32;0" dur="3.6s" begin={`${-i * 0.9}s`} repeatCount="indefinite" />
        </circle>
      ))}
    </g>
  );
}

type TrainCarsProps = {
  /** Filled with one <g> per car; pass the same ref to `placeTrain`. */
  carsRef: MutableRefObject<(SVGGElement | null)[]>;
  /** id of the <linearGradient> used for the headlight beam (defined by the parent <defs>). */
  headlightId: string;
  /** Where the loco sits before the first scroll update. */
  start: TrainPoint;
  scale?: number;
};

export function TrainCars({ carsRef, headlightId, start, scale = 1 }: TrainCarsProps) {
  const transform = `translate(${start.x} ${start.y}) rotate(${start.angle}) scale(${scale})`;
  // Unique ids per rail (one of the desktop / mobile copies is always display:none).
  const k = headlightId;
  const ids: Ids = {};
  ["plate", "steel", "red", "boiler", "smoke", "band", "dome", "stack", "cabroof", "wall", "warm", "tbody", "cwall", "croof", "ridge", "puff", "lamp"].forEach(
    (n) => (ids[n] = `${k}-${n}`),
  );
  const lin = (id: string, stops: [number, string][], horizontal = false) => (
    <linearGradient id={ids[id]} x1="0" y1="0" x2={horizontal ? 1 : 0} y2={horizontal ? 0 : 1}>
      {stops.map(([o, c]) => (
        <stop key={o} offset={o} stopColor={c} />
      ))}
    </linearGradient>
  );
  return (
    <g className="overflow-visible">
      <defs>
        {lin("plate", [[0, "#3a454c"], [1, "#10161a"]])}
        {lin("steel", [[0, "#7d8a93"], [0.5, "#3b464d"], [1, "#161c20"]])}
        {lin("red", [[0, "#e04848"], [0.5, "#a62626"], [1, "#5e1313"]])}
        {lin("boiler", [[0, "#0b3526"], [0.22, "#3fb283"], [0.4, "#1f8a5f"], [0.7, "#0e4a35"], [1, "#05241a"]])}
        {lin("smoke", [[0, "#2b353b"], [0.25, "#7b8a93"], [0.45, "#3a464d"], [1, "#0b1013"]])}
        {lin("band", [[0, "#7a5a16"], [0.28, "#fff0b0"], [0.6, "#c99a30"], [1, "#5b430f"]])}
        {lin("cabroof", [[0, "#1a2c25"], [0.2, "#58806c"], [0.45, "#2c4a3d"], [1, "#0e1a15"]])}
        {lin("wall", [[0, "#17674a"], [1, "#0a3a2a"]])}
        {lin("warm", [[0, "#fff0b0"], [0.55, "#f3b94d"], [1, "#a8601a"]])}
        {lin("tbody", [[0, "#0d3a2a"], [0.3, "#2c8a64"], [0.55, "#14573e"], [1, "#07241a"]])}
        {lin("cwall", [[0, "#1a7a56"], [1, "#0a3426"]])}
        {lin("croof", [[0, "#7d8279"], [0.1, "#cdd0c5"], [0.3, "#f6f3e6"], [0.55, "#d8d6c8"], [0.8, "#a1a498"], [1, "#6f746b"]])}
        {lin("ridge", [[0, "#b7baae"], [0.4, "#fffdf2"], [1, "#a3a597"]])}
        <radialGradient id={ids.dome} cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#fff3b8" />
          <stop offset="0.5" stopColor="#d1a63c" />
          <stop offset="1" stopColor="#6f5115" />
        </radialGradient>
        <radialGradient id={ids.puff}>
          <stop offset="0" stopColor="#f2f6f8" stopOpacity="0.95" />
          <stop offset="0.55" stopColor="#dfe6ea" stopOpacity="0.55" />
          <stop offset="1" stopColor="#dfe6ea" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={ids.lamp}>
          <stop offset="0" stopColor="#fff3c0" stopOpacity="0.85" />
          <stop offset="1" stopColor="#fff3c0" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={ids.stack} cx="0.4" cy="0.35" r="0.8">
          <stop offset="0" stopColor="#4a565e" />
          <stop offset="1" stopColor="#0f1417" />
        </radialGradient>
      </defs>
      {/* draw the rear car first so the engine is on top */}
      {[...CARS].reverse().map((car, r) => {
        const i = CARS.length - 1 - r;
        return (
          <g
            key={i}
            ref={(el) => {
              carsRef.current[i] = el;
            }}
            transform={transform}
            opacity={i === 0 ? 1 : 0}
            className="overflow-visible"
          >
            {/* shift up so the rails pass under the middle of the train */}
            <g transform="translate(0 -3.5)">
              {car.kind === "loco" && <Locomotive ids={ids} headlightId={headlightId} />}
              {car.kind === "tender" && <Tender ids={ids} />}
              {car.kind === "coach" && <Coach ids={ids} />}
              {car.kind === "loco" && <Steam puff={ids.puff} />}
            </g>
          </g>
        );
      })}
    </g>
  );
}

export default TrainCars;

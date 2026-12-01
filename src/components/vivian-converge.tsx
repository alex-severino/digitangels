"use client";

import { useEffect, useRef } from "react";

/*
 * Vivian AI work thumbnail, after Giclée Club's brand sheet: Vivian's V on the
 * left and the identity's basic patterns running the full height of the card
 * on the right. The V prints in from misregistered colour plates, after the
 * classical print test page that inspired the identity. The V is traced from
 * the app logo (1024 × 1024); the sheet is 16:10 like every work card.
 */

const W = 1600;
const H = 1000;

/** Moves the pattern columns right until the last one meets the card's edge. */
const DX = 109;
/** Left edge of the patterns once moved: the leftmost tilted bar. */
const PATTERNS_LEFT = 924;

/** The V fills the space left of the patterns, with equal margins either side and centred vertically. */
const S = 0.78;
const V_WIDTH = (996 - 27.5) * S;
const OX = (PATTERNS_LEFT - V_WIDTH) / 2 - 27.5 * S;
const OY = H / 2 - ((126 + 894.5) / 2) * S;
const at = (x: number, y: number) => `${(OX + x * S).toFixed(1)},${(OY + y * S).toFixed(1)}`;

const V = [at(27.5, 277), at(219.5, 126), at(511.5, 496.5), at(804, 126), at(996, 277.5), at(511.5, 894.5)].join(" ");

/** Colour plates the V is printed from, and where each starts out of register. */
const PLATES = [
  { color: "#ff5987", x: -34, y: -18 },
  { color: "#ffa606", x: 30, y: -24 },
  { color: "#276bfc", x: 8, y: 32 },
];

const BAND = { top: 0, bottom: H };

/** The brand's five-bar stack, run twice to fill the height. */
const TILTED_BARS = ["#5000b4", "#7241ff", "#9b6dff", "#c4a3ff", "#eadbff"];
const BAR_ROWS = 10;
const BAR_STEP = 102;

const ROWS = 10;
const ROW_STEP = H / ROWS;

const repeat = (from: number, to: number, step: number) =>
  Array.from({ length: Math.ceil((to - from) / step) + 1 }, (_, i) => from + i * step);

function Sunburst({ cx, cy, delay }: { cx: number; cy: number; delay: number }) {
  return (
    <g transform={`translate(${cx} ${cy})`}>
      <g className="dt-vv-spin" style={{ animationDelay: `${delay}s` }}>
        {Array.from({ length: 24 }, (_, i) => (
          <rect key={i} x={-3.5} y={14} width={7} height={46} transform={`rotate(${i * 15})`} />
        ))}
      </g>
    </g>
  );
}

/** Prints the V when the card comes into view and again on each hover. */
export function VivianConverge({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const print = () => {
      el.classList.remove("is-in");
      void el.offsetWidth;
      el.classList.add("is-in");
    };
    let seen = false;
    const io = new IntersectionObserver(
      ([entry]) => {
        const visible = Boolean(entry?.isIntersecting);
        el.classList.toggle("is-live", visible);
        if (visible && !seen) {
          seen = true;
          print();
        }
      },
      { threshold: 0.2 },
    );
    io.observe(el);
    const card = el.closest("a") ?? el;
    card.addEventListener("pointerenter", print);
    return () => {
      io.disconnect();
      card.removeEventListener("pointerenter", print);
    };
  }, []);

  return (
    <div
      ref={ref}
      role="img"
      aria-label="Vivian’s V printed on a Giclée Club brand sheet, beside the identity’s patterns"
      className={`dt-vv relative isolate overflow-hidden bg-white ${className}`}
    >
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
        <defs>
          <radialGradient id="vv-fill" gradientUnits="userSpaceOnUse" cx={OX + 512 * S} cy={OY + 780 * S} r={660 * S}>
            <stop offset="0.2" stopColor="#5000b4" />
            <stop offset="0.64" stopColor="#a53bd5" />
            <stop offset="0.94" stopColor="#ed72bb" />
          </radialGradient>
          <linearGradient id="vv-sheen" x1="0" x2="1">
            <stop offset="0" stopColor="#fff" stopOpacity="0" />
            <stop offset="0.5" stopColor="#fff" stopOpacity="0.45" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
          <clipPath id="vv-clip">
            <polygon points={V} />
          </clipPath>
        </defs>

        {/* The V inks in while its colour plates slide into register */}
        <g className="dt-vv-logo">
          <polygon points={V} fill="url(#vv-fill)" />
          <g clipPath="url(#vv-clip)">
            <rect className="dt-vv-sheen dt-vv-loop" x={OX - 260} y={0} width={220} height={H} fill="url(#vv-sheen)" />
          </g>
        </g>
        <g fill="none" strokeWidth={4} strokeLinejoin="miter">
          {PLATES.map((plate) => (
            <polygon
              key={plate.color}
              className="dt-vv-plate"
              points={V}
              stroke={plate.color}
              style={{ "--dx": `${plate.x}px`, "--dy": `${plate.y}px` } as React.CSSProperties}
            />
          ))}
        </g>

        {/* Basic patterns, one column each, from the top edge to the bottom and out to the right */}
        <g transform={`translate(${DX} 0)`}>
          {Array.from({ length: BAR_ROWS }, (_, i) => (
            <g
              key={i}
              transform={`translate(${920 - (i - (BAR_ROWS - 1) / 2) * 9} ${H / 2 + (i - (BAR_ROWS - 1) / 2) * BAR_STEP}) rotate(-18)`}
            >
              <rect
                className="dt-vv-tilt dt-vv-loop"
                x={-62}
                y={-19}
                width={124}
                height={38}
                fill={TILTED_BARS[i % TILTED_BARS.length]}
                style={{ animationDelay: `${i * 0.14}s` }}
              />
            </g>
          ))}

          <g fill="#c5cacd">
            {[0, 1, 2, 3].map((i) => (
              <g key={i}>
                <rect className="dt-vv-grow dt-vv-loop" x={1036 + i * 17} y={BAND.top} width={7} height={673} style={{ animationDelay: `${i * 0.12}s` }} />
                <rect className="dt-vv-grow dt-vv-loop" x={1036 + i * 17} y={685} width={7} height={BAND.bottom - 685} fill="#9aa3a7" style={{ animationDelay: `${0.5 + i * 0.12}s` }} />
              </g>
            ))}
          </g>

          <g className="dt-vv-scroll dt-vv-loop" fill="#14b674" style={{ "--period": "110px", animationDuration: "2.2s" } as React.CSSProperties}>
            {repeat(BAND.top - 110, BAND.bottom, 110).map((y) => (
              <rect key={y} x={1132} y={y} width={13} height={70} />
            ))}
          </g>

          <g fill="#c77dea">
            {[0, 1, 2, 3, 4].map((i) => (
              <Sunburst key={i} cx={1222} cy={BAND.top + i * (H / 4)} delay={-i * 3.6} />
            ))}
          </g>

          <g className="dt-vv-scroll is-up dt-vv-loop" fill="#0e0e0e" style={{ "--period": "68px", animationDuration: "1.7s" } as React.CSSProperties}>
            {repeat(BAND.top - 68, BAND.bottom + 68, 68).map((y) => (
              <rect key={y} x={1298} y={y} width={7} height={44} />
            ))}
          </g>

          <g className="dt-vv-scroll dt-vv-loop" fill="none" stroke="#ff5987" strokeWidth={10} strokeLinejoin="miter" style={{ "--period": "84px", animationDuration: "3s" } as React.CSSProperties}>
            {repeat(BAND.top - 84, BAND.bottom, 84).map((y) => (
              <path key={y} d={`M1362 ${y + 4}L1384 ${y + 42}L1362 ${y + 80}L1340 ${y + 42}Z`} />
            ))}
          </g>

          <g fill="#ffb5e1" stroke="#ffb5e1" strokeWidth={3.5}>
            {Array.from({ length: ROWS }, (_, i) => (
              <ellipse
                key={i}
                className="dt-vv-ring dt-vv-loop"
                cx={1452}
                cy={ROW_STEP / 2 + i * ROW_STEP}
                rx={37}
                ry={42}
                style={{ animationDelay: `${i * 0.32}s` }}
              />
            ))}
          </g>
        </g>
      </svg>
    </div>
  );
}

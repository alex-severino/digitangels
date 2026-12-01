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

/** The brand's five-bar stack, run twice down the leftmost column, one bar to each row. */
const BARS = ["#5000b4", "#7241ff", "#9b6dff", "#c4a3ff", "#eadbff"];
/** Each bar is the logo's acute accent: 69.89 × 21.76, rising 17.29° to the right (wordmark.svg). */
const ACCENT_ANGLE = 17.29;
const BAR_X = 936;
const BAR_W = 124;
const BAR_H = (BAR_W * 21.76) / 69.89;
const RAD = (ACCENT_ANGLE * Math.PI) / 180;
/** Left edge of the patterns once moved: the bar column, with its bars tilted. */
const PATTERNS_LEFT = DX + BAR_X - (BAR_W * Math.cos(RAD) + BAR_H * Math.sin(RAD)) / 2;

/** The rightmost column of rings: its outer stroke meets the card's right edge. */
const RING = { rx: 37, ry: 42, stroke: 3.5 };
const RING_CX = W - DX - RING.rx - RING.stroke / 2;
const RING_EDGE = RING.ry + RING.stroke / 2;

/** One row per ring, spaced so the first and last rings touch the top and bottom edges. */
const ROWS = 10;
const rowY = (i: number) => RING_EDGE + (i * (H - 2 * RING_EDGE)) / (ROWS - 1);

/** The V fills the space left of the patterns, with equal margins either side and centred vertically. */
const MARGIN = 84;
const S = (PATTERNS_LEFT - 2 * MARGIN) / (996 - 27.5);
const OX = MARGIN - 27.5 * S;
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
      className={`dt-vv relative isolate overflow-hidden ${className}`}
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

        {/* A black ground across the whole sheet */}
        <rect width={W} height={H} fill="#000" />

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
          {BARS.concat(BARS).map((color, i) => (
            <g key={i} className="dt-vv-slide dt-vv-loop" style={{ animationDelay: `${i * 0.14}s` }}>
              <rect
                x={-BAR_W / 2}
                y={-BAR_H / 2}
                width={BAR_W}
                height={BAR_H}
                fill={color}
                transform={`translate(${BAR_X} ${rowY(i)}) rotate(${-ACCENT_ANGLE})`}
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

          <g className="dt-vv-scroll is-up dt-vv-loop" fill="#fff" style={{ "--period": "68px", animationDuration: "1.7s" } as React.CSSProperties}>
            {repeat(BAND.top - 68, BAND.bottom + 68, 68).map((y) => (
              <rect key={y} x={1298} y={y} width={7} height={44} />
            ))}
          </g>

          <g className="dt-vv-scroll dt-vv-loop" fill="none" stroke="#ff5987" strokeWidth={10} strokeLinejoin="miter" style={{ "--period": "84px", animationDuration: "3s" } as React.CSSProperties}>
            {repeat(BAND.top - 84, BAND.bottom, 84).map((y) => (
              <path key={y} d={`M1362 ${y + 4}L1384 ${y + 42}L1362 ${y + 80}L1340 ${y + 42}Z`} />
            ))}
          </g>

          <g fill="#ffb5e1" stroke="#ffb5e1" strokeWidth={RING.stroke}>
            {Array.from({ length: ROWS }, (_, i) => (
              <ellipse
                key={i}
                className="dt-vv-ring dt-vv-loop"
                cx={RING_CX}
                cy={rowY(i)}
                rx={RING.rx}
                ry={RING.ry}
                style={{ animationDelay: `${i * 0.32}s` }}
              />
            ))}
          </g>
        </g>
      </svg>
    </div>
  );
}

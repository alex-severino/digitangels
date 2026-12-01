"use client";

import { useEffect, useRef } from "react";

/*
 * Vivian AI work thumbnail, laid out like Giclée Club's brand sheet: Vivian's V
 * where the wordmark sits, the identity's basic patterns beside it and the
 * solid palette underneath. The V prints in from misregistered colour plates,
 * after the classical print test page that inspired the identity. The V is
 * traced from the app logo (1024 × 1024); the sheet is 16:10 like every work card.
 */

const W = 1600;
const H = 1000;
const S = 0.62;
const OX = 460 - 512 * S;
const OY = 520 - 510 * S;
const at = (x: number, y: number) => `${(OX + x * S).toFixed(1)},${(OY + y * S).toFixed(1)}`;

const V = [at(27.5, 277), at(219.5, 126), at(511.5, 496.5), at(804, 126), at(996, 277.5), at(511.5, 894.5)].join(" ");

/** Colour plates the V is printed from, and where each starts out of register. */
const PLATES = [
  { color: "#ff5987", x: -34, y: -18 },
  { color: "#ffa606", x: 30, y: -24 },
  { color: "#276bfc", x: 8, y: 32 },
];

const BAND = { top: 270, bottom: 760 };

const TILTED_BARS = ["#5000b4", "#7241ff", "#9b6dff", "#c4a3ff", "#eadbff"];

const PALETTE = [
  "#5000b4", "#7241ff", "#c98ce8", "#ffb5e1", "#ff5987", "#ffa606", "#ff8241",
  "#14b674", "#276bfc", "#9aa3a7", "#45484a", "#0e0e0e", "#ffffff",
];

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

function CropMark({ x, y, sx, sy }: { x: number; y: number; sx: 1 | -1; sy: 1 | -1 }) {
  return <path d={`M${x} ${y + 34 * sy}V${y}H${x + 34 * sx}`} />;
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
      aria-label="Vivian’s V printed on a Giclée Club brand sheet, beside the identity’s patterns and colour palette"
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
          <clipPath id="vv-band">
            <rect x={0} y={BAND.top} width={W} height={BAND.bottom - BAND.top} />
          </clipPath>
        </defs>

        <g className="dt-vv-marks" fill="none" stroke="#c9cdd0" strokeWidth={2}>
          <CropMark x={56} y={56} sx={1} sy={1} />
          <CropMark x={W - 56} y={56} sx={-1} sy={1} />
          <CropMark x={56} y={H - 56} sx={1} sy={-1} />
          <CropMark x={W - 56} y={H - 56} sx={-1} sy={-1} />
        </g>

        <g
          className="dt-vv-labels"
          fill="#0e0e0e"
          fontSize={22}
          fontWeight={600}
          letterSpacing={7}
          style={{ fontFamily: "var(--font-mori), sans-serif" }}
        >
          <text x={110} y={128}>VIVIAN AI</text>
          <text x={W - 110} y={128} textAnchor="end">GICLÉE CLUB</text>
          <text x={870} y={232} fontSize={17} letterSpacing={5}>BASIC PATTERNS</text>
        </g>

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

        {/* Basic patterns, one column each */}
        <g clipPath="url(#vv-band)">
          {TILTED_BARS.map((color, i) => (
            <g key={color} transform={`translate(${938 - i * 9} ${312 + i * 102}) rotate(-18)`}>
              <rect
                className="dt-vv-tilt dt-vv-loop"
                x={-62}
                y={-19}
                width={124}
                height={38}
                fill={color}
                style={{ animationDelay: `${i * 0.14}s` }}
              />
            </g>
          ))}

          <g fill="#c5cacd">
            {[0, 1, 2, 3].map((i) => (
              <g key={i}>
                <rect className="dt-vv-grow dt-vv-loop" x={1036 + i * 17} y={BAND.top} width={7} height={330} style={{ animationDelay: `${i * 0.12}s` }} />
                <rect className="dt-vv-grow dt-vv-loop" x={1036 + i * 17} y={612} width={7} height={148} fill="#9aa3a7" style={{ animationDelay: `${0.5 + i * 0.12}s` }} />
              </g>
            ))}
          </g>

          <g className="dt-vv-scroll dt-vv-loop" fill="#14b674" style={{ "--period": "110px", animationDuration: "2.2s" } as React.CSSProperties}>
            {repeat(BAND.top - 110, BAND.bottom, 110).map((y) => (
              <rect key={y} x={1132} y={y} width={13} height={70} />
            ))}
          </g>

          <g fill="#c77dea">
            <Sunburst cx={1222} cy={BAND.top} delay={0} />
            <Sunburst cx={1222} cy={(BAND.top + BAND.bottom) / 2} delay={-6} />
            <Sunburst cx={1222} cy={BAND.bottom} delay={-12} />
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
        </g>

        {/* Whole rings, unlike the scrolling columns, so they sit inside the band unclipped. */}
        <g fill="#ffb5e1" stroke="#ffb5e1" strokeWidth={3.5}>
          {[0, 1, 2, 3, 4].map((i) => (
            <ellipse
              key={i}
              className="dt-vv-ring dt-vv-loop"
              cx={1452}
              cy={BAND.top + 46 + i * 99.5}
              rx={37}
              ry={42}
              style={{ animationDelay: `${i * 0.32}s` }}
            />
          ))}
        </g>

        {/* Solid colours from the palette */}
        <g>
          {PALETTE.map((color, i) => (
            <rect
              key={color}
              className="dt-vv-swatch dt-vv-loop"
              x={110 + i * 106.9}
              y={836}
              width={96.9}
              height={56}
              fill={color}
              stroke={color === "#ffffff" ? "#d6d9db" : undefined}
              strokeWidth={color === "#ffffff" ? 2 : undefined}
              style={{ animationDelay: `${i * 0.11}s` }}
            />
          ))}
        </g>
      </svg>
    </div>
  );
}

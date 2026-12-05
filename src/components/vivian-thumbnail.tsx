"use client";

import { useEffect, useId, useRef, type CSSProperties } from "react";

const WIDTH = 1600;
const HEIGHT = 1000;
const ACCENTS = ["#5000b4", "#7241ff", "#9b6dff", "#c4a3ff", "#eadbff"];
const ACCENT_WIDTH = 248;
const ACCENT_HEIGHT = ACCENT_WIDTH * 21.76 / 69.89;
const ACCENT_ANGLE = 17.29;
const ACCENT_X = 1238;
const SUNBURSTS = [HEIGHT / 6, HEIGHT / 2, HEIGHT * 5 / 6];
const RAY_ANGLES = Array.from({ length: 24 }, (_, index) => index * 15);

// Centre the original Vivian mark in the space to the left of the accent column.
const angleInRadians = ACCENT_ANGLE * Math.PI / 180;
const accentLeft = ACCENT_X - (ACCENT_WIDTH * Math.cos(angleInRadians) + ACCENT_HEIGHT * Math.sin(angleInRadians)) / 2;
const logoMargin = 84;
const logoWidth = (accentLeft - 2 * logoMargin) * 0.7;
const logoScale = logoWidth / (996 - 27.5);
const logoX = (accentLeft - logoWidth) / 2 - 27.5 * logoScale;
const logoY = HEIGHT / 2 - ((126 + 894.5) / 2) * logoScale;
const logoPoints = [
  [27.5, 277], [219.5, 126], [511.5, 496.5], [804, 126], [996, 277.5], [511.5, 894.5],
].map(([x, y]) => `${(logoX + x * logoScale).toFixed(1)},${(logoY + y * logoScale).toFixed(1)}`).join(" ");

const plates = [
  { color: "#ff5987", x: -34, y: -18 },
  { color: "#ffa606", x: 30, y: -24 },
  { color: "#276bfc", x: 8, y: 32 },
];

export function VivianThumbnail({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const id = useId();
  const logoFill = `${id}-fill`;
  const logoClip = `${id}-clip`;
  const sheenFill = `${id}-sheen`;

  useEffect(() => {
    const thumbnail = ref.current;
    if (!thumbnail) return;

    const print = () => {
      thumbnail.classList.remove("is-in");
      void thumbnail.offsetWidth;
      thumbnail.classList.add("is-in");
    };
    const observer = new IntersectionObserver(([entry]) => {
      const visible = entry.isIntersecting;
      thumbnail.classList.toggle("is-live", visible);
      if (visible && !thumbnail.classList.contains("is-in")) print();
    }, { threshold: 0.2 });
    observer.observe(thumbnail);
    const card = thumbnail.closest("a") ?? thumbnail;
    card.addEventListener("pointerenter", print);
    return () => {
      observer.disconnect();
      card.removeEventListener("pointerenter", print);
    };
  }, []);

  return (
    <div ref={ref} aria-hidden="true" className={`dt-vv relative overflow-hidden bg-black ${className}`}>
      <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} className="absolute inset-0 h-full w-full">
        <defs>
          <radialGradient id={logoFill} gradientUnits="userSpaceOnUse" cx={logoX + 512 * logoScale} cy={logoY + 780 * logoScale} r={660 * logoScale}>
            <stop offset="0.2" stopColor="#5000b4" />
            <stop offset="0.64" stopColor="#a53bd5" />
            <stop offset="0.94" stopColor="#ed72bb" />
          </radialGradient>
          <linearGradient id={sheenFill} x1="0" x2="1">
            <stop offset="0" stopColor="#fff" stopOpacity="0" />
            <stop offset="0.5" stopColor="#fff" stopOpacity="0.45" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
          <clipPath id={logoClip}>
            <polygon points={logoPoints} />
          </clipPath>
        </defs>

        <g className="dt-vv-logo">
          <polygon points={logoPoints} fill={`url(#${logoFill})`} />
          <g clipPath={`url(#${logoClip})`}>
            <rect className="dt-vv-sheen" x={logoX - 260} y={0} width={220} height={HEIGHT} fill={`url(#${sheenFill})`} />
          </g>
        </g>
        <g fill="none" strokeWidth={4} strokeLinejoin="miter">
          {plates.map(({ color, x, y }) => (
            <polygon
              key={color}
              className="dt-vv-plate"
              points={logoPoints}
              stroke={color}
              style={{ "--dx": `${x}px`, "--dy": `${y}px` } as CSSProperties}
            />
          ))}
        </g>

        {ACCENTS.map((color, index) => (
          <g key={color} className="dt-vv-slide" style={{ animationDelay: `${index * 0.14}s` }}>
            <rect
              x={-ACCENT_WIDTH / 2}
              y={-ACCENT_HEIGHT / 2}
              width={ACCENT_WIDTH}
              height={ACCENT_HEIGHT}
              fill={color}
              transform={`translate(${ACCENT_X} ${(index + 0.5) * HEIGHT / ACCENTS.length}) rotate(${-ACCENT_ANGLE})`}
            />
          </g>
        ))}

        <g fill="#c77dea">
          {SUNBURSTS.map((y, index) => (
            // The card edge cuts vertically through the centre of each sunburst.
            <g key={y} transform={`translate(${WIDTH} ${y}) scale(2.55)`}>
              <g className="dt-vv-spin" style={{ animationDelay: `${index * -3.6}s` }}>
                {RAY_ANGLES.map((angle) => (
                  <rect key={angle} x={-3.5} y={14} width={7} height={46} transform={`rotate(${angle})`} />
                ))}
              </g>
            </g>
          ))}
        </g>
      </svg>
    </div>
  );
}

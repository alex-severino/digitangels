import type { CSSProperties } from "react";
import { GicleeScan } from "@/components/giclee-scan";
import { citedSentences } from "@/data/giclee-vivian";
import type { ProjectHeroTheme } from "@/data/project-heroes";
import type { Project } from "@/data/projects";
import styles from "./project-hero.module.css";

/** The first sentence leads the header; the rest of the description follows below. */
function splitDescription(text: string): [string, string] {
  const match = text.match(/^([\s\S]+?[.!?])\s+(?=[A-Z“"‘'])/);
  return match ? [match[1], text.slice(match[0].length)] : [text, ""];
}

/** Rounded bumps around a rectangle: NU Data's scalloped card shape. */
function scallops(x: number, y: number, w: number, h: number, r: number) {
  const dots: [number, number][] = [];
  const step = r * 1.7;
  for (let i = x; i <= x + w; i += step) dots.push([i, y], [i, y + h]);
  for (let j = y + step; j < y + h; j += step) dots.push([x, j], [x + w, j]);
  return dots;
}

/** The pink scalloped card from the NU Data slides, bleeding off the corner. */
function NuDataScallop() {
  return (
    <svg className={styles.nuScallop} viewBox="0 0 440 170" aria-hidden="true">
      <g fill="#f2a6c9">
        <rect x="20" y="0" width="420" height="138" />
        {scallops(20, 0, 420, 138, 16).map(([cx, cy]) => (
          <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="16" />
        ))}
      </g>
    </svg>
  );
}

/** Points rising like the dashboard's emissions scatter, ending in the AI star. */
const SIGNAL = Array.from({ length: 18 }, (_, i) => {
  const t = i / 17;
  const rise = (Math.exp(2.6 * t) - 1) / (Math.exp(2.6) - 1);
  return {
    x: 16 + t * 236,
    y: 276 - 214 * rise + (((i * 37) % 7) - 3) * 2.4,
    opacity: 0.35 + 0.65 * t,
  };
});

function NuDataSignal() {
  return (
    <svg className={styles.nuSignal} viewBox="0 0 360 300" aria-hidden="true">
      {SIGNAL.map(({ x, y, opacity }, i) => (
        <circle
          key={x}
          className={styles.nuDot}
          style={{ "--i": i } as CSSProperties}
          cx={x}
          cy={y}
          r="5"
          fill="#6580b9"
          opacity={opacity}
        />
      ))}
      {/* Groups hold the placement so CSS transforms can animate the shapes. */}
      <g transform="translate(178 -50)">
        <path
          className={styles.nuBlob}
          fill="#dd723f"
          d="M28 118 C46 84 104 84 124 112 C146 144 128 196 86 202 C40 208 8 156 28 118 Z"
        />
      </g>
      <g transform="translate(164 -48)">
        <path
          className={styles.nuStar}
          fill="#766fd7"
          stroke="#766fd7"
          strokeWidth="10"
          strokeLinejoin="round"
          d="M118 66 C124 106 140 122 180 128 C140 134 124 150 118 190 C112 150 96 134 56 128 C96 122 112 106 118 66 Z"
        />
      </g>
    </svg>
  );
}

/** The identity's basic patterns from the brand sheet, printing in like a test page. */
function GicleeBrandingPatterns() {
  const bars = ["#5000b4", "#7241ff", "#9b6dff", "#c4a3ff", "#e6d9ff"];
  return (
    <svg className={styles.gbPatterns} viewBox="0 0 600 360" aria-hidden="true">
      <defs>
        <clipPath id="gb-chain">
          <rect x="400" y="20" width="80" height="320" />
        </clipPath>
      </defs>
      {bars.map((fill, i) => (
        <g key={fill} transform={`translate(${78 - i * 9} ${48 + i * 64}) rotate(-18)`}>
          <rect className={styles.gbBar} style={{ "--i": i } as CSSProperties} x="-62" y="-16" width="124" height="32" fill={fill} />
        </g>
      ))}
      {[176, 190, 204, 218].map((x) => (
        <g key={x}>
          <line x1={x} y1="20" x2={x} y2="262" stroke="#cdd2d5" strokeWidth="7" />
          <line className={styles.gbDash} style={{ "--p": "22px" } as CSSProperties} x1={x} y1="270" x2={x} y2="340" stroke="#9aa4a8" strokeWidth="7" strokeDasharray="14 8" />
        </g>
      ))}
      <line className={styles.gbDash} style={{ "--p": "74px" } as CSSProperties} x1="258" y1="20" x2="258" y2="340" stroke="#14b674" strokeWidth="11" strokeDasharray="48 26" />
      <g transform="translate(316 180)">
        <g className={styles.gbSun}>
          {Array.from({ length: 24 }, (_, i) => (
            <rect key={i} x="-2.6" y="0" width="5.2" height="44" fill="#cb8deb" transform={`rotate(${i * 15})`} />
          ))}
        </g>
      </g>
      <line className={styles.gbDash} style={{ "--p": "42px" } as CSSProperties} x1="372" y1="20" x2="372" y2="340" stroke="#0e0e0e" strokeWidth="9" strokeDasharray="28 14" />
      <g clipPath="url(#gb-chain)">
        <g className={styles.gbChain}>
          {Array.from({ length: 6 }, (_, i) => (
            <path
              key={i}
              d={`M440 ${i * 76 - 56} l22 38 -22 38 -22 -38 Z`}
              fill="none"
              stroke="#ff5987"
              strokeWidth="9"
              strokeLinejoin="miter"
            />
          ))}
        </g>
      </g>
      {[0, 1, 2, 3].map((i) => (
        <ellipse
          key={i}
          className={styles.gbRing}
          style={{ "--i": i } as CSSProperties}
          cx="540"
          cy={62 + i * 78}
          rx="33"
          ry="34"
          fill="none"
          stroke="#ffb5e1"
          strokeWidth="3"
        />
      ))}
    </svg>
  );
}

/** Sentences Vivian cited, lighting up one at a time with the handle she used. */
function VivianEvidence() {
  return (
    <ol className={styles.vvEvidence} aria-hidden="true">
      {citedSentences.map(({ ref, text }, i) => (
        <li key={text} data-ref={ref} style={{ "--i": i } as CSSProperties}>
          {text}
        </li>
      ))}
    </ol>
  );
}

export function BrandedProjectHero({ project, theme }: { project: Project; theme: ProjectHeroTheme }) {
  const [summary, rest] = splitDescription(project.description);
  const link = theme.sectionLink ?? project.link;
  const externalLink = !theme.sectionLink;

  return (
    <header className={`${styles.hero} ${styles[theme.look]}`}>
      {theme.look === "gicleeClub" ? <GicleeScan /> : null}
      {theme.look === "gicleeBranding" ? <GicleeBrandingPatterns /> : null}
      {theme.look === "gicleeVivian" ? <VivianEvidence /> : null}
      {theme.look === "nuData" ? <NuDataScallop /> : null}
      <div className={styles.kicker}>
        <h1>{project.title}</h1>
        <span>{project.categories.slice(0, 3).join(" · ")}</span>
      </div>

      <div className={styles.heroLead}>
        <p className={styles.title}>
          {theme.headline.lead} <em>{theme.headline.accent}</em>
        </p>
        {theme.look === "nuData" ? <NuDataSignal /> : null}
        <div className={styles.summary}>
          <p>{summary}</p>
          {theme.note ? <p className={styles.note}>{theme.note}</p> : null}
          {link ? (
            <a
              className={styles.link}
              href={link.href}
              target={externalLink ? "_blank" : undefined}
              rel={externalLink ? "noreferrer" : undefined}
            >
              {link.label} <span aria-hidden="true">{externalLink ? "↗" : "↓"}</span>
            </a>
          ) : null}
        </div>
      </div>

      <div className={styles.details}>
        {rest ? <p>{rest}</p> : <span />}
        <ul>
          {project.roles.map((role) => (
            <li key={role}>{role}</li>
          ))}
        </ul>
      </div>
    </header>
  );
}

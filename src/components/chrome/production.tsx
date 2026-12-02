"use client";

import { useEffect, useId, useRef, type CSSProperties, type ReactNode } from "react";
import { usePointerTilt } from "@/components/chrome/fx";
import { InView, Scene } from "@/components/chrome/scene";
import styles from "./production.module.css";

type Vars = CSSProperties & Record<`--${string}`, string | number>;

/** Meridian circles of the wireframe drawing. */
const SLICES = 48;

/** Chrome lit from above: bright crest, dark horizon, lighter ground. */
const RAMP: [number, number][] = [
  [0, 0xffffff], [0.2, 0xd7dae2], [0.37, 0x8a8f9c], [0.47, 0x17181d], [0.53, 0x050506],
  [0.62, 0x3e424c], [0.8, 0xb9bdc8], [0.92, 0xf4f5f8], [1, 0xa6aab5],
];

function tone(t: number) {
  const i = Math.max(1, RAMP.findIndex(([at]) => at >= t));
  const [a, from] = RAMP[i - 1];
  const [b, to] = RAMP[i];
  const k = (t - a) / (b - a || 1);
  const channel = (shift: number) =>
    Math.round(((from >> shift) & 255) + (((to >> shift) & 255) - ((from >> shift) & 255)) * k);
  return `rgb(${channel(16)} ${channel(8)} ${channel(0)})`;
}

/**
 * Horizontal layers the ring is printed from, top to bottom. --s is the
 * layer's height across the tube (-1 → 1), --wf its half-width there.
 */
const LAYER_COUNT = 28;
const LAYERS: Vars[] = Array.from({ length: LAYER_COUNT }, (_, k) => {
  const s = -1 + (2 * k + 1) / LAYER_COUNT;
  return {
    "--s": s.toFixed(4),
    "--wf": Math.sqrt(1 - s * s).toFixed(4),
    "--c": tone((s + 1) / 2),
  };
});

const BEATS: { lead: ReactNode; body: string; from: number; to: number }[] = [
  {
    lead: (
      <>
        Every product starts as a <em className={styles.em}>drawing.</em>
      </>
    ),
    body: "Flows, screens and a design system, specified in enough detail that engineering builds exactly what was agreed.",
    from: -1,
    to: 0.3,
  },
  {
    lead: (
      <>
        Then we build it, <em className={styles.em}>layer by layer.</em>
      </>
    ),
    body: "The team that designed it engineers it: native iOS and Android apps from one React Native codebase, and web apps and APIs wired to your data.",
    from: 0.34,
    to: 0.62,
  },
  {
    lead: (
      <>
        Until it&apos;s <em className={styles.em}>live.</em>
      </>
    ),
    body: "Released to the App Store, Google Play and the web, then measured against the outcomes agreed in the strategy.",
    from: 0.66,
    to: 2,
  },
];

/** What the ring is at each stage: drawn, built, then shipped. */
const CALLOUTS = [
  { at: "tl", stages: ["Flows", "iOS app", "App Store"] },
  { at: "tr", stages: ["Screens", "Android app", "Google Play"] },
  { at: "bl", stages: ["Components", "Web app", "Vercel"] },
  { at: "br", stages: ["Accessibility", "APIs", "Analytics"] },
] as const;

const PHASES = ["Design", "Build", "Ship"] as const;

type ObjectKind = "tiles" | "phones" | "panes" | "agent";

const LINES: {
  name: string;
  title: string;
  specs: [string, string][];
  payoff: string;
  object: ObjectKind;
}[] = [
  {
    name: "Design systems",
    title: "One system, every screen.",
    specs: [
      ["Covers", "Components · tokens · accessibility"],
      ["Serves", "Brand, product and engineering"],
    ],
    payoff: "The product stays consistent as it grows.",
    object: "tiles",
  },
  {
    name: "Mobile",
    title: "Native iOS and Android.",
    specs: [
      ["Stack", "React Native · Expo"],
      ["Ships to", "App Store · Google Play"],
    ],
    payoff: "Both platforms from one codebase.",
    object: "phones",
  },
  {
    name: "Web",
    title: "Web apps and APIs.",
    specs: [
      ["Runs on", "Vercel"],
      ["Connects to", "Your data and APIs"],
    ],
    payoff: "Wired into the systems you already run.",
    object: "panes",
  },
  {
    name: "AI",
    title: "AI agents you can trust.",
    specs: [
      ["Builds", "Agents · retrieval systems"],
      ["Guardrails", "Scoped tools · checked results · cited answers"],
    ],
    payoff: "It shows its working, and acts alone only where you decide.",
    object: "agent",
  },
];

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * A torus around a vertical axis: drawn as a wireframe of meridians and
 * parallels, then printed on a bed from horizontal chrome layers, bottom
 * first, under a print head that traces each layer's outline.
 */
function Torus() {
  return (
    <div className={styles.pointer}>
      <div className={styles.tilt}>
        <div className={styles.spin}>
          <span className={styles.bed} />
          {(["outer", "inner", "top", "bottom"] as const).map((kind) => (
            <span key={kind} className={styles.latitude} data-kind={kind} />
          ))}
          {Array.from({ length: SLICES }, (_, i) => (
            <span key={i} className={styles.slice} style={{ "--i": i } as Vars} />
          ))}
          {LAYERS.map((layer, k) => (
            <span key={k} className={styles.layer} style={layer} />
          ))}
          <span className={styles.head} />
        </div>
      </div>
    </div>
  );
}

/** Act I: one chrome ring, from drawing to build to release. */
function Assembly() {
  const stage = useRef<HTMLDivElement>(null);
  usePointerTilt(stage);

  return (
    <Scene as="div" className={styles.assembly}>
      <div ref={stage} className={styles.stage} style={{ "--n": SLICES } as Vars}>
        <div className={styles.grid} aria-hidden />
        <div className={styles.bloom} aria-hidden />
        <span className={`${styles.axis} ${styles.axisX}`} aria-hidden />
        <span className={`${styles.axis} ${styles.axisY}`} aria-hidden />

        <div className={styles.field} aria-hidden>
          <Torus />
        </div>
        <div className={styles.sheen} aria-hidden />

        <div className={styles.callouts} aria-hidden>
          {CALLOUTS.map(({ at, stages }) => (
            <span key={at} className={styles.callout} data-at={at}>
              <span className={styles.calloutStages}>
                {stages.map((label, phase) => (
                  <span key={label} style={{ "--ph": `var(--ph${phase + 1})` } as Vars}>
                    {label}
                  </span>
                ))}
              </span>
              <span className={styles.leader} />
            </span>
          ))}
        </div>

        <div className={styles.meta}>
          <h2 id="production-title" className={styles.kicker}>
            <span className={`dt-ring dt-ring-spin ${styles.kickerRing}`} aria-hidden />
            From design to <em className={styles.em}>production</em>
          </h2>
          <span className={styles.metaFig}>Fig. 03 — From drawing to release</span>
        </div>

        <div className={styles.copy}>
          {BEATS.map(({ lead, body, from, to }, i) => (
            <div key={i} className={styles.beat} style={{ "--in": from, "--out": to } as Vars}>
              <p className={styles.lead}>{lead}</p>
              <p className={styles.body}>{body}</p>
            </div>
          ))}
        </div>

        <div className={styles.readout} aria-hidden>
          <span>Release</span>
          <span className={styles.version} />
          <span className={styles.phases}>
            {PHASES.map((phase, i) => (
              <span key={phase} style={{ "--ph": `var(--ph${i + 1})` } as Vars}>
                {phase}
              </span>
            ))}
          </span>
          <span className={styles.meter} />
          <span className={styles.status}>
            <i />
            Live
          </span>
        </div>
      </div>
    </Scene>
  );
}

function Tiles() {
  return (
    <div className={styles.tiles}>
      {Array.from({ length: 9 }, (_, i) => (
        <span key={i} style={{ "--x": i % 3, "--y": Math.floor(i / 3) } as Vars} />
      ))}
    </div>
  );
}

/** One codebase forking into two native apps. */
function Phones() {
  return (
    <div className={styles.phones}>
      <svg viewBox="0 0 100 30" className={styles.fork}>
        <path d="M50 4 V12 Q50 19 30 23 V30 M50 12 Q50 19 70 23 V30" />
        <circle cx="50" cy="4" r="3" />
      </svg>
      <span className={styles.phone} />
      <span className={styles.phone} />
    </div>
  );
}

function Panes() {
  return (
    <div className={styles.panes}>
      {[0, 1, 2].map((i) => (
        <span key={i} style={{ "--i": i } as Vars} />
      ))}
    </div>
  );
}

const ORBIT = "M-52 0 A52 18 0 1 1 52 0 A52 18 0 1 1 -52 0";

/** A core with tools in orbit: SVG, so the beads stay round as they travel. */
function Agent() {
  const id = useId().replace(/:/g, "");
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      ref.current?.pauseAnimations();
    }
  }, []);

  return (
    <svg ref={ref} viewBox="-62 -62 124 124" className={styles.agent}>
      <defs>
        <radialGradient id={`${id}-bead`} cx="35%" cy="30%" r="75%">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.45" stopColor="#a3a8b6" />
          <stop offset="1" stopColor="#15171d" />
        </radialGradient>
        <linearGradient id={`${id}-core`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fafafa" />
          <stop offset="0.34" stopColor="#c4c6cc" />
          <stop offset="0.49" stopColor="#2b2c31" />
          <stop offset="0.56" stopColor="#050506" />
          <stop offset="0.76" stopColor="#5f626b" />
          <stop offset="1" stopColor="#e6e7ea" />
        </linearGradient>
      </defs>
      {[0, 60, 120].map((angle, i) => (
        <g key={angle} transform={`rotate(${angle})`}>
          <path d={ORBIT} className={styles.orbitPath} />
          <circle r="4.6" fill={`url(#${id}-bead)`}>
            <animateMotion dur={`${5.2 + i * 1.7}s`} repeatCount="indefinite" path={ORBIT} />
          </circle>
        </g>
      ))}
      <circle r="15" fill={`url(#${id}-core)`} />
    </svg>
  );
}

const OBJECTS: Record<ObjectKind, () => ReactNode> = {
  tiles: Tiles,
  phones: Phones,
  panes: Panes,
  agent: Agent,
};

/** Act II: what goes into production, as a spec sheet. */
function Lines() {
  return (
    <div className={styles.lines}>
      <div className={styles.linesHead}>
        <p className={styles.fig}>Fig. 04 — The production lines</p>
        <h3 className={styles.linesTitle}>
          What we put <em className={styles.em}>into production.</em>
        </h3>
        <p className={styles.linesIntro}>
          Design and engineering in one team, so what was agreed is what gets built.
        </p>
      </div>

      <InView as="ol" className={styles.cards} threshold={0.15}>
        {LINES.map((line, i) => {
          const Object3D = OBJECTS[line.object];
          return (
            <li key={line.name} className={styles.card} style={{ "--i": i } as Vars}>
              <div className={styles.object} aria-hidden>
                <Object3D />
              </div>
              <p className={styles.cardIndex}>
                {pad(i + 1)} — {line.name}
              </p>
              <h4 className={styles.cardTitle}>{line.title}</h4>
              <dl className={styles.specs}>
                {line.specs.map(([label, value]) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
              <p className={styles.payoff}>{line.payoff}</p>
            </li>
          );
        })}
      </InView>
    </div>
  );
}

export function Production() {
  return (
    <section id="production" className={styles.section} aria-labelledby="production-title">
      <Assembly />
      <Lines />
    </section>
  );
}

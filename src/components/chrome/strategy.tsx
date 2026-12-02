"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode, type RefObject } from "react";
import { Scene } from "@/components/chrome/scene";
import styles from "./strategy.module.css";

type Vars = CSSProperties & Record<`--${string}`, string | number>;

/**
 * Each ring starts as one of the pressures a product team answers to, scattered
 * and tilted, and lands as one layer of a single strategy around a north star.
 * dx is in vw, dy in svh; k is the ring's scale while scattered.
 */
const RINGS = [
  { noise: "Feature requests", layer: "Vision", f: 1, band: "1.05rem", dx: -29, dy: -32, rx: 64, ry: -24, k: 0.46 },
  { noise: "Stakeholder asks", layer: "Diagnosis", f: 0.84, band: "0.95rem", dx: 17, dy: -28, rx: -52, ry: 48, k: 0.5 },
  { noise: "Competitor moves", layer: "Choices", f: 0.68, band: "0.85rem", dx: -30, dy: 26, rx: 40, ry: 72, k: 0.6 },
  { noise: "Quarterly targets", layer: "Outcomes", f: 0.53, band: "0.75rem", dx: 22, dy: 24, rx: -72, ry: -36, k: 0.74 },
  { noise: "Tech debt", layer: "Bets", f: 0.39, band: "0.65rem", dx: -7, dy: -37, rx: 56, ry: 30, k: 0.9 },
  { noise: "Gut feel", layer: "Learning", f: 0.26, band: "0.55rem", dx: 8, dy: 6, rx: -34, ry: -66, k: 1.1 },
] as const;

const BEATS: { lead: ReactNode; body: string; from: number; to: number }[] = [
  {
    lead: (
      <>
        The most expensive code is the code <em className={styles.em}>nobody needed.</em>
      </>
    ),
    body: "Feature requests, competitor moves, quarterly targets and gut feel all pull a different way. Without a strategy, a team builds a little of everything and wins with none of it.",
    from: -1,
    to: 0.27,
  },
  {
    lead: (
      <>
        Strategy is deciding what <em className={styles.em}>not</em> to build.
      </>
    ),
    body: "A clear vision and a few hard choices, written down and agreed, so every team pulls the same way and every investment carries a business case: what it costs, what it should return and how we will know.",
    from: 0.31,
    to: 0.62,
  },
  {
    lead: (
      <>
        Then every decision points <em className={styles.em}>one way.</em>
      </>
    ),
    body: "A shared measure of the value your customers get, so the team can see what is working and stop what is not.",
    from: 0.66,
    to: 2,
  },
];

type GlyphKind = "horizon" | "crux" | "fork" | "star" | "bets" | "loop";

/**
 * The strategy stack, from the horizon down to Monday morning. Each layer
 * hands over something that acts, not a document, and says what it changes.
 */
const LAYERS: {
  name: string;
  question: string;
  body: string;
  /** What the client gets: something that works, not a document. */
  artefact: string;
  /** What changes for the business. */
  payoff: string;
  /** The thinking this layer stands on, credited where it is shown. */
  source: { who: string; works: string[] };
  glyph: GlyphKind;
}[] = [
  {
    name: "Vision",
    question: "Where are we going?",
    body: "A picture of where the product is going, built as a prototype people can click through, not a slogan on a wall.",
    artefact: "A clickable prototype of the future",
    payoff: "Board, team and investors see the same future.",
    source: { who: "Marty Cagan", works: ["Inspired", "Empowered"] },
    glyph: "horizon",
  },
  {
    name: "Diagnosis",
    question: "What is really in the way?",
    body: "We find the crux: the one or two problems that, once solved, unlock everything else.",
    artefact: "Evidence from stakeholder interviews",
    payoff: "You stop funding symptoms.",
    source: { who: "Richard Rumelt", works: ["Good Strategy / Bad Strategy", "The Crux"] },
    glyph: "crux",
  },
  {
    name: "Choices",
    question: "Where will we play, and how will we win?",
    body: "The customer, the problem and the edge only you can bring, and everything you will say no to.",
    artefact: "A signed-off list of what you won't build",
    payoff: "Fewer projects, each backed by a business case.",
    source: { who: "A.G. Lafley & Roger Martin", works: ["Playing to Win"] },
    glyph: "fork",
  },
  {
    name: "Outcomes",
    question: "How will we know it's working?",
    body: "One north-star metric for the value customers get, the inputs that move it and the guardrails that protect it.",
    artefact: "A north-star metric and its inputs, tracked in your analytics",
    payoff: "Everyone can see what is working, and what is not.",
    source: { who: "Sean Ellis · Joshua Seiden", works: ["Outcomes Over Output"] },
    glyph: "star",
  },
  {
    name: "Bets",
    question: "What do we do first?",
    body: "Problems to solve, not features to ship, sequenced now, next and later, with the riskiest assumptions first.",
    artefact: "A sequenced backlog your engineers start on Monday",
    payoff: "Work begins on what matters most.",
    source: { who: "Janna Bastow · Annie Duke", works: ["Now–Next–Later", "Thinking in Bets"] },
    glyph: "bets",
  },
  {
    name: "Learning",
    question: "Are we still right?",
    body: "Fast experiments that test value, usability, feasibility and viability before engineers commit: with real users where you have them, with prototypes where you don't yet.",
    artefact: "Experiments run before the build",
    payoff: "Bad ideas die in days, not quarters.",
    source: { who: "Teresa Torres · Marty Cagan", works: ["Continuous Discovery Habits"] },
    glyph: "loop",
  },
];

const pad = (n: number) => String(n).padStart(2, "0");

function Glyph({ kind }: { kind: GlyphKind }) {
  return (
    <svg viewBox="0 0 100 100" className={styles.glyph} aria-hidden>
      {kind === "horizon" && (
        <>
          <path d="M10 64 H90" />
          <path d="M30 64 A20 20 0 0 1 70 64" />
          <path d="M50 30 V22 M27 41 L21 35 M73 41 L79 35" />
          <path d="M22 76 H78" strokeDasharray="2 7" />
        </>
      )}
      {kind === "crux" && (
        <>
          <circle cx="50" cy="50" r="30" />
          <circle cx="50" cy="50" r="14" strokeDasharray="3 5" />
          <path d="M50 8 V26 M50 74 V92 M8 50 H26 M74 50 H92" />
          <circle cx="50" cy="50" r="3.5" fill="currentColor" />
        </>
      )}
      {kind === "fork" && (
        <>
          <path d="M50 92 V56 L27 22" />
          <path d="M18 31 L27 22 L36 30" />
          <path d="M50 56 L73 22" strokeDasharray="3 7" />
          <path d="M66 18 L80 32 M80 18 L66 32" />
        </>
      )}
      {kind === "star" && (
        <>
          <path d="M50 10 L57 43 L90 50 L57 57 L50 90 L43 57 L10 50 L43 43 Z" />
          <circle cx="50" cy="50" r="4" fill="currentColor" />
        </>
      )}
      {kind === "bets" && (
        <>
          {/* A die: each bet is a calculated roll. */}
          <rect x="20" y="20" width="60" height="60" rx="13" />
          {[
            [36, 36],
            [64, 36],
            [50, 50],
            [36, 64],
            [64, 64],
          ].map(([cx, cy]) => (
            <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="5" fill="currentColor" />
          ))}
        </>
      )}
      {kind === "loop" && (
        <>
          <path d="M78 40 A30 30 0 1 0 79 61" />
          <path d="M66 36 L79 40 L84 27" />
          <circle cx="50" cy="50" r="4" fill="currentColor" />
        </>
      )}
    </svg>
  );
}

/** Feeds the pointer position into --mx / --my (-1 → 1) without a render. */
function usePointerTilt(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia("(pointer: fine)").matches) return;

    const onMove = (event: PointerEvent) => {
      const box = el.getBoundingClientRect();
      el.style.setProperty("--mx", (((event.clientX - box.left) / box.width) * 2 - 1).toFixed(3));
      el.style.setProperty("--my", (((event.clientY - box.top) / box.height) * 2 - 1).toFixed(3));
    };
    const onLeave = () => {
      el.style.setProperty("--mx", "0");
      el.style.setProperty("--my", "0");
    };

    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, [ref]);
}

/** Act I: scattered pressures fall into one concentric strategy around a north star. */
function Alignment() {
  const stage = useRef<HTMLDivElement>(null);
  usePointerTilt(stage);

  return (
    <Scene as="div" className={styles.align}>
      <div ref={stage} className={styles.alignStage}>
        <div className={styles.grid} aria-hidden />

        <div className={styles.field} aria-hidden>
          <div className={styles.target}>
            <svg viewBox="0 0 200 200" className={styles.horizon}>
              <circle cx="100" cy="100" r="99" pathLength="360" strokeDasharray="0.6 2.4" />
              <circle cx="100" cy="100" r="93" pathLength="360" strokeDasharray="0.3 29.7" />
            </svg>
            <span className={`${styles.axis} ${styles.axisX}`} />
            <span className={`${styles.axis} ${styles.axisY}`} />

            {RINGS.map((ring, i) => (
              <div
                key={ring.layer}
                className={styles.orbit}
                style={
                  {
                    "--i": i,
                    "--f": ring.f,
                    "--band": ring.band,
                    "--dx": ring.dx,
                    "--dy": ring.dy,
                    "--rx": `${ring.rx}deg`,
                    "--ry": `${ring.ry}deg`,
                    "--k": ring.k,
                  } as Vars
                }
              >
                <div className={styles.tilt}>
                  <div className={`${styles.chromeRing} ${styles.ring}`} />
                </div>
                <span className={styles.noise}>{ring.noise}</span>
                <span className={styles.layer}>{ring.layer}</span>
              </div>
            ))}

            <div className={styles.core}>
              <span className={styles.coreLabel}>North star</span>
            </div>
          </div>
        </div>

        <div className={styles.meta}>
          <h2 id="strategy-title" className={styles.kicker}>
            <span className={styles.kickerRing} aria-hidden>
              <span className={`${styles.chromeRing} ${styles.ring}`} style={{ "--b": "0.16em" } as Vars} />
            </span>
            Product strategy &amp; <em className={styles.em}>vision</em>
          </h2>
          <span className={styles.metaFig}>Fig. 01 — From noise to north star</span>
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
          <span>Alignment</span>
          <span className={styles.pct} />
          <span className={styles.meter} />
          <span className={styles.readoutEnd}>Noise → Direction</span>
        </div>
      </div>
    </Scene>
  );
}

/** Act II: an exploded isometric stack, one layer lit at a time. */
function Stack() {
  return (
    <Scene as="div" className={styles.stack}>
      <div className={styles.stackStage}>
        <p className={styles.fig}>Fig. 02 — The strategy stack</p>
        <div className={styles.stackCopy}>
          <h3 className={styles.stackTitle}>
            Six layers. <em className={styles.em}>One direction.</em>
          </h3>
          <p className={styles.stackIntro}>
            How we shape a product strategy, from the horizon down to Monday morning,
            built on the best thinking in the field.
          </p>

          <ol className={styles.details}>
            {LAYERS.map((layer, i) => (
              <li key={layer.name} className={styles.detail} style={{ "--i": i } as Vars}>
                <span className={styles.detailIndex}>
                  {pad(i + 1)} / {pad(LAYERS.length)} · {layer.name}
                </span>
                <span className={styles.question}>{layer.question}</span>
                <span className={styles.answer}>{layer.body}</span>
                <span className={styles.payoff}>{layer.payoff}</span>
                <span className={styles.artefact}>
                  <span>You get</span>
                  {layer.artefact}
                </span>
                <span className={styles.source}>
                  <span>After</span>
                  {layer.source.who}
                  {layer.source.works.map((work) => (
                    <cite key={work}>{work}</cite>
                  ))}
                </span>
              </li>
            ))}
          </ol>

          <div className={styles.ticks} aria-hidden>
            {LAYERS.map((layer, i) => (
              <span key={layer.name} className={styles.tick} style={{ "--i": i } as Vars} />
            ))}
          </div>
        </div>

        <div className={styles.diagram} aria-hidden>
          <div className={styles.iso}>
            <div className={styles.floor} />
            {LAYERS.map((layer, i) => (
              <div key={layer.name} className={styles.plate} style={{ "--i": i } as Vars}>
                <span className={styles.plateChrome} />
                <Glyph kind={layer.glyph} />
                <span className={styles.tagAnchor}>
                  <span className={styles.tag}>
                    <b>{pad(i + 1)}</b>
                    <span className={styles.tagName}>{layer.name}</span>
                  </span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Scene>
  );
}

const MILESTONES = [...LAYERS.map((layer) => layer.name), "Build"];

/** Act III: a chrome wheel rolls the stack into the build. */
function Bridge() {
  return (
    <Scene as="div" mode="view" className={styles.bridge}>
      <div className={styles.track} aria-hidden>
        <span className={styles.wheel}>
          <span className={styles.chromeRing} style={{ "--b": "0.95rem" } as Vars} />
        </span>
        <ol className={styles.milestones}>
          {MILESTONES.map((label, i) => (
            <li key={label} className={styles.milestone} style={{ "--i": i } as Vars}>
              {label}
              {i === MILESTONES.length - 1 && " →"}
            </li>
          ))}
        </ol>
      </div>

      <div className={styles.bridgeCopy}>
        <p className={styles.bridgeLine}>
          We don&apos;t stay. <em className={styles.em}>Your team does.</em>
        </p>
        <p className={styles.bridgeBody}>
          We set the strategy with your people and build alongside them, then hand over the
          skills, so the capability stays in-house when we leave. For one client, bringing that
          knowledge in-house cut their spend on external contractors by half.
        </p>
      </div>
    </Scene>
  );
}

export function Strategy() {
  return (
    <section id="strategy" className={styles.section} aria-labelledby="strategy-title">
      <Alignment />
      <Stack />
      <Bridge />
    </section>
  );
}

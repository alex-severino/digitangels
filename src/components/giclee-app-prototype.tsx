"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Phone } from "@/components/giclee-app-phone";
import { appShots, type ShotId } from "@/data/giclee-app";
import styles from "./giclee-app.module.css";

/*
 * The real screens, wired together. Tap targets sit where the controls are
 * on each 402 × 874 screenshot. Presentation follows the app's router: the
 * artwork and Academy entries are form sheets, discovery is a full-screen
 * modal, profile, settings and the lesson push. Two flags carry state the
 * way the app does: whether anything is saved, and whether discovery is done.
 */

type Presented = "root" | "push" | "sheet" | "modal";
type Entry = { id: ShotId; via: Presented };
type Target = ShotId | "home" | "you";

type Act =
  | { kind: "push" | "sheet" | "modal"; to: Target }
  | { kind: "tab" | "state" | "home"; to: Target }
  | { kind: "back" }
  | { kind: "dismiss" }
  | { kind: "clear" };

type Hot = { x: number; y: number; w: number; h: number; label: string; act: Act };
type Screen = { hots: Hot[]; more?: { label: string; act: Act }[]; note?: string };

const header: Hot[] = [
  { x: 6, y: 8, w: 52, h: 48, label: "Your profile", act: { kind: "push", to: "you" } },
  { x: 344, y: 8, w: 52, h: 48, label: "Settings", act: { kind: "push", to: "settings" } },
];

function tabs(current: "academy" | "vivian" | "gallery"): Hot[] {
  const all: (Hot & { tab: string })[] = [
    { tab: "academy", x: 0, y: 812, w: 134, h: 62, label: "Academy tab", act: { kind: "tab", to: "academy" } },
    { tab: "vivian", x: 140, y: 798, w: 122, h: 76, label: "Vivian tab", act: { kind: "tab", to: "vivian" } },
    { tab: "gallery", x: 268, y: 812, w: 134, h: 62, label: "Gallery tab", act: { kind: "tab", to: "home" } },
  ];
  return all.filter(({ tab }) => tab !== current);
}

const close: Hot = { x: 344, y: 8, w: 50, h: 50, label: "Close", act: { kind: "back" } };
const back: Hot = { x: 4, y: 6, w: 50, h: 50, label: "Back", act: { kind: "back" } };
const closeModal: Hot = { x: 344, y: 6, w: 50, h: 50, label: "Close discovery", act: { kind: "dismiss" } };

const galleryControls: Hot[] = [
  { x: 20, y: 225, w: 362, h: 48, label: "Search the gallery", act: { kind: "state", to: "search" } },
  { x: 75, y: 293, w: 128, h: 38, label: "Filter to paintings", act: { kind: "state", to: "paintings" } },
];

const screens: Record<ShotId, Screen> = {
  gallery: {
    hots: [...header, ...galleryControls, { x: 20, y: 384, w: 350, h: 412, label: "Open Water Lilies", act: { kind: "sheet", to: "artwork" } }, ...tabs("gallery")],
  },
  picks: {
    hots: [...header, ...galleryControls, { x: 300, y: 354, w: 88, h: 32, label: "Art Lover, on your profile", act: { kind: "push", to: "you" } }, ...tabs("gallery")],
  },
  search: {
    hots: [
      ...header,
      { x: 20, y: 225, w: 316, h: 48, label: "Search for something that is not there", act: { kind: "state", to: "empty" } },
      { x: 338, y: 228, w: 44, h: 42, label: "Clear the search", act: { kind: "state", to: "home" } },
      { x: 20, y: 468, w: 300, h: 76, label: "Open Water Lilies", act: { kind: "sheet", to: "artwork" } },
      ...tabs("gallery"),
    ],
  },
  empty: {
    hots: [
      ...header,
      { x: 338, y: 228, w: 44, h: 42, label: "Clear the search", act: { kind: "state", to: "home" } },
      { x: 20, y: 293, w: 47, h: 38, label: "Show all works", act: { kind: "state", to: "home" } },
      ...tabs("gallery"),
    ],
  },
  paintings: {
    hots: [
      ...header,
      { x: 20, y: 293, w: 47, h: 38, label: "Show all works", act: { kind: "state", to: "home" } },
      { x: 20, y: 384, w: 174, h: 262, label: "Open Water Lilies", act: { kind: "sheet", to: "artwork" } },
      ...tabs("gallery"),
    ],
  },
  artwork: { hots: [close] },
  academy: {
    hots: [...header, { x: 20, y: 341, w: 362, h: 246, label: "Start the chiaroscuro lesson", act: { kind: "push", to: "chiaroscuro" } }, ...tabs("academy")],
    more: [{ label: "From The Met: Impressionism and modern life", act: { kind: "sheet", to: "entry" } }],
  },
  entry: { hots: [close] },
  chiaroscuro: {
    hots: [back],
    more: [{ label: "Ask Vivian about this painting", act: { kind: "tab", to: "lesson" } }],
  },
  vivian: {
    hots: [
      ...header,
      { x: 20, y: 469, w: 362, h: 66, label: "Ask how Post-Impressionism differs from Impressionism", act: { kind: "state", to: "reply" } },
      ...tabs("vivian"),
    ],
  },
  lesson: {
    hots: [...header, { x: 20, y: 131, w: 362, h: 50, label: "Back to The Penitent Magdalen", act: { kind: "push", to: "chiaroscuro" } }, ...tabs("vivian")],
  },
  reply: {
    hots: [...header, { x: 272, y: 78, w: 112, h: 42, label: "Start a new chat", act: { kind: "state", to: "vivian" } }, ...tabs("vivian")],
  },
  profile: {
    hots: [
      back,
      { x: 22, y: 242, w: 170, h: 206, label: "Open Water Lilies", act: { kind: "sheet", to: "artwork" } },
      { x: 44, y: 773, w: 156, h: 44, label: "Start discovery", act: { kind: "modal", to: "discover" } },
      { x: 44, y: 832, w: 134, h: 30, label: "Look around first", act: { kind: "home", to: "home" } },
    ],
  },
  profileEmpty: {
    hots: [
      back,
      { x: 42, y: 371, w: 183, h: 44, label: "Browse the gallery", act: { kind: "home", to: "home" } },
      { x: 44, y: 701, w: 156, h: 44, label: "Start discovery", act: { kind: "modal", to: "discover" } },
      { x: 44, y: 760, w: 134, h: 30, label: "Look around first", act: { kind: "home", to: "home" } },
    ],
  },
  profilePicks: {
    hots: [back, { x: 100, y: 806, w: 202, h: 32, label: "Retake the questions", act: { kind: "modal", to: "discover" } }],
  },
  settings: {
    hots: [
      back,
      { x: 22, y: 647, w: 179, h: 44, label: "Find your persona", act: { kind: "modal", to: "discover" } },
      { x: 22, y: 788, w: 164, h: 44, label: "Clear saved works", act: { kind: "clear" } },
    ],
  },
  discover: {
    hots: [
      closeModal,
      { x: 24, y: 735, w: 113, h: 50, label: "Begin", act: { kind: "push", to: "question" } },
      { x: 20, y: 806, w: 164, h: 30, label: "Skip and look around", act: { kind: "dismiss" } },
    ],
  },
  question: {
    hots: [
      { ...back, h: 44 },
      closeModal,
      { x: 20, y: 189, w: 362, h: 74, label: "I want to understand the art I love", act: { kind: "push", to: "pictures" } },
      { x: 20, y: 275, w: 362, h: 74, label: "I am looking for a piece for a room", act: { kind: "push", to: "pictures" } },
      { x: 20, y: 361, w: 362, h: 74, label: "I like to wander and be surprised", act: { kind: "push", to: "pictures" } },
    ],
    note: "This walk-through holds the screens for questions one and three. All four are playable in Four questions, further down.",
  },
  pictures: {
    hots: [
      { ...back, h: 44 },
      closeModal,
      { x: 20, y: 188, w: 114, h: 268, label: "Self-Portrait, Rembrandt", act: { kind: "push", to: "result" } },
      { x: 144, y: 188, w: 114, h: 268, label: "Water Lilies, Monet", act: { kind: "push", to: "result" } },
      { x: 268, y: 188, w: 114, h: 268, label: "Under the Wave off Kanagawa, Hokusai", act: { kind: "push", to: "result" } },
    ],
    note: "Question four comes next in the app. Here the walk-through goes straight to the result.",
  },
  result: {
    hots: [
      { x: 10, y: 8, w: 50, h: 44, label: "Back", act: { kind: "back" } },
      closeModal,
      { x: 20, y: 530, w: 362, h: 54, label: "See my picks", act: { kind: "home", to: "picks" } },
    ],
  },
};

/** How each screen is reached, so a jump from the map still has somewhere to go back to. */
const paths: Record<ShotId, Entry[]> = {
  gallery: [{ id: "gallery", via: "root" }],
  search: [{ id: "search", via: "root" }],
  empty: [{ id: "empty", via: "root" }],
  paintings: [{ id: "paintings", via: "root" }],
  artwork: [{ id: "gallery", via: "root" }, { id: "artwork", via: "sheet" }],
  academy: [{ id: "academy", via: "root" }],
  entry: [{ id: "academy", via: "root" }, { id: "entry", via: "sheet" }],
  chiaroscuro: [{ id: "academy", via: "root" }, { id: "chiaroscuro", via: "push" }],
  vivian: [{ id: "vivian", via: "root" }],
  lesson: [{ id: "lesson", via: "root" }],
  reply: [{ id: "reply", via: "root" }],
  profile: [{ id: "gallery", via: "root" }, { id: "profile", via: "push" }],
  profileEmpty: [{ id: "gallery", via: "root" }, { id: "profileEmpty", via: "push" }],
  settings: [{ id: "gallery", via: "root" }, { id: "settings", via: "push" }],
  discover: [{ id: "gallery", via: "root" }, { id: "discover", via: "modal" }],
  question: [{ id: "gallery", via: "root" }, { id: "discover", via: "modal" }, { id: "question", via: "push" }],
  pictures: [{ id: "gallery", via: "root" }, { id: "discover", via: "modal" }, { id: "question", via: "push" }, { id: "pictures", via: "push" }],
  result: [{ id: "gallery", via: "root" }, { id: "discover", via: "modal" }, { id: "question", via: "push" }, { id: "pictures", via: "push" }, { id: "result", via: "push" }],
  picks: [{ id: "picks", via: "root" }],
  profilePicks: [{ id: "picks", via: "root" }, { id: "profilePicks", via: "push" }],
};

/* ───── The map ───── */

const CARD = { w: 132, h: 287 };
const GAP = { x: 64, y: 70 };
const ORIGIN = { x: 44, y: 44 };

const spots: { id: ShotId; col: number; row: number }[] = [
  { id: "gallery", col: 0, row: 0 },
  { id: "search", col: 1, row: 0 },
  { id: "empty", col: 2, row: 0 },
  { id: "paintings", col: 3, row: 0 },
  { id: "artwork", col: 4, row: 0 },
  { id: "academy", col: 0, row: 1 },
  { id: "entry", col: 1, row: 1 },
  { id: "chiaroscuro", col: 2, row: 1 },
  { id: "lesson", col: 3, row: 1 },
  { id: "vivian", col: 4, row: 1 },
  { id: "reply", col: 5, row: 1 },
  { id: "profile", col: 0, row: 2 },
  { id: "profileEmpty", col: 1, row: 2 },
  { id: "settings", col: 2, row: 2 },
  { id: "discover", col: 0, row: 3 },
  { id: "question", col: 1, row: 3 },
  { id: "pictures", col: 2, row: 3 },
  { id: "result", col: 3, row: 3 },
  { id: "picks", col: 4, row: 3 },
  { id: "profilePicks", col: 5, row: 3 },
];

const pos = Object.fromEntries(
  spots.map(({ id, col, row }) => [id, { x: ORIGIN.x + col * (CARD.w + GAP.x), y: ORIGIN.y + row * (CARD.h + GAP.y) }]),
) as Record<ShotId, { x: number; y: number }>;

const W = ORIGIN.x + 6 * CARD.w + 5 * GAP.x + 24;
const H = ORIGIN.y + 4 * CARD.h + 3 * GAP.y + 46;

const R = (id: ShotId) => pos[id].x + CARD.w;
const B = (id: ShotId) => pos[id].y + CARD.h;
const CX = (id: ShotId) => pos[id].x + CARD.w / 2;
const MY = (id: ShotId) => pos[id].y + CARD.h / 2;
const rowTop = (row: number) => ORIGIN.y + row * (CARD.h + GAP.y);
const gutter = (row: number, lane: 0 | 1) => rowTop(row) - GAP.y + (lane === 0 ? 22 : GAP.y - 22);
const mid = (a: ShotId, b: ShotId) => (R(a) + pos[b].x) / 2;

type Edge = { from: ShotId; to: ShotId; label: string; d: string; lx: number; ly: number };

const straight = (a: ShotId, b: ShotId, label: string, dy = 0): Edge => ({
  from: a,
  to: b,
  label,
  d: `M${R(a)} ${MY(a) + dy}H${pos[b].x}`,
  lx: mid(a, b),
  ly: MY(a) + dy - 11,
});

const reverse = (a: ShotId, b: ShotId, label: string, dy: number): Edge => ({
  from: a,
  to: b,
  label,
  d: `M${pos[a].x} ${MY(a) + dy}H${R(b)}`,
  lx: mid(b, a),
  ly: MY(a) + dy + 13,
});

const EDGES: Edge[] = [
  straight("gallery", "search", "SEARCH"),
  straight("search", "empty", "NO MATCH"),
  { from: "gallery", to: "paintings", label: "FILTER", d: `M${pos.gallery.x + 88} ${pos.gallery.y}V28H${CX("paintings")}V${pos.paintings.y}`, lx: mid("search", "empty"), ly: 28 },
  { from: "gallery", to: "artwork", label: "OPEN", d: `M${pos.gallery.x + 44} ${pos.gallery.y}V12H${CX("artwork")}V${pos.artwork.y}`, lx: mid("paintings", "artwork"), ly: 12 },
  straight("paintings", "artwork", "OPEN"),
  { from: "gallery", to: "academy", label: "TAB", d: `M${pos.gallery.x + 40} ${B("gallery")}V${pos.academy.y}`, lx: pos.gallery.x + 18, ly: gutter(1, 0) + 13 },
  { from: "gallery", to: "vivian", label: "TAB", d: `M${pos.gallery.x + 96} ${B("gallery")}V${gutter(1, 0)}H${CX("vivian")}V${pos.vivian.y}`, lx: mid("lesson", "vivian"), ly: gutter(1, 0) },
  straight("academy", "entry", "OPEN"),
  { from: "academy", to: "chiaroscuro", label: "LESSON", d: `M${pos.academy.x + 108} ${pos.academy.y}V${gutter(1, 1)}H${CX("chiaroscuro")}V${pos.chiaroscuro.y}`, lx: mid("entry", "chiaroscuro"), ly: gutter(1, 1) },
  straight("chiaroscuro", "lesson", "ASK", -16),
  reverse("lesson", "chiaroscuro", "LOOK", 16),
  straight("vivian", "reply", "ASK", -16),
  reverse("reply", "vivian", "NEW", 16),
  { from: "gallery", to: "profile", label: "YOU", d: `M${pos.gallery.x} ${MY("gallery") + 48}H18V${MY("profile")}H${pos.profile.x}`, lx: 18, ly: MY("academy") + 60 },
  { from: "gallery", to: "settings", label: "SETTINGS", d: `M${pos.gallery.x} ${MY("gallery") + 48}H18V${gutter(2, 0)}H${CX("settings")}V${pos.settings.y}`, lx: mid("profileEmpty", "settings") + 30, ly: gutter(2, 0) },
  straight("profile", "profileEmpty", "EMPTY"),
  { from: "profile", to: "discover", label: "START", d: `M${pos.profile.x + 40} ${B("profile")}V${pos.discover.y}`, lx: pos.profile.x + 18, ly: gutter(3, 1) - 6 },
  { from: "settings", to: "discover", label: "PERSONA", d: `M${CX("settings")} ${B("settings")}V${gutter(3, 0) + 4}H${pos.discover.x + 96}V${pos.discover.y}`, lx: mid("question", "pictures") - 40, ly: gutter(3, 0) + 4 },
  straight("discover", "question", "BEGIN"),
  straight("question", "pictures", "NEXT"),
  straight("pictures", "result", "NEXT"),
  straight("result", "picks", "PICKS"),
  straight("picks", "profilePicks", "YOU"),
  { from: "profilePicks", to: "discover", label: "RETAKE", d: `M${CX("profilePicks")} ${B("profilePicks")}V${B("profilePicks") + 24}H${CX("discover")}V${B("discover")}`, lx: mid("question", "pictures"), ly: B("profilePicks") + 24 },
];

function FlowMap({
  current,
  visited,
  edge,
  onJump,
}: {
  current: ShotId;
  visited: ReadonlySet<ShotId>;
  edge: [ShotId, ShotId] | null;
  onJump: (id: ShotId) => void;
}) {
  const [hover, setHover] = useState<ShotId | null>(null);
  const lit = (e: Edge) =>
    hover !== null ? e.from === hover || e.to === hover : edge !== null && ((e.from === edge[0] && e.to === edge[1]) || (e.from === edge[1] && e.to === edge[0]));
  const near = new Set<ShotId>(hover ? [hover, ...EDGES.filter(lit).flatMap((e) => [e.from, e.to])] : []);

  return (
    <div className={styles.mapScroll}>
      <div className={styles.map} style={{ aspectRatio: `${W} / ${H}` }} data-hover={hover !== null ? "true" : "false"}>
        <svg className={styles.mapEdges} viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
          <defs>
            <marker id="gca-arrow" viewBox="0 0 10 10" refX="8.6" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
              <path d="M0 1L9 5L0 9z" fill="context-stroke" />
            </marker>
          </defs>
          {EDGES.map((e) => {
            const on = lit(e);
            return (
              <g key={`${e.from}-${e.to}-${e.label}`} className={styles.mapEdge} data-on={on ? "true" : "false"}>
                <path d={e.d} markerEnd="url(#gca-arrow)" />
                {on ? <path className={styles.mapComet} d={e.d} pathLength={1} key={`${edge?.join("-")}-${hover}`} /> : null}
                <text x={e.lx} y={e.ly} textAnchor="middle" dominantBaseline="middle">
                  {e.label}
                </text>
              </g>
            );
          })}
        </svg>
        {spots.map(({ id }) => {
          const shot = appShots[id];
          const here = id === current;
          return (
            <button
              key={id}
              type="button"
              className={styles.mapNode}
              data-here={here ? "true" : "false"}
              data-seen={visited.has(id) ? "true" : "false"}
              data-near={near.has(id) ? "true" : "false"}
              data-cursor="Jump"
              aria-current={here ? "location" : undefined}
              aria-label={`Show ${shot.name}`}
              onClick={() => onJump(id)}
              onMouseEnter={() => setHover(id)}
              onMouseLeave={() => setHover(null)}
              onFocus={() => setHover(id)}
              onBlur={() => setHover(null)}
              style={{
                left: `${(pos[id].x / W) * 100}%`,
                top: `${(pos[id].y / H) * 100}%`,
                width: `${(CARD.w / W) * 100}%`,
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- original PNG bytes */}
              <img src={shot.src} alt="" width={402} height={874} loading="lazy" decoding="async" />
              <span>{shot.name}</span>
              {here ? <i>You are here</i> : null}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ───── The prototype ───── */

type Motion =
  | { type: "in"; via: "push" | "sheet" | "modal" }
  | { type: "out"; via: "push" | "sheet" | "modal"; leaving: Entry }
  | { type: "fade"; leaving: Entry }
  | null;

type State = {
  stack: Entry[];
  motion: Motion;
  key: number;
  saved: boolean;
  discovered: boolean;
  trail: ShotId[];
  seen: ShotId[];
  edge: [ShotId, ShotId] | null;
  toast: string | null;
};

const initial: State = {
  stack: [{ id: "gallery", via: "root" }],
  motion: null,
  key: 0,
  saved: true,
  discovered: false,
  trail: ["gallery"],
  seen: ["gallery"],
  edge: null,
  toast: null,
};

function resolve(to: Target, state: Pick<State, "saved" | "discovered">): ShotId {
  if (to === "home") return state.discovered ? "picks" : "gallery";
  if (to === "you") return !state.saved ? "profileEmpty" : state.discovered ? "profilePicks" : "profile";
  return to;
}

function step(state: State, act: Act, animate: boolean): State {
  const top = state.stack[state.stack.length - 1];
  const key = state.key + 1;
  const visit = (id: ShotId, patch: Partial<State>): State => {
    const next = { ...state, ...patch, key, edge: [top.id, id] as [ShotId, ShotId], toast: null };
    next.trail = [...state.trail, id].slice(-7);
    next.seen = state.seen.includes(id) ? state.seen : [...state.seen, id];
    if (!animate) next.motion = null;
    return next;
  };

  switch (act.kind) {
    case "push":
    case "sheet":
    case "modal": {
      const id = resolve(act.to, state);
      return visit(id, { stack: [...state.stack, { id, via: act.kind }], motion: { type: "in", via: act.kind } });
    }
    case "tab": {
      const id = resolve(act.to, state);
      return visit(id, { stack: [{ id, via: "root" }], motion: { type: "fade", leaving: top } });
    }
    case "state": {
      const id = resolve(act.to, state);
      return visit(id, { stack: [...state.stack.slice(0, -1), { id, via: top.via }], motion: { type: "fade", leaving: top } });
    }
    case "home": {
      const discovered = state.discovered || act.to === "picks";
      const id = resolve(act.to, { ...state, discovered });
      // dismissTo('/'): a modal leaves as a whole, downward; a pushed screen slides away.
      const via = state.stack.some((entry) => entry.via === "modal") ? "modal" : top.via === "sheet" ? "sheet" : "push";
      return visit(id, { stack: [{ id, via: "root" }], discovered, motion: { type: "out", via, leaving: top } });
    }
    case "back": {
      if (state.stack.length < 2) return state;
      const stack = state.stack.slice(0, -1);
      return visit(stack[stack.length - 1].id, { stack, motion: { type: "out", via: top.via === "root" ? "push" : top.via, leaving: top } });
    }
    case "dismiss": {
      let start = state.stack.length - 1;
      while (start > 0 && state.stack[start].via !== "modal" && state.stack[start].via !== "sheet") start -= 1;
      const stack = state.stack.slice(0, Math.max(1, start));
      const via = state.stack[start]?.via === "sheet" ? "sheet" : "modal";
      return visit(stack[stack.length - 1].id, { stack, motion: { type: "out", via, leaving: top } });
    }
    case "clear":
      return { ...state, saved: false, key, toast: "Saved works cleared. Your wall is empty now." };
  }
}

function Layer({ entry, role }: { entry: Entry; role: string }) {
  const shot = appShots[entry.id];
  return (
    // eslint-disable-next-line @next/next/no-img-element -- original PNG bytes
    <img className={styles.protoLayer} data-role={role} src={shot.src} alt="" width={402} height={874} decoding="async" />
  );
}

export function GicleeAppPrototype() {
  const [state, setState] = useState<State>(initial);
  const [taps, setTaps] = useState(true);
  const reduced = useRef(false);

  useEffect(() => {
    reduced.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  const act = useCallback((next: Act) => setState((current) => step(current, next, !reduced.current)), []);
  const settle = useCallback((key: number) => setState((current) => (current.key === key && current.motion ? { ...current, motion: null } : current)), []);

  // A fallback in case an animation never reports its end, such as in a background tab.
  useEffect(() => {
    if (!state.motion) return;
    const key = state.key;
    const id = window.setTimeout(() => settle(key), 900);
    return () => window.clearTimeout(id);
  }, [state.motion, state.key, settle]);

  useEffect(() => {
    if (!state.toast) return;
    const id = window.setTimeout(() => setState((current) => ({ ...current, toast: null })), 3200);
    return () => window.clearTimeout(id);
  }, [state.toast]);

  const jump = useCallback((id: ShotId) => {
    setState((current) => {
      const discovered = ["picks", "profilePicks", "result"].includes(id) ? true : ["gallery", "profile", "profileEmpty"].includes(id) ? false : current.discovered;
      const saved = id === "profileEmpty" ? false : ["profile", "profilePicks"].includes(id) ? true : current.saved;
      const top = current.stack[current.stack.length - 1];
      return {
        ...current,
        stack: paths[id],
        discovered,
        saved,
        key: current.key + 1,
        motion: reduced.current ? null : { type: "fade", leaving: top },
        trail: [...current.trail, id].slice(-7),
        seen: current.seen.includes(id) ? current.seen : [...current.seen, id],
        edge: null,
        toast: null,
      };
    });
  }, []);

  const top = state.stack[state.stack.length - 1];
  const under = state.stack.length > 1 ? state.stack[state.stack.length - 2] : null;
  const { motion } = state;
  const screen = screens[top.id];
  const shot = appShots[top.id];
  const done = () => settle(state.key);

  let base: { entry: Entry; role: string } | null = null;
  let front: { entry: Entry; role: string };
  if (motion?.type === "in") {
    base = under ? { entry: under, role: `under-${motion.via}` } : null;
    front = { entry: top, role: `in-${motion.via}` };
  } else if (motion?.type === "out") {
    base = { entry: top, role: `reveal-${motion.via}` };
    front = { entry: motion.leaving, role: `out-${motion.via}` };
  } else if (motion?.type === "fade") {
    base = { entry: motion.leaving, role: "still" };
    front = { entry: top, role: "fade" };
  } else {
    base = top.via === "sheet" && under ? { entry: under, role: "held" } : null;
    front = { entry: top, role: top.via === "sheet" ? "sheet" : "still" };
  }
  const behindSheet = top.via === "sheet" && motion?.type !== "fade";
  const bar = behindSheet ? { top: "#000000", dark: true } : { top: shot.top, dark: Boolean(shot.dark) };
  const visited = new Set(state.seen);

  return (
    <div className={styles.proto}>
      <div className={styles.protoDevice}>
        <Phone top={bar.top} dark={bar.dark} className={styles.protoPhone}>
          <div className={styles.protoStage} data-taps={taps ? "true" : "false"}>
            {base ? <Layer key={`${base.entry.id}-${state.key}-base`} entry={base.entry} role={base.role} /> : null}
            <div
              className={styles.protoFront}
              data-role={front.role}
              key={`${front.entry.id}-${state.key}-front`}
              onAnimationEnd={(event) => {
                if (event.target === event.currentTarget) done();
              }}
            >
              <Layer entry={front.entry} role="face" />
              {motion === null
                ? screen.hots.map((hot) => (
                    <button
                      key={`${hot.label}-${hot.x}-${hot.y}`}
                      type="button"
                      className={styles.hot}
                      aria-label={hot.label}
                      data-cursor="Tap"
                      onClick={() => act(hot.act)}
                      style={{
                        left: `${(hot.x / 402) * 100}%`,
                        top: `${(hot.y / 874) * 100}%`,
                        width: `${(hot.w / 402) * 100}%`,
                        height: `${(hot.h / 874) * 100}%`,
                      }}
                    />
                  ))
                : null}
            </div>
            {state.toast ? (
              <p className={styles.protoToast} role="status">
                {state.toast}
              </p>
            ) : null}
          </div>
        </Phone>
      </div>

      <div className={styles.protoSide}>
        <div className={styles.protoNow} aria-live="polite">
          <span>Now on</span>
          <strong>{shot.name}</strong>
        </div>
        {screen.more?.length ? (
          <div className={styles.protoMore}>
            <span>Further down this screen</span>
            {screen.more.map((item) => (
              <button key={item.label} type="button" onClick={() => act(item.act)} disabled={motion !== null}>
                {item.label} <i aria-hidden="true">→</i>
              </button>
            ))}
          </div>
        ) : null}
        {screen.note ? <p className={styles.protoNote}>{screen.note}</p> : null}
        <ol className={styles.protoTrail} aria-label="Your route">
          {state.trail.map((id, index) => (
            <li key={`${id}-${index}`}>{appShots[id].name}</li>
          ))}
        </ol>
        <div className={styles.protoControls}>
          <button type="button" onClick={() => act({ kind: "back" })} disabled={state.stack.length < 2 || motion !== null}>
            ← Back
          </button>
          <button type="button" onClick={() => setState({ ...initial, key: state.key + 1 })}>
            Start again
          </button>
          <button type="button" aria-pressed={taps} onClick={() => setTaps((value) => !value)}>
            {taps ? "Hide" : "Show"} tap targets
          </button>
        </div>
        <dl className={styles.protoFlags}>
          <div>
            <dt>Wall</dt>
            <dd>{state.saved ? "2 works saved" : "Empty"}</dd>
          </div>
          <div>
            <dt>Discovery</dt>
            <dd>{state.discovered ? "Art Lover" : "Not started"}</dd>
          </div>
        </dl>
      </div>

      <div className={styles.protoMap}>
        <FlowMap current={top.id} visited={visited} edge={state.edge} onJump={jump} />
      </div>
    </div>
  );
}

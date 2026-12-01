"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Phone } from "@/components/giclee-app-phone";
import { appShots, type ShotId } from "@/data/giclee-app";
import styles from "./giclee-app.module.css";

/*
 * Five chapters scrubbed by scroll. The phone plays the app's own
 * transitions: the artwork and Academy sheets rise over a scaled-back
 * screen, lessons push in from the right, the discovery modal slides up
 * from the bottom, and Vivian's reply streams in from the top.
 */

type Via = "none" | "sheet" | "dismiss" | "push" | "modal" | "tab" | "stream";

const chapters = [
  {
    id: "arrive",
    title: "Arrive",
    text: "The app opens on the gallery. Forty public-domain works, a search field, the mediums as filters, and one painting to start with.",
    aside: "Gallery tab",
  },
  {
    id: "look",
    title: "Look",
    text: "A work rises as a sheet over the gallery, on a ground taken from the painting’s average colour. The burst saves it, and three notes tell you where to look first.",
    aside: "Form sheet · 86% or full height",
  },
  {
    id: "learn",
    title: "Learn",
    text: "The Academy is 89 short entries. The first lesson stays with one painting and one candle, and asks you to find three things in the dark.",
    aside: "Academy tab · pushed lesson",
  },
  {
    id: "ask",
    title: "Ask",
    text: "The lesson hands its painting to Vivian. She answers in plain sentences, then lists the Academy entries her answer rests on.",
    aside: "Vivian tab · cited reply",
  },
  {
    id: "find",
    title: "Find",
    text: "Four questions, no wrong answers. They match you to a way of looking, then pick three works and a Joker to take you somewhere new.",
    aside: "Full-screen modal",
  },
] as const;

const frames: { shot: ShotId; at: number; via: Via }[] = [
  { shot: "gallery", at: 0, via: "none" },
  { shot: "artwork", at: 0.212, via: "sheet" },
  { shot: "gallery", at: 0.334, via: "dismiss" },
  { shot: "academy", at: 0.405, via: "tab" },
  { shot: "chiaroscuro", at: 0.5, via: "push" },
  { shot: "lesson", at: 0.605, via: "tab" },
  { shot: "reply", at: 0.69, via: "stream" },
  { shot: "discover", at: 0.805, via: "modal" },
  { shot: "question", at: 0.875, via: "push" },
];

const SPAN = 0.065;
const clamp = (value: number) => Math.min(1, Math.max(0, value));
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

type Pose = { transform: string; filter: string; opacity: string; clip: string; visible: boolean; shadow: boolean; lift?: boolean; round?: boolean };

const rest: Pose = { transform: "none", filter: "none", opacity: "1", clip: "none", visible: true, shadow: false };
const hidden: Pose = { ...rest, visible: false };

/** Where each layer sits for a given scroll position. */
function poses(p: number, snap: boolean) {
  let k = 0;
  frames.forEach((frame, index) => {
    if (p >= frame.at) k = index;
  });
  const raw = k === 0 ? 1 : clamp((p - frames[k].at) / SPAN);
  const t = snap ? (raw > 0 ? 1 : 0) : ease(raw);
  const via = frames[k].via;

  const out: Pose[] = frames.map(() => hidden);
  out[k] = (() => {
    switch (via) {
      case "sheet":
        return { ...rest, transform: `translateY(${(1 - t) * 100 + t * 5.2}%)`, shadow: true };
      case "dismiss":
        return { ...rest, transform: `scale(${0.925 + 0.075 * t})`, filter: `brightness(${0.58 + 0.42 * t})`, round: t < 1 };
      case "push":
        return { ...rest, transform: `translateX(${(1 - t) * 100}%)`, shadow: t < 1 };
      case "modal":
        return { ...rest, transform: `translateY(${(1 - t) * 100}%)`, shadow: t < 1 };
      case "stream":
        return { ...rest, clip: `inset(0 0 ${(1 - t) * 100}% 0)` };
      case "tab":
        return { ...rest, opacity: String(t), transform: `scale(${0.985 + 0.015 * t})` };
      default:
        return rest;
    }
  })();

  if (k > 0) {
    const under = (() => {
      switch (via) {
        case "sheet":
          return { ...rest, transform: `scale(${1 - 0.075 * t})`, filter: `brightness(${1 - 0.42 * t})`, round: t > 0 };
        case "dismiss":
          return t >= 1 ? hidden : { ...rest, transform: `translateY(${5.2 + 94.8 * t}%)`, shadow: true, lift: true };
        case "push":
          return t >= 1 ? hidden : { ...rest, transform: `translateX(${-28 * t}%)`, filter: `brightness(${1 - 0.3 * t})` };
        case "modal":
          return t >= 1 ? hidden : { ...rest, filter: `brightness(${1 - 0.5 * t})` };
        case "tab":
        case "stream":
          return t >= 1 ? hidden : rest;
        default:
          return hidden;
      }
    })();
    out[k - 1] = under;
  }

  // The bar above the screen: black behind a sheet, as on iOS, otherwise the leading screen's edge.
  const lead = t >= 0.5 ? frames[k] : frames[Math.max(0, k - 1)];
  const behindSheet = (via === "sheet" && t >= 0.5) || (via === "dismiss" && t < 0.5);
  const bar = behindSheet ? { top: "#000000", dark: true } : { top: appShots[lead.shot].top, dark: Boolean(appShots[lead.shot].dark) };

  return { out, bar };
}

export function GicleeAppStory() {
  const sectionRef = useRef<HTMLElement>(null);
  const layerRefs = useRef<(HTMLImageElement | null)[]>([]);
  const barRef = useRef<HTMLDivElement>(null);
  const [chapter, setChapter] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const snap = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let current = -1;

    const render = () => {
      raf = 0;
      const rect = section.getBoundingClientRect();
      const total = Math.max(1, rect.height - window.innerHeight);
      const p = clamp(-rect.top / total);
      const { out, bar } = poses(p, snap);

      out.forEach((pose, index) => {
        const layer = layerRefs.current[index];
        if (!layer) return;
        layer.style.visibility = pose.visible ? "visible" : "hidden";
        if (!pose.visible) return;
        layer.style.transform = pose.transform;
        layer.style.filter = pose.filter;
        layer.style.opacity = pose.opacity;
        layer.style.clipPath = pose.clip;
        layer.style.zIndex = String(pose.lift ? frames.length + 1 : index);
        layer.style.borderRadius = pose.round ? "5cqw" : "";
        layer.dataset.shadow = pose.shadow ? "true" : "false";
      });

      const statusBar = barRef.current;
      if (statusBar) {
        statusBar.style.setProperty("--top", bar.top);
        statusBar.dataset.dark = bar.dark ? "true" : "false";
      }
      section.style.setProperty("--p", p.toFixed(4));

      const next = Math.min(chapters.length - 1, Math.floor(p * chapters.length));
      if (next !== current) {
        current = next;
        setChapter(next);
      }
    };

    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(render);
    };
    render();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  function jump(index: number) {
    const section = sectionRef.current;
    if (!section) return;
    const top = section.getBoundingClientRect().top + window.scrollY;
    const total = section.offsetHeight - window.innerHeight;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: top + total * ((index + 0.55) / chapters.length), behavior: reduce ? "auto" : "smooth" });
  }

  return (
    <section ref={sectionRef} id="hold" className={styles.story} data-chapter={chapters[chapter].id} aria-labelledby="hold-title">
      <div className={styles.storyStick}>
        {chapters.map((item) => (
          <div key={item.id} className={styles.storyRoom} data-room={item.id} data-on={item.id === chapters[chapter].id ? "true" : "false"} aria-hidden="true" />
        ))}

        <div className={styles.storyGrid}>
          <div className={styles.storyCopy}>
            <h2 id="hold-title" className={styles.storyKicker}>
              Hold the app <span>{String(chapter + 1).padStart(2, "0")} / 05</span>
            </h2>
            <ol className={styles.storyChapters}>
              {chapters.map((item, index) => (
                <li key={item.id} data-on={index === chapter ? "true" : "false"}>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                  <small>{item.aside}</small>
                </li>
              ))}
            </ol>
            <div className={styles.storyRail} role="group" aria-label="Chapters">
              {chapters.map((item, index) => (
                <button key={item.id} type="button" aria-current={index === chapter ? "step" : undefined} onClick={() => jump(index)}>
                  <span>{item.title}</span>
                </button>
              ))}
            </div>
          </div>

          <div className={styles.storyPhone} aria-hidden="true">
            <Phone barRef={barRef} top="#ffffff" className={styles.storyDevice}>
              {frames.map((frame, index) => (
                // eslint-disable-next-line @next/next/no-img-element -- original PNG bytes
                <img
                  key={`${frame.shot}-${index}`}
                  ref={(node) => {
                    layerRefs.current[index] = node;
                  }}
                  className={styles.storyLayer}
                  data-via={frame.via}
                  src={appShots[frame.shot].src}
                  alt=""
                  width={402}
                  height={874}
                  style={{ zIndex: index, visibility: index === 0 ? "visible" : "hidden" } as CSSProperties}
                />
              ))}
            </Phone>
          </div>
        </div>
      </div>
    </section>
  );
}

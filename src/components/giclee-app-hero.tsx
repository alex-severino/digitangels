"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Phone } from "@/components/giclee-app-phone";
import { appCover, appShots, burst, markColour, markHalo, type ShotId } from "@/data/giclee-app";
import type { Project } from "@/data/projects";
import styles from "./giclee-app.module.css";

/** The first sentence leads the header; the rest of the description follows below. */
function splitDescription(text: string): [string, string] {
  const match = text.match(/^([\s\S]+?[.!?])\s+(?=[A-Z“"‘'])/);
  return match ? [match[1], text.slice(match[0].length)] : [text, ""];
}

/** Every screen, hung salon style in five columns that drift at their own pace. */
const SALON: ShotId[][] = [
  ["paintings", "chiaroscuro", "result", "settings"],
  ["academy", "profile", "search", "pictures"],
  ["reply", "picks", "entry", "discover"],
  ["question", "lesson", "profilePicks", "empty"],
  ["profileEmpty", "gallery", "artwork", "vivian"],
];

const markOnPlate = markColour(appCover.ground).hex;

/** The save mark from the app, outlined until pressed, then filled with the same pop. */
function HeroBurst() {
  const [saved, setSaved] = useState(false);
  const [pops, setPops] = useState(0);

  // Saves itself once the header has settled, with the pop unless motion is reduced.
  useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const id = window.setTimeout(() => {
      setSaved(true);
      if (!still) setPops((n) => n + 1);
    }, still ? 0 : 1500);
    return () => window.clearTimeout(id);
  }, []);

  return (
    <button
      type="button"
      className={styles.heroBurst}
      aria-pressed={saved}
      aria-label={saved ? "Take it down" : "Keep it"}
      data-cursor={saved ? "Unsave" : "Save"}
      onClick={() => {
        if (!saved) setPops((n) => n + 1);
        setSaved((value) => !value);
      }}
    >
      <span
        key={pops}
        className={styles.mark}
        data-saved={saved ? "true" : "false"}
        data-pop={pops > 0 && saved ? "true" : "false"}
        style={{ "--mark": markOnPlate, "--halo": markHalo(markOnPlate), "--line": `url(${burst.line})`, "--fill": `url(${burst.fill})` } as CSSProperties}
      />
    </button>
  );
}

export function GicleeAppHero({ project }: { project: Project }) {
  const [summary, rest] = splitDescription(project.description);
  const heroRef = useRef<HTMLElement>(null);

  // Pointer tilt and scroll parallax, eased toward their targets each frame.
  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const fine = window.matchMedia("(pointer: fine)").matches;
    const target = { x: 0, y: 0 };
    const now = { x: 0, y: 0, s: -1 };
    let raf = 0;
    let visible = true;

    const frame = () => {
      raf = 0;
      const rect = hero.getBoundingClientRect();
      const s = Math.min(1, Math.max(0, -rect.top / Math.max(1, rect.height)));
      now.x += (target.x - now.x) * 0.08;
      now.y += (target.y - now.y) * 0.08;
      if (Math.abs(s - now.s) > 0.0005) now.s = s;
      hero.style.setProperty("--tx", now.x.toFixed(4));
      hero.style.setProperty("--ty", now.y.toFixed(4));
      hero.style.setProperty("--sc", now.s.toFixed(4));
      if (visible && (Math.abs(target.x - now.x) > 0.001 || Math.abs(target.y - now.y) > 0.001)) {
        raf = requestAnimationFrame(frame);
      }
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };
    const onMove = (event: PointerEvent) => {
      target.x = (event.clientX / window.innerWidth) * 2 - 1;
      target.y = (event.clientY / window.innerHeight) * 2 - 1;
      kick();
    };
    const onLeave = () => {
      target.x = 0;
      target.y = 0;
      kick();
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = Boolean(entry?.isIntersecting);
      hero.dataset.paused = visible ? "false" : "true";
      if (visible) kick();
    });
    observer.observe(hero);

    if (fine) {
      hero.addEventListener("pointermove", onMove, { passive: true });
      hero.addEventListener("pointerleave", onLeave);
    }
    window.addEventListener("scroll", kick, { passive: true });
    kick();

    return () => {
      observer.disconnect();
      hero.removeEventListener("pointermove", onMove);
      hero.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("scroll", kick);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <header ref={heroRef} className={styles.hero} style={{ "--plate": appCover.ground } as CSSProperties}>
      <div className={styles.salon} aria-hidden="true">
        {SALON.map((column, index) => (
          <div key={column[0]} className={styles.salonColumn} style={{ "--col": index } as CSSProperties}>
            <div className={styles.salonTrack}>
              {[...column, ...column].map((id, n) => (
                // eslint-disable-next-line @next/next/no-img-element -- decorative, original bytes
                <img key={`${id}-${n}`} src={appShots[id].src} alt="" width={402} height={874} decoding="async" fetchPriority="low" />
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className={styles.heroVeil} aria-hidden="true" />

      <div className={styles.heroKicker}>
        <h1>{project.title}</h1>
        <span>{project.categories.join(" · ")}</span>
      </div>

      <div className={styles.heroMain}>
        <div className={styles.heroCopy}>
          <p className={styles.heroTitle}>
            <span className={styles.heroLine}>Look,</span>
            <span className={styles.heroLine}>then</span>
            <em className={styles.heroLine}>
              keep it
              <HeroBurst />
            </em>
          </p>
          <p className={styles.heroSummary}>{summary}</p>
          <a className={styles.heroLink} href="#hold">
            Hold the app <span aria-hidden="true">↓</span>
          </a>
        </div>

        <div className={styles.heroScene} aria-hidden="true">
          <div className={styles.heroBars}>
            <span className={`${styles.heroBar} ${styles.heroBarPink}`} />
            <span className={`${styles.heroBar} ${styles.heroBarCoral}`} />
            <span className={`${styles.heroBar} ${styles.heroBarGreen}`} />
            <span className={`${styles.heroBar} ${styles.heroBarViolet}`} />
          </div>
          <div className={styles.heroStage}>
          {appCover.screens.map((id, slot) => {
            const shot = appShots[id];
            return (
              <div key={id} className={styles.heroSlot} data-slot={slot}>
                <div className={styles.heroDeal}>
                  <div className={styles.heroTilt}>
                    <Phone top={shot.top} dark={shot.dark}>
                      {/* eslint-disable-next-line @next/next/no-img-element -- original PNG bytes */}
                      <img src={shot.src} alt="" width={402} height={874} fetchPriority="high" />
                    </Phone>
                  </div>
                </div>
              </div>
            );
          })}
          </div>
        </div>
      </div>

      <div className={styles.heroDetails}>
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

"use client";

import { useState, type CSSProperties } from "react";
import { burst, contrast, galleryWorks, markColour, markColours, markHalo, type GalleryWork } from "@/data/giclee-app";
import styles from "./giclee-app.module.css";

/*
 * The save mark takes whichever of the five brand colours has the most
 * contrast against the ground the app mounts a work on, plus a thin halo.
 * Same formula as mark-colour.ts, run here on the forty real grounds.
 */

const masks = { "--line": `url(${burst.line})`, "--fill": `url(${burst.fill})` } as CSSProperties;

/** The save mark as the app draws it: tinted by markColour(ground), haloed by markHalo. */
export function Mark({ ground, saved, pop }: { ground: string; saved: boolean; pop: number }) {
  const colour = markColour(ground).hex;
  return (
    <span
      key={pop}
      className={styles.mark}
      data-saved={saved ? "true" : "false"}
      data-pop={saved && pop > 0 ? "true" : "false"}
      style={{ ...masks, "--mark": colour, "--halo": markHalo(colour) } as CSSProperties}
    />
  );
}

const tally = markColours
  .map((colour) => ({ ...colour, count: galleryWorks.filter((work) => markColour(work.colour).hex === colour.hex).length }))
  .filter(({ count }) => count > 0);

type Subject = { title: string; meta: string; ground: string };

function subjectOf(work: GalleryWork): Subject {
  return { title: work.title, meta: `${work.artist} · ${work.date} · ${work.category}`, ground: work.colour };
}

export function GicleeAppBurst() {
  const [saved, setSaved] = useState<Set<string>>(() => new Set(["artic-16568", "artic-24645"]));
  const [pops, setPops] = useState<Record<string, number>>({});
  const [focus, setFocus] = useState<Subject>(() => subjectOf(galleryWorks[0]));
  const [custom, setCustom] = useState("#ffd400");

  function toggle(work: GalleryWork) {
    const saving = !saved.has(work.id);
    setSaved((current) => {
      const next = new Set(current);
      if (saving) next.add(work.id);
      else next.delete(work.id);
      return next;
    });
    if (saving) setPops((p) => ({ ...p, [work.id]: (p[work.id] ?? 0) + 1 }));
    setFocus(subjectOf(work));
  }

  const winner = markColour(focus.ground);
  const ratios = markColours.map((colour) => ({ ...colour, ratio: contrast(colour.hex, focus.ground) }));
  const max = Math.max(...ratios.map(({ ratio }) => ratio), 4.5);
  const inkOnGround = contrast("#ffffff", focus.ground) > contrast("#0e0e0e", focus.ground) ? "#ffffff" : "#0e0e0e";

  return (
    <div className={styles.burstLab}>
      <div className={styles.inspector} aria-live="polite">
        <div className={styles.inspectGround} style={{ background: focus.ground, color: inkOnGround }}>
          <span className={styles.inspectMark}>
            <Mark ground={focus.ground} saved pop={0} />
          </span>
          <code>{focus.ground.toUpperCase()}</code>
        </div>
        <div className={styles.inspectText}>
          <h3>{focus.title}</h3>
          <p>{focus.meta}</p>
        </div>
        <ul className={styles.ratios} aria-label="Contrast against each brand colour">
          {ratios.map(({ hex, name, ratio }) => (
            <li key={hex} data-win={hex === winner.hex ? "true" : "false"} style={{ "--c": hex, "--w": `${(ratio / max) * 100}%` } as CSSProperties}>
              <span>{name}</span>
              <i aria-hidden="true" />
              <b>{ratio.toFixed(2)}:1</b>
            </li>
          ))}
        </ul>
        <label className={styles.tryGround}>
          <input
            type="color"
            value={custom}
            onChange={(event) => {
              setCustom(event.target.value);
              setFocus({ title: "Your ground", meta: "Pick any colour. The mark follows the same rule.", ground: event.target.value });
            }}
          />
          <span>Try a ground of your own</span>
        </label>
      </div>

      <div className={styles.grounds}>
        <div className={styles.groundsHead}>
          <p>
            <strong>{saved.size}</strong> {saved.size === 1 ? "work" : "works"} on your wall
          </p>
          <ul>
            {tally.map(({ hex, name, count }) => (
              <li key={hex} style={{ "--c": hex } as CSSProperties}>
                {name} on {count}
              </li>
            ))}
          </ul>
        </div>
        <ul className={styles.groundGrid}>
          {galleryWorks.map((work) => {
            const on = saved.has(work.id);
            return (
              <li key={work.id}>
                <button
                  type="button"
                  className={styles.ground}
                  style={{ background: work.colour }}
                  aria-pressed={on}
                  aria-label={`${on ? "Take down" : "Save"} ${work.title}, ${work.artist}`}
                  data-cursor={on ? "Unsave" : "Save"}
                  onClick={() => toggle(work)}
                  onMouseEnter={() => setFocus(subjectOf(work))}
                  onFocus={() => setFocus(subjectOf(work))}
                >
                  <span className={styles.groundMark}>
                    <Mark ground={work.colour} saved={on} pop={pops[work.id] ?? 0} />
                  </span>
                  <span className={styles.groundTitle}>{work.title}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

"use client";

import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { academyGroups, magdalen, observations } from "@/data/giclee-app";
import styles from "./giclee-app.module.css";

const total = academyGroups.reduce((sum, group) => sum + group.entries.length, 0);

/** All 89 entries, coloured by group, filtered with the app's own chips. */
export function GicleeAppAcademyIndex() {
  const [group, setGroup] = useState<string | null>(null);

  return (
    <div className={styles.academyIndex}>
      <div className={styles.academyBar} aria-hidden="true">
        {academyGroups.map((item) => (
          <span
            key={item.id}
            data-dim={group && group !== item.id ? "true" : "false"}
            style={{ "--c": item.colour, flexGrow: item.entries.length } as CSSProperties}
          />
        ))}
      </div>
      <div className={styles.academyChips} role="group" aria-label="Filter the Academy">
        <button type="button" aria-pressed={group === null} onClick={() => setGroup(null)}>
          All <small>{total}</small>
        </button>
        {academyGroups.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={group === item.id}
            onClick={() => setGroup(group === item.id ? null : item.id)}
            style={{ "--c": item.colour } as CSSProperties}
          >
            <i aria-hidden="true" />
            {item.label} <small>{item.entries.length}</small>
          </button>
        ))}
      </div>
      <ul className={styles.academyWall} aria-label={`${total} Academy entries`}>
        {academyGroups.flatMap((item) =>
          item.entries.map((entry, index) => (
            <li
              key={`${item.id}-${entry}`}
              data-dim={group && group !== item.id ? "true" : "false"}
              style={{ "--c": item.colour, "--t": item.text, "--i": index } as CSSProperties}
            >
              {entry}
            </li>
          )),
        )}
      </ul>
    </div>
  );
}

/*
 * The chiaroscuro lesson, played with a candle. The room stays dark except
 * where you hold the light. Rest it on one of the lesson's three
 * observations and it is found.
 */
const DWELL = 420;

export function GicleeAppCandle() {
  const frameRef = useRef<HTMLDivElement>(null);
  const timer = useRef<number | null>(null);
  const under = useRef<number | null>(null);
  const [found, setFound] = useState<number[]>([]);
  const [lit, setLit] = useState(false);
  const [moved, setMoved] = useState(false);

  useEffect(() => () => {
    if (timer.current) window.clearTimeout(timer.current);
  }, []);

  function place(x: number, y: number) {
    const frame = frameRef.current;
    if (!frame) return;
    frame.style.setProperty("--lx", `${(x * 100).toFixed(2)}%`);
    frame.style.setProperty("--ly", `${(y * 100).toFixed(2)}%`);
    if (!moved) setMoved(true);

    const aspect = magdalen.height / magdalen.width;
    const hit = observations.findIndex((o) => Math.hypot(x - o.x, (y - o.y) * aspect) < o.r);
    if (hit === under.current) return;
    under.current = hit;
    if (timer.current) window.clearTimeout(timer.current);
    if (hit >= 0) {
      timer.current = window.setTimeout(() => {
        setFound((current) => (current.includes(hit) ? current : [...current, hit]));
      }, DWELL);
    }
  }

  function onPointer(event: PointerEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    place((event.clientX - rect.left) / rect.width, (event.clientY - rect.top) / rect.height);
  }

  function show(index: number) {
    const o = observations[index];
    place(o.x, o.y);
    setFound((current) => (current.includes(index) ? current : [...current, index]));
  }

  const all = found.length === observations.length;

  return (
    <div className={styles.candle}>
      <div
        ref={frameRef}
        className={styles.candleFrame}
        data-lit={lit || all ? "true" : "false"}
        data-moved={moved ? "true" : "false"}
        data-cursor-hide=""
        onPointerMove={onPointer}
        onPointerDown={onPointer}
        style={{ aspectRatio: `${magdalen.width} / ${magdalen.height}` }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- original JPEG bytes */}
        <img src={magdalen.src} alt={`${magdalen.title}, ${magdalen.artist}, ${magdalen.date}. A woman sits in a dark room beside a candle and a mirror, a skull in her lap.`} width={magdalen.width} height={magdalen.height} loading="lazy" decoding="async" />
        <span className={styles.candleDark} aria-hidden="true" />
        <span className={styles.candleGlow} aria-hidden="true" />
        {observations.map((o, index) =>
          found.includes(index) ? (
            <span key={o.title} className={styles.candlePin} style={{ left: `${o.x * 100}%`, top: `${o.y * 100}%` }} aria-hidden="true">
              {index + 1}
            </span>
          ) : null,
        )}
        {!moved ? <p className={styles.candleHint}>Move the light across the room</p> : null}
      </div>

      <div className={styles.candleNotes}>
        <p className={styles.candleCount}>
          <span>{found.length}</span> of 3 found
        </p>
        <ol>
          {observations.map((o, index) => {
            const done = found.includes(index);
            return (
              <li key={o.title} data-found={done ? "true" : "false"}>
                <button type="button" onClick={() => show(index)} aria-label={done ? o.title : `Show me: ${o.title}`}>
                  <span aria-hidden="true">{index + 1}</span>
                  {o.title}
                </button>
                <p>{done ? o.text : "Still in the dark."}</p>
              </li>
            );
          })}
        </ol>
        {all ? (
          <p className={styles.candleCount}>All three found. The room is lit.</p>
        ) : (
          <button type="button" className={styles.candleLight} aria-pressed={lit} onClick={() => setLit((value) => !value)}>
            {lit ? "Blow out the room" : "Light the whole room"}
          </button>
        )}
        <p className={styles.candleCredit}>
          {magdalen.artist}, {magdalen.title}, {magdalen.date}. {magdalen.credit}.
        </p>
      </div>
    </div>
  );
}

"use client";

import { useState, type CSSProperties } from "react";
import { Phone } from "@/components/giclee-app-phone";
import type { AppShot } from "@/data/giclee-app";
import styles from "./giclee-app.module.css";

/** One screen in two states. Drag the seam to move between them. */
export function GicleeAppCompare({
  before,
  after,
  beforeLabel,
  afterLabel,
}: {
  before: AppShot;
  after: AppShot;
  beforeLabel: string;
  afterLabel: string;
}) {
  const [split, setSplit] = useState(50);

  return (
    <figure className={styles.compare}>
      <Phone top={before.top} dark={before.dark}>
        <div className={styles.compareStage} style={{ "--split": `${split}%` } as CSSProperties} data-cursor="Drag">
          {/* eslint-disable-next-line @next/next/no-img-element -- original PNG bytes */}
          <img src={after.src} alt={after.alt} width={402} height={874} loading="lazy" decoding="async" />
          {/* eslint-disable-next-line @next/next/no-img-element -- original PNG bytes */}
          <img className={styles.compareBefore} src={before.src} alt={before.alt} width={402} height={874} loading="lazy" decoding="async" />
          <span className={styles.compareSeam} aria-hidden="true">
            <i />
          </span>
          <input
            type="range"
            min={0}
            max={100}
            step={0.5}
            value={split}
            onChange={(event) => setSplit(Number(event.target.value))}
            aria-label={`${beforeLabel} or ${afterLabel}`}
            aria-valuetext={`${Math.round(split)}% ${beforeLabel}`}
          />
        </div>
      </Phone>
      <figcaption className={styles.compareLabels}>
        <span data-on={split > 50 ? "true" : "false"}>{beforeLabel}</span>
        <span data-on={split <= 50 ? "true" : "false"}>{afterLabel}</span>
      </figcaption>
    </figure>
  );
}

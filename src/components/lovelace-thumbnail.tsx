"use client";

import { useEffect, useRef } from "react";
import styles from "./lovelace-thumbnail.module.css";

const heartOutline = "M0.5 143V323.5L437.5 763L868 332.5V172.5L745.5 50H571L478 143L335.5 0.5H143L0.5 143Z";
const laceOutline = "M143.5 179.5V229.633L471.092 555.5L743.5 283.276V224.119H630.122L476.109 378.028L277.446 179.5H143.5Z";
const SCREENS = "/projects/lovelace-brief/thumb";

/**
 * The heart draws itself and fills across the card, then zooms out into place beside the
 * stacked wordmark and the app screens, where it keeps beating.
 */
export function LovelaceThumbnail({ className = "" }: { className?: string }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = root.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        element.setAttribute("data-play", "");
        observer.disconnect();
      }
    }, { threshold: 0.3 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={root}
      className={`${styles.card} ${className}`}
      role="img"
      aria-label="Lovelace Brief: the angular heart beside the stacked wordmark and app screens for Today, the weekly briefing, the horizon and the archive"
    >
      <div className={styles.word} aria-hidden="true">love<br />lace<br />brief</div>
      <div className={`${styles.phone} ${styles.back}`} aria-hidden="true">
        <img src={`${SCREENS}/lovelace-briefing.webp`} alt="" width={560} height={1218} decoding="async" />
        <img src={`${SCREENS}/lovelace-archive.webp`} alt="" width={560} height={1218} decoding="async" />
      </div>
      <div className={`${styles.phone} ${styles.front}`} aria-hidden="true">
        <img src={`${SCREENS}/lovelace-today.webp`} alt="" width={560} height={1218} decoding="async" />
        <img src={`${SCREENS}/lovelace-horizon.webp`} alt="" width={560} height={1218} decoding="async" />
      </div>
      <div className={styles.zoom} aria-hidden="true">
        <svg className={styles.mark} viewBox="0 0 869 764">
          <g className={styles.logo}>
            <path d={heartOutline} fill="#111" stroke="#111" />
            <path d={laceOutline} fill="#FC9ED3" />
          </g>
          <g className={styles.trace}>
            <path className={styles.heart} d={heartOutline} pathLength="1" />
            <path className={styles.lace} d={laceOutline} pathLength="1" />
          </g>
        </svg>
      </div>
    </div>
  );
}

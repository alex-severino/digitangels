"use client";

import { useEffect, useRef } from "react";
import styles from "./lovelace-brief-mark-motion.module.css";

const heartOutline = "M0.5 143V323.5L437.5 763L868 332.5V172.5L745.5 50H571L478 143L335.5 0.5H143L0.5 143Z";
const laceOutline = "M143.5 179.5V229.633L471.092 555.5L743.5 283.276V224.119H630.122L476.109 378.028L277.446 179.5H143.5Z";

export function LovelaceBriefMarkMotion() {
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = panel.current;
    if (!element) return;

    const observer = new IntersectionObserver(([entry]) => {
      element.toggleAttribute("data-in-view", entry.intersectionRatio >= 0.4);
    }, { threshold: 0.4 });

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={panel} className={styles.panel}>
      <svg className={styles.mark} viewBox="0 0 869 764" role="img" aria-label="Lovelace Brief’s angular heart logo">
        <g className={styles.logo}>
          <path d={heartOutline} fill="black" stroke="black" />
          <path d={laceOutline} fill="#FC9ED3" />
        </g>
        <g className={styles.trace} aria-hidden="true">
          <path className={styles.heart} d={heartOutline} pathLength="1" />
          <path className={styles.lace} d={laceOutline} pathLength="1" />
        </g>
      </svg>
    </div>
  );
}

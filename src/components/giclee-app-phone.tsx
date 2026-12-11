import type { CSSProperties, ReactNode, Ref } from "react";
import type { AppShot } from "@/data/giclee-app";
import styles from "./giclee-app.module.css";

/*
 * An iPhone drawn in CSS around the app's 402 × 874 screens. The screenshots
 * carry no status bar, so the frame adds one above them, coloured to meet the
 * top edge of whichever screen is showing.
 */

function StatusGlyphs() {
  return (
    <svg viewBox="0 0 68 12" aria-hidden="true">
      <g fill="currentColor">
        <rect x="0" y="8" width="3" height="4" rx="0.8" />
        <rect x="4.6" y="6" width="3" height="6" rx="0.8" />
        <rect x="9.2" y="3.5" width="3" height="8.5" rx="0.8" />
        <rect x="13.8" y="1" width="3" height="11" rx="0.8" />
        <path d="M30 2.2c2.3 0 4.4.9 6 2.4l-1.2 1.3A6.9 6.9 0 0 0 30 4a6.9 6.9 0 0 0-4.8 1.9L24 4.6a8.6 8.6 0 0 1 6-2.4Zm0 3.5c1.3 0 2.5.5 3.5 1.3l-1.2 1.3A3.4 3.4 0 0 0 30 7.4c-.9 0-1.7.3-2.3.9L26.5 7a5.2 5.2 0 0 1 3.5-1.3Zm0 3.4c.6 0 1.1.2 1.4.6L30 11.2l-1.4-1.5c.3-.4.8-.6 1.4-.6Z" />
        <rect x="43" y="1.5" width="21" height="10" rx="3" fill="none" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1" />
        <rect x="44.8" y="3.2" width="15.4" height="6.6" rx="1.8" />
        <path d="M65.6 4.8c.8.3 1.3 1 1.3 1.7s-.5 1.4-1.3 1.7Z" fillOpacity="0.45" />
      </g>
    </svg>
  );
}

export function Phone({
  top = "#ffffff",
  dark = false,
  children,
  className = "",
  style,
  screenRef,
  barRef,
}: {
  top?: string;
  dark?: boolean;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  screenRef?: Ref<HTMLDivElement>;
  barRef?: Ref<HTMLDivElement>;
}) {
  return (
    <div className={`${styles.phone} ${className}`} style={style}>
      <div className={styles.phoneBody}>
        <div className={styles.phoneScreen}>
          <div
            ref={barRef}
            className={styles.statusBar}
            data-dark={dark ? "true" : "false"}
            style={{ "--top": top } as CSSProperties}
            aria-hidden="true"
          >
            <span className={styles.clock}>9:41</span>
            <span className={styles.island} />
            <StatusGlyphs />
          </div>
          <div ref={screenRef} className={styles.viewport}>
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}

/** One screen in a frame, for the still moments of the page. */
export function PhoneShot({
  shot,
  caption,
  children,
  className = "",
  eager = false,
}: {
  shot: AppShot;
  caption?: ReactNode;
  children?: ReactNode;
  className?: string;
  eager?: boolean;
}) {
  return (
    <figure className={`${styles.phoneShot} ${className}`}>
      <Phone top={shot.top} dark={shot.dark}>
        {/* eslint-disable-next-line @next/next/no-img-element -- original PNG bytes, no re-encoding */}
        <img src={shot.src} alt={shot.alt} width={402} height={874} loading={eager ? "eager" : "lazy"} decoding="async" />
        {children}
      </Phone>
      {caption ? <figcaption>{caption}</figcaption> : null}
    </figure>
  );
}

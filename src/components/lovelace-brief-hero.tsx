import Image from "next/image";
import styles from "./lovelace-brief-hero.module.css";

export function LovelaceBriefHero({ assets }: { assets: string }) {
  return (
    <section className={styles.hero} aria-labelledby="lovelace-hero-title" data-lovelace-hero>
      <div className={styles.copy}>
        <p className={styles.kicker}>AI news &amp; research</p>
        <h1 id="lovelace-hero-title" aria-label="Lovelace Brief">
          <span>love</span><span>lace</span><span>brief</span>
        </h1>
        <p className={styles.tagline}>Track everything.<br />Read what matters.</p>
      </div>
      <div className={styles.homeScreen} aria-hidden="true">
        <div className={styles.ghosts} />
        <Image className={styles.appIcon} src={`${assets}/icon.png`} width={1024} height={1024} alt="" unoptimized />
      </div>
      <div className={styles.phones}>
        <Image className={styles.back} src={`${assets}/briefing.png`} width={1206} height={2622}
          alt="Weekly Briefing on iPhone" unoptimized />
        <Image className={styles.front} src={`${assets}/today.png`} width={1206} height={2622}
          alt="Today in AI on iPhone" unoptimized preload />
      </div>
    </section>
  );
}

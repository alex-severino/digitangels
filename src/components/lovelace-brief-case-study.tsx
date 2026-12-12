import Image from "next/image";
import styles from "./lovelace-brief.module.css";

const asset = "/projects/lovelace-brief";
const screens = [
  {
    file: "today",
    title: "Today",
    summary: "See the releases and research that deserve your attention.",
    alt: "Today feed with prioritized stories and a Why it matters summary",
  },
  {
    file: "briefing",
    title: "Weekly Briefing",
    summary: "Review what changed and why it matters.",
    alt: "Weekly Briefing with a dated edition and selected developments",
  },
  {
    file: "horizon",
    title: "Strategic Horizon",
    summary: "Separate what you can use now from what is still emerging.",
    alt: "Strategic Horizon with Now, Next, and Future filters",
  },
  {
    file: "archive",
    title: "Archive",
    summary: "Search the coverage and save what you want to return to.",
    alt: "Archive with a search field and a Saved filter",
  },
];

export function LovelaceBriefCaseStudy() {
  return (
    <article className={styles.caseStudy}>
      <header className={styles.hero}>
        <div className={styles.heroText}>
          <p className={styles.kicker}>AI news &amp; research</p>
          <h1 aria-label="Lovelace Brief">
            <span>love</span><span>lace</span><span>brief</span>
          </h1>
          <p className={styles.tagline}>Track everything.<br />Read what matters.</p>
          <a className={styles.cta} href="https://artbritannia.com/lovelace-brief">
            Visit Lovelace Brief <span aria-hidden>↗</span>
          </a>
        </div>
        <div className={styles.heroArt}>
          <Image className={styles.heart} src={`${asset}/mark.svg`} width={869} height={764} alt="" unoptimized />
          <Image className={styles.phoneBack} src={`${asset}/briefing.png`} width={1206} height={2622}
            sizes="(max-width: 760px) 36vw, 23vw" alt="Weekly Briefing in the Lovelace Brief iOS app" unoptimized />
          <Image className={styles.phoneFront} src={`${asset}/today.png`} width={1206} height={2622}
            sizes="(max-width: 760px) 45vw, 25vw" alt="Today in AI in the Lovelace Brief iOS app" unoptimized />
        </div>
      </header>

      <section className={styles.intro} aria-labelledby="use-case">
        <div>
          <p className={styles.kicker}>The use case</p>
          <h2 id="use-case">What should we investigate next?</h2>
        </div>
        <div className={styles.prose}>
          <p>A product team sees a new agent framework, a model pricing update, and a paper in the same week. Each could matter for a different reason. The team needs the original evidence, the practical implication, and a way to keep the story for its next planning session.</p>
          <p>Lovelace Brief brings those steps together. Start on Today, read the short interpretation, open the source, and save what’s worth discussing. The weekly edition puts the individual developments back in context.</p>
          <p className={styles.platforms}><span>iOS in TestFlight</span><span>Android planned</span></p>
        </div>
      </section>

      <section className={styles.gallery} aria-labelledby="reading">
        <h2 id="reading">Four ways into the brief.</h2>
        <div className={styles.galleryGrid}>
          {screens.map((screen) => (
            <figure key={screen.file}>
              <div className={styles.device}>
                <Image src={`${asset}/${screen.file}.png`} width={1206} height={2622}
                  sizes="(max-width: 760px) 44vw, 22vw" alt={screen.alt} unoptimized />
              </div>
              <figcaption><strong>{screen.title}</strong>{screen.summary}</figcaption>
            </figure>
          ))}
        </div>
        <p className={styles.caption}>Native iOS screens with sample editorial content.</p>
      </section>

      <section className={styles.editorial} aria-labelledby="editorial-design">
        <div className={styles.editorialCopy}>
          <p className={styles.kicker}>The identity</p>
          <h2 id="editorial-design">A bright cover. A quiet reading room.</h2>
          <p>The angular heart, technical grid, and stacked wordmark give the briefing a recognisable cover. The story pages move to warm white, with editorial headlines and clearly labelled sources so the original reporting stays close at hand.</p>
        </div>
        <Image src={`${asset}/ipad-archive.png`} width={2064} height={2752}
          sizes="(max-width: 760px) 91vw, 46vw" alt="Lovelace Brief on iPad showing the searchable Archive beside the navigation rail" unoptimized />
      </section>

      <section className={styles.system} aria-labelledby="underneath">
        <div>
          <p className={styles.kicker}>Behind the brief</p>
          <h2 id="underneath">One story, one shared analysis.</h2>
        </div>
        <div className={styles.pipeline}>
          <div><h3>Collect</h3><p>Scheduled jobs pull from research and release feeds. Matching entries are combined while their source links are preserved.</p></div>
          <div><h3>Interpret</h3><p>The briefing separates the source’s description from AI analysis. Analysed stories can be reused across the feed and archive.</p></div>
          <div><h3>Control</h3><p>The server checks the owner’s cost and token limits before analysis runs. Readers can browse and save shared content.</p></div>
        </div>
      </section>
    </article>
  );
}

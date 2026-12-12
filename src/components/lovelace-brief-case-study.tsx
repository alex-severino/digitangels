import Image from "next/image";
import { LovelaceBriefHero } from "./lovelace-brief-hero";
import { LovelaceBriefMarkMotion } from "./lovelace-brief-mark-motion";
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
      <LovelaceBriefHero assets={asset} />

      <section className={styles.intro} aria-labelledby="use-case">
        <div>
          <p className={styles.kicker}>The use case</p>
          <h2 id="use-case">What should we investigate next?</h2>
        </div>
        <div className={styles.prose}>
          <p>A product team sees a new agent framework, a model pricing update, and a paper in the same week. Each could matter for a different reason. The team needs the original evidence, the practical implication, and a way to keep the story for its next planning session.</p>
          <p>Lovelace Brief brings those steps together. Start on Today, read the short interpretation, open the source, and save what’s worth discussing. The weekly edition puts the individual developments back in context.</p>
          <p className={styles.platforms}><span>iOS in TestFlight</span><span>Android planned</span></p>
          <a className={styles.cta} href="https://artbritannia.com/lovelace-brief">Visit Lovelace Brief <span aria-hidden>↗</span></a>
        </div>
      </section>

      <section className={styles.gallery} aria-labelledby="reading">
        <h2 id="reading">From today’s news to your archive.</h2>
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
        <p className={styles.caption}>iPhone screens with sample stories and the owner’s alerts control.</p>
      </section>

      <section className={styles.editorial} aria-labelledby="editorial-design">
        <div className={styles.editorialCopy}>
          <p className={styles.kicker}>The identity</p>
          <h2 id="editorial-design">A bright cover. A quiet reading room.</h2>
          <p>The stacked wordmark and pink grid carry the identity on the cover. Inside the app, the left-aligned lovelacebrief wordmark gives each screen a consistent starting point. Individual stories use warm-white cards, serif headlines, and a direct link to the source.</p>
        </div>
        <Image src={`${asset}/ipad-archive.png`} width={2064} height={2752}
          sizes="(max-width: 760px) 91vw, 46vw" alt="Lovelace Brief on iPad showing the searchable Archive beside the navigation rail" unoptimized />
      </section>

      <section className={styles.workflow} aria-labelledby="example">
        <div className={styles.workflowIntro}>
          <p className={styles.kicker}>A product team’s reading workflow</p>
          <h2 id="example">From an agent release to a test plan</h2>
          <p>A guide to agent workflows is easy to bookmark and forget. The brief gives a product team enough context to decide whether it warrants a closer look.</p>
        </div>
        <ol className={styles.steps}>
          <li><h3>Find the signal</h3><p>Today surfaces the guide with the source and a short explanation of why it matters. Open the original to see which patterns the authors actually tested.</p></li>
          <li><h3>Decide when to act</h3><p>Use Strategic Horizon to distinguish methods the team can try this sprint from ideas that still need more evidence.</p></li>
          <li><h3>Bring it to planning</h3><p>Save the article, pull it up in Archive, and use the weekly edition to check what else changed before choosing an experiment.</p></li>
        </ol>
      </section>

      <LovelaceBriefMarkMotion />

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

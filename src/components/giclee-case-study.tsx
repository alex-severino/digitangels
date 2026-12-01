import Link from "next/link";
import { BrandedProjectHero } from "@/components/project-hero";
import { GicleePreflightFilm } from "@/components/giclee-preflight-film";
import { gicleeClub } from "@/data/giclee-club";
import { gicleeHeroTheme } from "@/data/project-heroes";
import styles from "./giclee-case-study.module.css";

const FILE_CHECKER = "https://www.gicleeclub.com/ai-preflight";

const workflow = [
  {
    title: "Read the file",
    body: "The browser reads file structure and metadata, then calculates effective resolution from the actual pixels, print size and crop. The artwork stays on the artist’s device.",
  },
  {
    title: "Investigate the options",
    body: "With the artist’s consent, the agent receives selected file facts. It chooses tools to compare sizes, look up studio rules or flag export issues, then grounds its recommendations in the tool results.",
  },
  {
    title: "Hand off to the studio",
    body: "The artist can bring a PDF with the chosen size, resolution and findings to the studio. A printmaker reviews the original artwork and makes the final call on sharpness, colour and finish.",
  },
];

export function GicleeCaseStudy() {
  return (
    <article className={styles.caseStudy}>
      <BrandedProjectHero project={gicleeClub} theme={gicleeHeroTheme} />

      <section id="preflight" className={styles.engine}>
        <div className={styles.lead}>
          <h2>Before the ink</h2>
          <p>
            An artist has a file and a print in mind. They need to know how
            large it can go, what needs fixing and what a printmaker still needs
            to see. We designed preflight around those decisions. The file
            checker and PDF report are live. The agent is in private trial.
          </p>
        </div>

        <figure className={styles.preflightFilm}>
          <GicleePreflightFilm />
          <figcaption>How preflight works · illustrated workflow</figcaption>
        </figure>

        <ol className={styles.workflow}>
          {workflow.map(({ title, body }) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{body}</p>
            </li>
          ))}
        </ol>

        <aside className={styles.finding} aria-labelledby="giclee-example">
          <div className={styles.measurement}>
            <span><strong>128.3</strong> PPI</span>
            <p>2,400 × 3,000 pixels · cropped to fill A2</p>
          </div>
          <div className={styles.findingCopy}>
            <h3 id="giclee-example">Will this file work at A2?</h3>
            <p>
              In a trial with synthetic file data, the agent called five tools
              to investigate that question. It calculated the effective pixels
              per inch, checked the studio’s requirements and explored other
              print sizes. Each recommendation had to cite the result that
              supported it.
            </p>
            <a href={FILE_CHECKER} className={styles.textLink}>
              Try the live file checker <span aria-hidden="true">↗</span>
            </a>
          </div>
        </aside>

        <div className={styles.serviceNote}>
          <h3>Give artists something they can act on</h3>
          <p>
            A low resolution reading is useful when it comes with options. The
            checker shows how size and placement change the result. The agent
            can compare those paths, explain why a file was flagged or ask for
            a decision about cropping. The report gives the artist and the
            printmaker the same information to start from.
          </p>
        </div>
      </section>



      <nav className={styles.related} aria-label="More Giclée Club case studies">
        <p>More Giclée Club</p>
        <Link href="/projects/giclee-club-branding">
          <span>Brand and Product</span>
          <small>The identity from the print test sheet, and the website</small>
        </Link>
        <Link href="/projects/giclee-club-vivian">
          <span>Vivian AI</span>
          <small>The app’s art guide that cites its sources</small>
        </Link>
        <a href="https://www.gicleeclub.com" className={styles.textLink}>
          Visit the print house <span aria-hidden="true">↗</span>
        </a>
      </nav>
    </article>
  );
}

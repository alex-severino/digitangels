import { GicleePreflightFilm } from "@/components/giclee-preflight-film";
import styles from "./giclee-case-study.module.css";

const FILE_CHECKER = "https://www.gicleeclub.com/ai-preflight";

const workflow = [
  {
    title: "Read the file",
    body: "The browser reads the file type, pixel dimensions, colour mode, bit depth, embedded profile and detectable export issues such as layers or extra channels. The artwork stays on the device.",
  },
  {
    title: "Compare placements",
    body: "The same pixels print at different resolutions as the paper size changes. Fit preserves the whole image and measures the margins. Fill covers the paper and measures the crop. An exact fit requires matching proportions.",
  },
  {
    title: "Hand off to the studio",
    body: "The artist can download a PDF with the chosen size, resolution and findings or use the summary to start a studio enquiry. A printmaker reviews the original artwork and makes the final call on sharpness, colour and finish.",
  },
];

export function GicleePreflightSection() {
  return (
    <section id="preflight" className={`${styles.caseStudy} ${styles.engine}`} aria-labelledby="preflight-title">
      <div className={styles.lead}>
        <div>
          <p className={styles.sectionLabel}>The Preflight engine</p>
          <h2 id="preflight-title">Before the ink</h2>
        </div>
        <p>
          An artist has a file and a print in mind. They need to know how
          large it can go, what needs fixing and what a printmaker still needs
          to see. The live checker turns file measurements into a print plan
          and a PDF the artist can share with the studio.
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
          <p className={styles.sectionLabel}>Private trial · synthetic file data</p>
          <h3 id="giclee-example">Will this file work at A2?</h3>
          <p>
            With consent, the Preflight agent can investigate selected file facts.
            In this run it called five tools to calculate effective resolution,
            check the studio’s requirements and explore other print sizes.
            Each recommendation had to cite the result that supported it.
          </p>
          <a href={FILE_CHECKER} className={styles.textLink}>
            Try the live file checker <span aria-hidden="true">↗</span>
          </a>
        </div>
      </aside>

      <div className={styles.serviceNote}>
        <h3>Let the tool do the maths</h3>
        <p>
          Effective PPI is calculated from the actual pixels and their printed
          dimensions. Code gives the same answer every time and can show how a
          smaller size or a different crop changes the result. The model can
          investigate those options and explain the trade-offs. The file
          check and report work locally on their own.
        </p>
      </div>
    </section>
  );
}

import { GicleePreflightFilm } from "@/components/giclee-preflight-film";
import styles from "./giclee-case-study.module.css";

const FILE_CHECKER = "https://www.gicleeclub.com/ai-preflight";
const EVALUATION = "https://github.com/alex-severino/preflight-engine-research/blob/main/FINAL_REPORT.md";

const benchmark = [
  { value: "80/80", label: "print files routed correctly against a frozen reference" },
  { value: "0", label: "false findings across 62 planted defects" },
  { value: "1.9 ms", label: "median check, against 28.6 s for a studio specialist" },
  { value: "$0.035", label: "for the full live-AI run, 206 model requests" },
];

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
          <p className={styles.sectionLabel}>How it works</p>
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

      <section id="preflight-results" className={styles.benchmark} aria-labelledby="preflight-benchmark">
        <div className={styles.benchmarkLead}>
          <p className={styles.sectionLabel}>Evaluation results · Preflight Evaluation Lab</p>
          <h3 id="preflight-benchmark">Measured against a specialist</h3>
          <p>
            We froze 80 synthetic print files with 16 kinds of defect and ran the
            production engine, a live GPT-6 Luna hybrid and a blinded studio
            specialist on the same bytes. The engine found every planted defect.
            The specialist reached the same findings on all 20 unseen files and
            agreed with the studio&rsquo;s routing policy on 19. The model matched
            every decision and added guidance and questions, so the code decides
            and the model explains.
          </p>
          <a href={EVALUATION} className={styles.textLink}>
            Read the evaluation <span aria-hidden="true">↗</span>
          </a>
        </div>
        <dl className={styles.benchmarkStats}>
          {benchmark.map(({ value, label }) => (
            <div key={value}>
              <dt>{value}</dt>
              <dd>{label}</dd>
            </div>
          ))}
        </dl>
      </section>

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

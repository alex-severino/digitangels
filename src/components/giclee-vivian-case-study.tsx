import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { BrandedProjectHero } from "@/components/project-hero";
import { VivianTraceReplay } from "@/components/vivian-trace-replay";
import {
  capabilities,
  evaluationArms,
  evaluationCases,
  evaluationFigures,
  fixes,
  gicleeVivian,
  guardrails,
  hybridSteps,
  knowledge,
  limitations,
} from "@/data/giclee-vivian";
import { gicleeVivianTheme } from "@/data/project-heroes";
import { vivianTraces } from "@/data/vivian-traces";
import styles from "./giclee-vivian.module.css";

const observations = [
  { title: "Find the source", text: "Start at the candle and its reflection. Which catches your eye first? Then follow the light across to the white sleeve." },
  { title: "Trace the edge", text: "Look at the lit edge of the face against the dark room. Follow it down to where the shoulder begins to disappear." },
  { title: "See what the shadows hide", text: "Look for the skull beneath her hands and the red cloth falling from her lap. How does discovering those details change the mood?" },
];

export function GicleeVivianCaseStudy() {
  return (
    <article className={styles.caseStudy}>
      <BrandedProjectHero project={gicleeVivian} theme={gicleeVivianTheme} />

      <section id="replay" className={`${styles.section} ${styles.replaySection}`}>
        <div className={styles.lead}>
          <h2>Watch one turn</h2>
          <p>
            Three questions from Vivian’s evaluation, replayed from the recorded
            trace. Every search, score and quoted sentence below is what
            happened in that run. Open a numbered reference to read the sentence
            the paragraph rests on.
          </p>
        </div>
        <VivianTraceReplay traces={vivianTraces} />
        <p className={styles.caption}>Recorded on 30 November 2026 · gpt-5.4-mini · final evaluation run</p>
      </section>

      <section className={`${styles.section} ${styles.sources}`}>
        <div className={styles.lead}>
          <h2>Four sources, kept apart</h2>
          <p>
            General art knowledge and Giclée Club’s own information live in
            separate collections with separate tools, so Vivian always knows
            which kind of evidence she is holding. She decides which to call,
            whether to call several at once and when she has enough.
          </p>
        </div>
        <ul className={styles.knowledge}>
          {knowledge.map((source) => (
            <li key={source.name}>
              <h3>{source.name}</h3>
              <code>{source.tool}</code>
              <strong>{source.size}</strong>
              <p>{source.source}</p>
              <p className={styles.method}>{source.retrieval}</p>
            </li>
          ))}
        </ul>
        <div className={styles.hybrid}>
          <h3>How the studio search ranks a passage</h3>
          <ol>
            {hybridSteps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </div>
      </section>

      <section className={`${styles.section} ${styles.loop}`}>
        <div className={styles.lead}>
          <h2>A loop with limits</h2>
          <p>
            The model chooses its tools; the server keeps the turn bounded.
            Repeated or invalid calls are reported back, not run, and every turn
            records why it ended.
          </p>
        </div>
        <dl className={styles.guardrails}>
          {guardrails.map(({ value, label }) => (
            <div key={label}>
              <dt>{value}</dt>
              <dd>{label}</dd>
            </div>
          ))}
        </dl>
        <div className={styles.rule}>
          <h3>No sentence, no citation</h3>
          <p>
            Passages arrive with short handles such as P1 and P2, and Vivian
            cites a handle and a sentence number. A paragraph is either cited,
            with one to six references, or general, with none. If a cited
            sentence was not retrieved in that turn, the reply fails validation
            and gets one repair round. Studio facts have to come from the
            studio’s published pages: prices, delivery dates, guarantees and
            policies are never inferred.
          </p>
        </div>
      </section>

      <section className={`${styles.section} ${styles.evaluation}`}>
        <div className={styles.lead}>
          <h2>Measured, not assumed</h2>
          <p>
            A golden set of {evaluationCases} questions runs twice with the same
            pinned model: once with tools and once without, so the only
            difference is the evidence. Automated checks score facts, tool
            choice, retrieval and citations; latency and cost come from the
            trace.
          </p>
        </div>

        <div className={styles.arms}>
          {evaluationArms.map((arm) => (
            <div key={`${arm.label}-${arm.tools}`} className={arm.tools ? styles.withTools : undefined}>
              <p>
                <span>{arm.label}</span> {arm.tools ? "with tools" : "without tools"}
              </p>
              <ol aria-label={`${arm.passed} of ${evaluationCases} cases passed`}>
                {Array.from({ length: evaluationCases }, (_, i) => (
                  <li key={i} data-pass={i < arm.passed || undefined} style={{ "--i": i } as CSSProperties} />
                ))}
              </ol>
              <strong>
                {arm.passed}/{evaluationCases}
              </strong>
            </div>
          ))}
        </div>

        <table className={styles.capabilities}>
          <caption>Shipped version, cases passed by capability</caption>
          <thead>
            <tr>
              <th scope="col">Capability</th>
              <th scope="col">With tools</th>
              <th scope="col">Without</th>
            </tr>
          </thead>
          <tbody>
            {capabilities.map(({ name, tools, bare }) => (
              <tr key={name}>
                <th scope="row">{name}</th>
                <td style={{ "--v": tools[0] / tools[1] } as CSSProperties}>
                  {tools[0]}/{tools[1]}
                </td>
                <td style={{ "--v": bare[0] / bare[1] } as CSSProperties}>
                  {bare[0]}/{bare[1]}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <dl className={styles.figures}>
          {evaluationFigures.map(({ value, label }) => (
            <div key={label}>
              <dt>{value}</dt>
              <dd>{label}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className={`${styles.section} ${styles.fixesSection}`}>
        <div className={styles.lead}>
          <h2>What the evaluation caught</h2>
          <p>
            The first build passed 12 of 22. Each failure was traced to a cause
            and fixed in the system rather than the prompt alone, then measured
            again.
          </p>
        </div>
        <ol className={styles.fixes}>
          {fixes.map(({ found, fixed }) => (
            <li key={found}>
              <p><span>Found</span>{found}</p>
              <p><span>Fixed</span>{fixed}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className={`${styles.section} ${styles.update}`}>
        <div className={styles.lead}>
          <h2>New facts without retraining</h2>
          <p>
            A private test collection held eight genuine studio facts that are
            not published anywhere, plus synthetic records with random tokens.
            With retrieval, Vivian answered all eight correctly, cited them and
            kept their status. A record changed or removed in the collection
            changed or disappeared from her answers at once. Without retrieval,
            the same model never produced a private fact.
          </p>
        </div>
        <div className={styles.limits}>
          <h3>Known limits</h3>
          <ul>
            {limitations.map((limit) => (
              <li key={limit}>{limit}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`${styles.section} ${styles.painting}`}>
        <figure>
          <Image
            src="/projects/giclee-club-vivian/penitent-magdalen.jpg"
            width={919}
            height={1248}
            sizes="(max-width: 800px) 100vw, 40vw"
            alt="Georges de La Tour’s The Penitent Magdalen: a seated woman in a dark room, candlelight on her white sleeve, the skull in her lap and the mirror before her"
            unoptimized
          />
          <figcaption>
            Georges de La Tour, The Penitent Magdalen, ca. 1640.{" "}
            <a href="https://www.metmuseum.org/art/collection/search/436839">The Met, public domain ↗</a>
          </figcaption>
        </figure>
        <div className={styles.paintingCopy}>
          <h2>Look closer, then ask</h2>
          <p>
            The app’s Academy is an offline encyclopaedia of 89 entries. Its
            chiaroscuro lesson stops at one painting and asks three questions
            before opening Vivian with the painting as context.
          </p>
          <ol>
            {observations.map(({ title, text }) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
          <p className={styles.tribute}>
            Vivian is named after Vivian Maier, the photographer who saw what
            others passed by and never lived to see her work find its audience.
          </p>
        </div>
      </section>

      <nav className={styles.related} aria-label="More Giclée Club case studies">
        <p>More Giclée Club</p>
        <Link href="/projects/giclee-club-preflight">
          <span>AI Preflight Engine</span>
          <small>The agent that checks an artwork file before print</small>
        </Link>
        <Link href="/projects/giclee-club">
          <span>Brand and Product</span>
          <small>The identity from the print test sheet, and the website</small>
        </Link>
      </nav>
    </article>
  );
}

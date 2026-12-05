import { EvaluationChart, EvaluationLegend } from "@/components/vivian-evaluation-chart";
import {
  developmentRecallRescore,
  fittedRerankerAbstention,
  retrievalStrategies,
  retrievalStudy,
} from "@/data/vivian-retrieval-lab";
import styles from "./giclee-vivian.module.css";
import chart from "./vivian-evaluation.module.css";

const study = retrievalStudy;
const series = ["Development", "Held-out"] as const;
const score = (value: number) => value.toFixed(3);
const percent = (value: number) => `${Number((value * 100).toFixed(1))}%`;
const milliseconds = (value: number) => value.toLocaleString("en-GB", {
  maximumFractionDigits: value < 1 ? 2 : 0,
});

function metricRows(metric: keyof (typeof retrievalStrategies)[number]["heldOut"]) {
  return retrievalStrategies.map(({ label, development, heldOut }) => ({
    label,
    values: [development[metric], heldOut[metric]] as const,
  }));
}

export function VivianRetrievalLab() {
  return (
    <section id="retrieval-lab" className={`${styles.section} ${chart.lab}`} aria-labelledby="retrieval-lab-title">
      <div className={styles.lead}>
        <div>
          <p className={styles.eyebrow}>Completed experiment · December 2026</p>
          <h2 id="retrieval-lab-title">What earns a place in the answer?</h2>
        </div>
        <p>
          We froze the studio search index and ran six retrieval strategies against the
          same questions. The decision was whether a second ranking pass, or another
          model call to rewrite the query, returned enough better evidence to be worth
          the wait.
        </p>
      </div>

      <dl className={chart.studySize}>
        <div><dt>{study.passages}</dt><dd>frozen studio passages</dd></div>
        <div><dt>{study.developmentQuestions}</dt><dd>development questions</dd></div>
        <div><dt>{study.heldOutQuestions}</dt><dd>held-out questions</dd></div>
      </dl>

      <figure className={chart.figure}>
        <figcaption>
          <h3>Reranking found more of the evidence</h3>
          <p>
            On held-out questions, the cross-encoder lifted Recall@5 from 0.783 to 0.842
            and nDCG@5 from 0.868 to 0.881 compared with Vivian’s hybrid search. Both found
            the first relevant passage equally early on average (MRR@5 of 0.925).
          </p>
        </figcaption>
        <EvaluationLegend series={series} />
        <div className={chart.panels}>
          <EvaluationChart title="Recall@5" description="Share of labelled evidence found in the first five results." rows={metricRows("recall")} series={series} max={1} format={score} />
          <EvaluationChart title="nDCG@5" description="Rewards stronger evidence appearing earlier in the first five results." rows={metricRows("ndcg")} series={series} max={1} format={score} />
        </div>
        <p className={chart.note}>
          Ranking scores use reviewed labels and are measured before abstention, on {study.developmentAnswerable}
          {" "}answerable development questions and {study.heldOutAnswerable} answerable held-out questions.
        </p>
      </figure>

      <figure className={chart.figure}>
        <figcaption>
          <h3>Rewriting added latency</h3>
          <p>
            The rewrite stage changed {study.heldOutRewriteChanges} of {study.heldOutRewriteQueries} effective
            held-out queries across both repetitions. Rankings matched reranking alone, and p95 latency rose
            from 551 ms to 2.80 seconds.
          </p>
        </figcaption>
        <EvaluationLegend series={series} />
        <EvaluationChart title="p95 retrieval latency" description="Milliseconds per retrieval, including each arm’s search and model stages." rows={metricRows("p95Ms")} series={series} max={3000} format={milliseconds} />
        <p className={chart.note}>
          Two timing repetitions give 24 held-out observations per arm. Local reranker startup was included in the
          timings. Canonical RRF’s development latency comes from its correction run. The held-out calls cost an
          estimated ${study.heldOutEstimatedApiUsd.toFixed(6)} in API usage, excluding local compute.
        </p>
      </figure>

      <figure className={chart.figure}>
        <figcaption>
          <h3>A good match can still be refused</h3>
          <p>
            The cross-encoder ranked the right passage first for a question about placing an order without
            a shopping basket. The default cutoff still rejected it. For a question about renewable electricity,
            the studio’s solar-energy passage surfaced and both tested reranker cutoffs rejected it.
          </p>
        </figcaption>
        <EvaluationLegend series={series} />
        <div className={chart.panels}>
          <EvaluationChart title="Correct abstention" description="Unanswerable questions the retriever declined." rows={metricRows("correctAbstention")} series={series} max={1} format={percent} />
          <EvaluationChart title="False abstention" description="Answerable questions the retriever wrongly declined." rows={metricRows("falseAbstention")} series={series} max={1} format={percent} />
        </div>
        <p className={chart.note}>
          Bars show original cutoffs. With the reranker cutoff fitted on development and frozen at {study.threshold},
          false abstention fell to {percent(fittedRerankerAbstention.development.falseAbstention)} in development and
          {" "}{percent(fittedRerankerAbstention.heldOut.falseAbstention)} held-out. Both reranking arms still declined
          {" "}{percent(fittedRerankerAbstention.heldOut.correctAbstention)} of the two held-out negatives. One of those
          questions returned zero candidates, so the sample gives little evidence about calibration.
        </p>
      </figure>

      <div className={styles.editorialRow}>
        <h3>Keep the hybrid baseline</h3>
        <p>
          Vivian’s hybrid matched canonical RRF at five results on the held-out set. The cross-encoder found
          more evidence and introduced a cost in latency and answerable questions refused. With just twelve
          held-out questions and some shared templates, we kept hybrid in the app and left both the reranker
          and this rewriting setup in the lab.
        </p>
      </div>
    </section>
  );
}

export function VivianHumanReview() {
  return (
    <section id="human-review" className={`${styles.section} ${styles.review}`} aria-labelledby="human-review-title">
      <div className={styles.lead}>
        <h2 id="human-review-title">The labels changed the result</h2>
        <p>
          An AI-assisted draft gave us a starting point. A human reviewer went back to the source for all
          {" "}{study.reviewedQuestions} questions, reviewed their primary evidence and answerability, and resolved
          conflicting judgments before the held-out run.
        </p>
      </div>

      <ol className={styles.reviewSteps}>
        <li>
          <h3>Grade the evidence</h3>
          <p>
            A general introduction to sample packs was downgraded to partial relevance. Two passages about the
            Preflight investigation and its report were reinstated as primary evidence after the grades and
            answerability decisions were reconciled.
          </p>
        </li>
        <li>
          <h3>Look for what’s missing</h3>
          <p>
            A source-only AI audit checked the frozen passages against every question, independently of the
            rankings. The reviewer accepted {study.acceptedAdditions} suggested labels, including FineArt Pearl
            in a paper comparison. The audit’s other negative and control pairs were left with AI-assisted labels.
          </p>
        </li>
        <li>
          <h3>Freeze the test</h3>
          <p>
            The corpus, label set, model revision, code and thresholds were versioned before held-out retrieval.
            Both predeclared reranker cutoffs were scored as written. The run produced {study.heldOutObservations}
            {" "}observations across six strategies and two timing repetitions, using the same {study.heldOutQuestions} questions.
          </p>
        </li>
      </ol>

      <div className={styles.editorialRow}>
        <h3>Same search, different score</h3>
        <div>
          <p>
            We rescored the saved development rankings offline. Finding additional valid passages can lower
            recall by increasing how much evidence there is to find. With draft labels, hybrid led reranking on
            development Recall@5. The reviewed labels reversed that ordering without changing any returned passage.
          </p>
          <table className={chart.rescore}>
            <caption>Development Recall@5 on the same retrieved passages</caption>
            <thead><tr><th scope="col">Strategy</th><th scope="col">Draft</th><th scope="col">Reviewed</th></tr></thead>
            <tbody>
              {developmentRecallRescore.map(({ id, draft, reviewed }) => (
                <tr key={id}>
                  <th scope="row">{retrievalStrategies.find((strategy) => strategy.id === id)?.label}</th>
                  <td>{score(draft)}</td>
                  <td>{score(reviewed)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <details className={styles.disclosure}>
        <summary>Run integrity and the canonical RRF correction</summary>
        <p>
          The {study.baselineObservations} baseline observations were two runs per strategy per development
          question. The original canonical RRF code compared a BM25 score to a cosine cutoff for some candidates.
          The lab preserved the baseline and its source, separated the score fields and ran {study.correctionObservations}
          {" "}canonical observations again. All passage orders matched. The corrected run supplies the canonical
          abstention and timing results above. The versioned data, checksums and raw runs make that correction repeatable.
        </p>
      </details>
    </section>
  );
}

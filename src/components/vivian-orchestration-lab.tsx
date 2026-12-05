import { EvaluationChart, EvaluationLegend } from "@/components/vivian-evaluation-chart";
import { orchestrationApproaches, orchestrationStudy as study } from "@/data/vivian-orchestration-lab";
import styles from "./giclee-vivian.module.css";
import chart from "./vivian-evaluation.module.css";

const latencySeries = ["Median (p50)", "p95"] as const;
const latencyRows = orchestrationApproaches.map(({ label, latencyMs }) => ({ label, values: latencyMs }));

export function VivianOrchestrationLab() {
  return (
    <section id="orchestration-lab" className={`${styles.section} ${chart.lab}`} aria-labelledby="orchestration-lab-title">
      <div className={styles.lead}>
        <div>
          <p className={styles.eyebrow}>Project 3 · Completed experiment · December 2026</p>
          <h2 id="orchestration-lab-title">Agentic Orchestration Lab</h2>
        </div>
        <p>
          When is a second search worth the wait? Vivian already uses a bounded tool loop in the app.
          We tested four ways of deciding what to do next in a separate research engine, outside the live app.
        </p>
      </div>

      <dl className={chart.studySize}>
        <div><dt>{study.records}</dt><dd>frozen evidence records</dd></div>
        <div><dt>{study.reviewedQuestions}</dt><dd>reviewed questions</dd></div>
        <div><dt>{study.engineExecutions}</dt><dd>recorded engine runs</dd></div>
      </dl>

      <div className={styles.editorialRow}>
        <h3>Four ways to choose the next step</h3>
        <div>
          <p>
            Each approach used the same pinned answer model, BM25 search and citation checks on the same questions.
            The app’s Studio search combines lexical and semantic retrieval. This comparison tests orchestration
            within the lab’s lexical search setup.
          </p>
          <dl className={chart.approaches}>
            {orchestrationApproaches.map(({ label, title, description }) => (
              <div key={label}><dt>{title}</dt><dd>{description}</dd></div>
            ))}
          </dl>
        </div>
      </div>

      <div className={styles.editorialRow}>
        <h3>Follow a lead into the literature</h3>
        <div className={styles.prose}>
          <p>
            The prototype combined 93 Studio passages, 90 excerpts from five CC BY papers on computational
            reproducibility, and four synthetic project records. A literature brief carries source links, licence
            information and section locations, and identifies each excerpt as abstract or full text.
          </p>
          <p>
            A synthetic Project Cedar memo pointed to a paper on hidden state in notebooks and managing dependencies.
            In a development run, the agent found all three required evidence groups. On the repeat it found two,
            matching one-shot retrieval. The five-paper collection and synthetic project conflicts leave open how
            the prototype would handle disagreement across a wider literature.
          </p>
        </div>
      </div>

      <div className={styles.editorialRow}>
        <h3>Put the limits in code</h3>
        <p>
          The application enforces source permissions, validates tool inputs and rejects duplicate calls.
          Each run records its plan, retrieved passages, open gaps, usage and reason for stopping.
          Independent tools can run together. The engine merges results in request order and keeps usable evidence
          when another tool times out. An invalid citation or exhausted budget can end the run with a bounded refusal.
        </p>
      </div>

      <details className={styles.disclosure}>
        <summary>Run limits and optional verification</summary>
        <p>
          A run could execute up to six tool calls, three research rounds and five model requests, including
          answer generation and any retry. The engine enforced a 30-second deadline, a 1.5-second
          timeout per tool, one transient provider retry, and reservation ceilings of 100,000 tokens and US$0.08.
          Recovery and concurrency were exercised in synthetic tests. Live concurrency speedup was outside the benchmark.
        </p>
        <p>
          Semantic verification was off for all four approaches in the main comparison. Three separate audits of
          saved RAG answers found no issues to flag, and a fourth answer had no findings to audit. Flagging and
          abstention produced the same output on the applicable cases, leaving their relative usefulness open.
        </p>
      </details>

      <figure className={chart.figure}>
        <figcaption>
          <h3>Same strict score, different failures</h3>
          <p>
            Every approach passed five of eight on the frozen rubric. All four correctly named the Epson printer
            and ink, and the judge credited that requirement for the agent alone. Four assessments of answers
            with findings were invalid. Those errors leave relative answer quality unresolved.
          </p>
        </figcaption>
        <table className={chart.comparison}>
          <caption>Held-out quality measures</caption>
          <thead>
            <tr><th scope="col">Approach</th><th scope="col">Strict passes</th><th scope="col">Passage recall and coverage</th><th scope="col">False abstentions</th></tr>
          </thead>
          <tbody>
            {orchestrationApproaches.map(({ label, strictPasses, recallAndCoveragePercent, falseAbstentions }) => (
              <tr key={label}>
                <th scope="row">{label}</th>
                <td>{strictPasses}/{study.heldOutQuestions}</td>
                <td>{recallAndCoveragePercent.toFixed(1)}%</td>
                <td>{falseAbstentions}/{study.heldOutAnswerable}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className={chart.note}>
          A strict pass required the expected status, all rubric criteria and evidence groups, valid citations
          and judge-assessed support. Recall counts selected reference passages. Coverage counts required evidence
          groups reached. Both measures gave the same percentages here.
        </p>
        <p className={chart.note}>
          False abstentions include clarification on an answerable question. All four arms correctly abstained
          on the single negative question. Scorer errors cost three of those abstentions a strict pass.
        </p>
        <p className={chart.note}>
          The workflow fell back once on an invalid citation. Asked to define FAIR, hybrid missed the definition
          passage and its gap check overlooked the paper’s identifier in the passages it did retrieve.
        </p>
        <p className={chart.note}>
          One reviewer approved AI-proposed labels. The generator and judge shared a model family. The eight
          held-out questions came from four paired families and shared some source documents with development.
          Iterative discovery, ambiguity and conflict appeared only in development.
        </p>
      </figure>

      <figure className={chart.figure}>
        <figcaption>
          <h3>More model calls, a longer wait</h3>
          <p>
            The agent averaged three model requests to RAG’s one. Median latency rose from 1.58 to 3.53 seconds
            and estimated inference cost was 2.32 times as high. The deterministic workflow kept one model request
            and stayed close to RAG’s cost. Hybrid reduced model calls and cost relative to the agent, with more
            false abstentions.
          </p>
        </figcaption>
        <EvaluationLegend series={latencySeries} />
        <div className={chart.panels}>
          <EvaluationChart title="End-to-end engine latency" description="Milliseconds per held-out run." rows={latencyRows} series={latencySeries} max={6000} format={(value) => value.toLocaleString("en-GB")} />
          <table className={chart.comparison}>
            <caption>Mean tool and model use per held-out run</caption>
            <thead>
              <tr><th scope="col">Approach</th><th scope="col">Model calls</th><th scope="col">Tool calls</th><th scope="col">Inference cost (USD)</th></tr>
            </thead>
            <tbody>
              {orchestrationApproaches.map(({ label, modelCalls, toolCalls, meanEngineUsd }) => (
                <tr key={label}>
                  <th scope="row">{label}</th>
                  <td>{modelCalls.toFixed(2)}</td>
                  <td>{toolCalls.toFixed(2)}</td>
                  <td>${meanEngineUsd.toFixed(6)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={chart.note}>
          With eight timings per approach, p95 is the slowest observed run. Provider and network conditions can vary.
          Inference estimates use standard uncached rates for the engine and exclude the separate scorer and local compute.
        </p>
      </figure>

      <div className={styles.editorialRow}>
        <h3>Make the extra step earn its place</h3>
        <p>
          Keep Vivian’s deployed tool loop. Favour simple retrieval for straightforward lookup and investigate
          deterministic routing and calculation for explicit requests. Keep iterative research in the lab until
          a larger paired evaluation shows gains that justify the time and inference cost. First validate the
          scorer against independently reviewed answers and add unseen questions that require follow-up searches,
          clarification or handling conflicting evidence.
        </p>
      </div>
    </section>
  );
}

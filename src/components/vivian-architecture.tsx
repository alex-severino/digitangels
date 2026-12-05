import styles from "./giclee-vivian.module.css";

export function VivianArchitecture() {
  return (
    <section id="architecture" className={`${styles.section} ${styles.architecture}`} aria-labelledby="architecture-title">
      <div className={styles.lead}>
        <h2 id="architecture-title">Where each decision happens</h2>
        <p>
          Vivian’s app and the studio’s web checker share print conventions, including
          paper orientation and whole-pixel rounding. They have separate execution paths.
          Vivian can search the published Preflight guide and calculate from dimensions
          the artist supplies. File inspection runs in the browser.
        </p>
      </div>

      <figure className={styles.system}>
        <figcaption className={styles.eyebrow}>Product architecture and evaluation</figcaption>
        <div className={styles.systemLanes}>
          <section className={styles.lane} aria-labelledby="vivian-lane">
            <h3 id="vivian-lane">Vivian <span>iOS app</span></h3>
            <ol className={styles.flow}>
              <li><strong>Conversation</strong><p>Question, recent turns and optional Academy artwork context.</p></li>
              <li><strong>Hosted agent</strong><p>A single OpenAI model chooses tools and reviews their results within a server-enforced turn budget. Hosted replies require a tester access code.</p></li>
              <li>
                <strong>Tool calls</strong>
                <dl className={styles.toolPaths}>
                  <div><dt>Print calculator</dt><dd>Maximum print size and effective PPI from supplied dimensions.</dd></div>
                  <div><dt>Studio</dt><dd>Cosine similarity and BM25 fused over published passages.</dd></div>
                  <div><dt>Academy</dt><dd>Semantic search of art terms and museum notes.</dd></div>
                  <div><dt>Gallery</dt><dd>Lexical search of the artwork catalogue.</dd></div>
                </dl>
              </li>
              <li><strong>Evidence checked, reply returned</strong><p>Current-turn references are resolved to sentences and original sources. Logs capture tool use, latency, token usage and how the turn ended.</p></li>
            </ol>
          </section>

          <section className={styles.lane} aria-labelledby="preflight-lane">
            <h3 id="preflight-lane">Preflight <span>Studio website</span></h3>
            <ol className={styles.flow}>
              <li><strong>Artwork and print intent</strong><p>The artist chooses a local file, size and placement.</p></li>
              <li>
                <strong>Inspection and geometry in the browser</strong>
                <p>Reads file metadata, computes fit or fill and checks the studio’s export rules.</p>
                <div className={styles.trialPath}>
                  <p className={styles.eyebrow}>Optional private trial</p>
                  <p>
                    With consent, selected metadata and print intent can go to a separate investigation agent.
                    It calls Preflight tools and returns findings for the report.
                  </p>
                </div>
              </li>
              <li><strong>Report and studio review</strong><p>The artist can download a PDF or start an enquiry. The studio reviews the original and approves the print.</p></li>
            </ol>
          </section>
        </div>
        <div className={styles.labPath}>
          <p className={styles.eyebrow}>Separate evaluation</p>
          <p>
            The answer benchmark replays app turns. The <a href="#retrieval-lab">Retrieval Lab</a> evaluates
            rankings and abstention on a frozen copy of the studio index, outside the app’s request path.
          </p>
        </div>
        <section className={`${styles.labPath} ${styles.lane}`} aria-labelledby="orchestration-lab-lane">
          <h3 id="orchestration-lab-lane"><a href="#orchestration-lab">Agentic Orchestration Lab</a> <span>Isolated experiment</span></h3>
          <ol className={`${styles.flow} ${styles.labFlow}`}>
            <li>
              <strong>Question and permissions</strong>
              <p>The consumer sets which sources and tools are allowed. The lab runs one of four research approaches.</p>
            </li>
            <li>
              <strong>Research within a budget</strong>
              <p>Typed tools search the permitted passages or calculate from supplied inputs. Results update the evidence and its provenance. Iterative strategies can search again from that state.</p>
            </li>
            <li>
              <strong>Cited answer and trace</strong>
              <p>The engine checks citations and logs usage and stop reasons. Adapters format the response. Claim verification is optional and rubric scoring runs separately.</p>
            </li>
          </ol>
        </section>
      </figure>
    </section>
  );
}

export function VivianRetrieval() {
  return (
    <section id="retrieval" className={`${styles.section} ${styles.retrieval}`} aria-labelledby="retrieval-title">
      <div className={styles.lead}>
        <h2 id="retrieval-title">Find the words that matter</h2>
        <p>
          Retrieval-augmented generation gives the model relevant passages to work from before it writes.
          Someone asking about their first print may use very different words from the studio’s guide.
          Someone asking about a named paper or a resolution target often needs an exact match.
        </p>
      </div>

      <figure className={styles.searchExample}>
        <figcaption className={styles.eyebrow}>Two signals in studio search</figcaption>
        <div>
          <h3>Match the meaning</h3>
          <ul><li>Does the studio use renewable electricity?</li><li>How do you power your printers?</li></ul>
          <p><span aria-hidden="true">↓</span> A studio passage about solar energy in the frozen index</p>
        </div>
        <div>
          <h3>Match the terms</h3>
          <ul><li>Hahnemühle Photo Rag</li><li>A2 at 300 PPI</li></ul>
          <p><span aria-hidden="true">↓</span> Paper specifications and exact print requirements</p>
        </div>
      </figure>

      <div className={styles.editorialRow}>
        <h3>Index the document’s structure</h3>
        <p>
          The studio index starts with published pages. Ingestion removes interface copy and duplicates,
          keeps headings with their text, and breaks long sections at paragraph boundaries. A preparation rule
          can stay with its exception. Each passage
          keeps a stable ID, source URL and content version. The index stores precomputed OpenAI
          <code> text-embedding-3-small</code> vectors at 256 dimensions. A corpus hash guards against
          searching with an index built from different text. Refreshing the source pages
          and rebuilding the index is an explicit step.
        </p>
      </div>

      <details className={styles.disclosure}>
        <summary>How Vivian’s studio search ranks a passage</summary>
        <ol>
          <li>Remove the studio name from the semantic query so specific text can outrank generic studio pages. Embed that query and rank passages by cosine similarity.</li>
          <li>Keep up to 20 semantic candidates at the default 0.30 cutoff. Admit up to three of the strongest BM25 matches, including matches below that cutoff, so exact terms have a route in.</li>
          <li>Apply Vivian’s rank-fusion rule to the admitted pool and send the top eight passages to the model. Each keeps its source and an addressable sentence reference.</li>
        </ol>
        <p>
          The production rule uses positions in the admitted list, including appended lexical matches.
          The lab’s canonical Reciprocal Rank Fusion arm combines independent ranks on a wider union of
          semantic and lexical candidates. This comparison changes both candidate admission and fusion.
        </p>
      </details>
    </section>
  );
}

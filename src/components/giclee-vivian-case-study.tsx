import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { PhoneShot } from "@/components/giclee-app-phone";
import { GicleePreflightSection } from "@/components/giclee-preflight-section";
import { BrandedProjectHero } from "@/components/project-hero";
import { VivianArchitecture, VivianRetrieval } from "@/components/vivian-architecture";
import { VivianOrchestrationLab } from "@/components/vivian-orchestration-lab";
import { VivianHumanReview, VivianRetrievalLab } from "@/components/vivian-retrieval-lab";
import { VivianTraceReplay } from "@/components/vivian-trace-replay";
import { appShots } from "@/data/giclee-app";
import { evaluationArms, evaluationCases, gicleeVivian, guardrails } from "@/data/giclee-vivian";
import { gicleeVivianTheme } from "@/data/project-heroes";
import { vivianTraces } from "@/data/vivian-traces";
import styles from "./giclee-vivian.module.css";

const sections = [
  { id: "vivian-ai", label: "01 Vivian AI" },
  { id: "preflight-engine", label: "02 Preflight Engine" },
  { id: "mcp", label: "03 MCP" },
  { id: "decisions", label: "Product decisions" },
];

const chapters = {
  vivian: {
    id: "vivian-ai",
    number: "01",
    title: "Vivian AI",
    summary: "An art and printing guide in the Giclée Club app. She answers from the studio’s published guidance, calculates print sizes with tools and cites every claim.",
    parts: [["Product experience", "#experience"], ["Architecture", "#architecture"], ["Retrieval Lab", "#retrieval-lab"], ["Orchestration Lab", "#orchestration-lab"]],
  },
  preflight: {
    id: "preflight-engine",
    number: "02",
    title: "Preflight Engine",
    summary: "A product of its own: the file checker on gicleeclub.com. Deterministic code reads the artwork in the browser and routes it, and a live benchmark measured it against a studio specialist.",
    parts: [["How it works", "#preflight"], ["Evaluation results", "#preflight-results"], ["Agent investigation", "#giclee-example"]],
  },
  mcp: {
    id: "mcp",
    number: "03",
    title: "MCP",
    summary: "A Model Context Protocol server that brings the gallery, print calculations and the file inspector to other assistants, such as Claude and ChatGPT.",
    parts: [["Desktop transport", "#mcp-desktop"], ["Streamable HTTP", "#mcp-http"], ["Distribution", "#mcp-distribution"]],
  },
} as const;

function Chapter({ id, number, title, summary, parts }: (typeof chapters)[keyof typeof chapters]) {
  return (
    <header id={id} className={styles.chapter}>
      <p className={styles.chapterNumber}>Chapter {number} <span>/ 03</span></p>
      <h2 className={styles.chapterTitle}>{title}</h2>
      <div className={styles.chapterBody}>
        <p>{summary}</p>
        <ul>{parts.map(([label, href]) => <li key={label}><a href={href}>{label}</a></li>)}</ul>
      </div>
    </header>
  );
}

function VivianExperience() {
  return (
    <section id="experience" className={styles.section} aria-labelledby="experience-title">
      <div className={styles.lead}>
        <h2 id="experience-title">Ask, check, decide</h2>
        <p>
          Start with the question in the app. Vivian can compare paper specifications,
          find the studio’s preparation guidance or work out a print size from known
          dimensions. For a file-level check, open Preflight on the web. The artist
          chooses the size and placement and can take the PDF to the studio.
        </p>
      </div>

      <div className={styles.appGallery}>
        <p className={styles.eyebrow}>Giclée Club iOS app</p>
        <div className={styles.screens}>
          <PhoneShot
            shot={{ ...appShots.vivian, src: "/projects/giclee-club-vivian/vivian-welcome.png" }}
            caption="Start with a question"
          />
          <PhoneShot
            shot={{ ...appShots.reply, src: "/projects/giclee-club-vivian/vivian-reply.png" }}
            caption="Read the answer and its sources"
          />
          <PhoneShot
            shot={{
              ...appShots.lesson,
              src: "/projects/giclee-club-vivian/vivian-painting.png",
              alt: "Vivian looking at The Child’s Bath by Mary Cassatt, with questions about the viewpoint and the stripes.",
            }}
            caption="Ask about a painting in the gallery"
          />
        </div>
        <p className={styles.galleryNote}>
          The Academy can be browsed offline. Hosted Vivian replies use a tester access
          code. The browser checker and PDF are available on the studio website.
        </p>
      </div>

      <div id="replay" className={styles.replaySection}>
        <div className={styles.lead}>
          <h3>Watch one turn</h3>
          <p>
            Replay three recorded questions from Vivian’s answer evaluation. See the
            search, the calculation and the text that came back. Open a numbered
            reference to read the sentence it points to.
          </p>
        </div>
        <VivianTraceReplay traces={vivianTraces} />
        <p className={styles.caption}>Recorded answer evaluation · 30 November 2026 · GPT-5.4 mini</p>
      </div>

      <div className={styles.painting}>
        <figure>
          <Image
            src="/projects/giclee-club-vivian/penitent-magdalen.jpg"
            width={919}
            height={1248}
            sizes="(max-width: 700px) 86vw, 28vw"
            alt="A seated woman in a dark room, candlelight on her white sleeve, a skull in her lap and a mirror in front of her"
            unoptimized
          />
          <figcaption>
            Georges de La Tour, <i>The Penitent Magdalen</i>, ca. 1640.{" "}
            <a href="https://www.metmuseum.org/art/collection/search/436839">The Met, public domain ↗</a>
          </figcaption>
        </figure>
        <div className={styles.paintingCopy}>
          <h3>Look closer, then ask</h3>
          <p>
            In the Academy’s chiaroscuro lesson, we pause on one painting.
            Follow the candlelight to the white sleeve, trace the face against
            the shadows, then look for the skull beneath her hands. The lesson
            opens Vivian with the painting already in context.
          </p>
          <p className={styles.tribute}>
            Vivian is named for Vivian Maier, the photographer who noticed what
            others passed by.
          </p>
        </div>
      </div>
    </section>
  );
}

function VivianOrchestration() {
  return (
    <section id="orchestration" className={`${styles.section} ${styles.loop}`} aria-labelledby="orchestration-title">
      <div className={styles.lead}>
        <div>
          <p className={styles.eyebrow}>Implemented orchestration</p>
          <h2 id="orchestration-title">One agent, bounded turns</h2>
        </div>
        <p>
          The model plans its next action from the recent conversation and this turn’s
          evidence. It can call independent tools together, refine a search when a result
          is too broad, or stop once it has enough. The server tracks the calls, evidence,
          elapsed time and usage. It rejects duplicate or invalid requests and returns
          an error to the model so it can recover within the budget.
        </p>
      </div>
      <dl className={styles.guardrails}>
        {guardrails.map(({ value, label }) => (
          <div key={label}><dt>{value}</dt><dd>{label}</dd></div>
        ))}
      </dl>
      <div className={styles.editorialRow}>
        <h3>From a reference to a claim</h3>
        <p>
          A cited paragraph points to one or more numbered sentences collected in the
          current turn. The server checks those references and offers one repair when
          validation fails. This establishes where the cited text came from. In a manual
          answer review, the named printers had valid citations and the added claim that
          the published list was complete went beyond them. That gap calls for verification
          at the level of individual claims.
        </p>
      </div>
      <details className={styles.disclosure}>
        <summary>Earlier end-to-end answer evaluation</summary>
        <p>
          We ran the same {evaluationCases} answer cases with the same pinned model, with
          tools enabled and disabled. Automated checks covered the answer, tool use and
          citations. Failures led to short citation handles, one repair round and an
          orientation fix in the calculator.
        </p>
        <div className={styles.arms}>
          {evaluationArms.map(({ label, tools, passed }) => (
            <div key={`${label}-${tools}`} className={tools ? styles.withTools : undefined}>
              <p><span>{label}</span> {tools ? "with tools" : "without tools"}</p>
              <ol aria-hidden="true">
                {Array.from({ length: evaluationCases }, (_, index) => (
                  <li key={index} data-pass={index < passed || undefined} style={{ "--i": index } as CSSProperties} />
                ))}
              </ol>
              <strong aria-label={`${passed} of ${evaluationCases} cases passed`}>{passed}/{evaluationCases}</strong>
            </div>
          ))}
        </div>
        <p>
          In the revised tools-on run, all 21 cited answers used references retrieved
          in that turn. Median answer time was 3.2 seconds and mean estimated API cost
          was $0.0022 per answer.
        </p>
        <p>
          The later gallery-tool run passed 24 of 25 automated cases with tools, including
          all three gallery questions. Its remaining miss called the calculator with
          invented dimensions. Runs are single observations per case and configuration.
          The separately reviewed Retrieval Lab scores search results before generation.
        </p>
      </details>
    </section>
  );
}

function VivianInteroperability() {
  return (
    <section id="interoperability" className={`${styles.section} ${styles.interoperability}`} aria-labelledby="mcp-title">
      <div className={styles.lead}>
        <h2 id="mcp-title">Bring the tools to other assistants</h2>
        <p>
          A separate Model Context Protocol (MCP) implementation lets an assistant call
          the underlying tools directly. In a client test, the gallery returned Hokusai’s
          <i> Great Wave</i> with its museum source. Given 4,961 × 7,016 pixels separately,
          the print tools returned an A2 fit at 300 PPI.
        </p>
      </div>

      <div className={styles.interopModes}>
        <div>
          <h3 id="mcp-desktop">Desktop transport</h3>
          <p>
            The local server uses standard input and output. An MCP client test exercised
            gallery search, print calculations and the local TIFF inspector. Studio and
            Academy retrieval use the existing indexes and require an embedding-provider
            key configured by the operator. The TIFF stays on the computer.
          </p>
        </div>
        <div>
          <h3 id="mcp-http">Streamable HTTP prototype</h3>
          <p>
            A local HTTP test exercised the smaller server with gallery search and artwork
            lookup, print-size tools and studio requirements. It serves a versioned snapshot
            of the engines. Artwork inspection and embedding-backed search stay on the desktop.
          </p>
        </div>
      </div>

      <div className={styles.editorialRow}>
        <h3 id="mcp-distribution">Proposed distribution</h3>
        <p>
          Claude and ChatGPT could offer the same specialist capabilities inside a conversation.
          Wider distribution would need client-specific validation, user authentication and
          entitlements for paid retrieval or restricted knowledge. The HTTP prototype’s limited
          tool set currently runs without application-level sign-in.
        </p>
      </div>
    </section>
  );
}

export function GicleeVivianCaseStudy() {
  return (
    <article className={styles.caseStudy}>
      <BrandedProjectHero project={gicleeVivian} theme={gicleeVivianTheme} />

      <nav className={styles.contents} aria-label="In this case study">
        <ul>
          {sections.map(({ id, label }) => <li key={id}><a href={`#${id}`}>{label}</a></li>)}
        </ul>
      </nav>

      <section id="challenge" className={`${styles.section} ${styles.challenge}`} aria-labelledby="challenge-title">
        <div className={styles.lead}>
          <h2 id="challenge-title">A print starts with decisions</h2>
          <div className={styles.prose}>
            <p>
              Can this image go to A2? Will the paper crop the edges? Which colour
              profile should I embed? Artists have to make those choices alongside
              paper, export settings and the studio’s proofing process. The answers
              are often spread across an image editor, a preparation guide and an enquiry.
            </p>
            <p>
              A general chatbot can give a plausible rule of thumb. The artist still
              needs the actual pixel dimensions, the studio’s published requirements
              and a printmaker’s eye on the finished result. We built three connected
              products to bring those pieces into the same decision: Vivian, the
              Preflight engine and an MCP server for other assistants.
            </p>
          </div>
        </div>

        <figure className={styles.walkthrough}>
          <figcaption>
            <h3>Illustrative walkthrough</h3>
            <p>One print request connects three experiments that ran separately.</p>
          </figcaption>
          <p className={styles.walkthroughRequest}>
            “At 300 PPI, how large can I print a 4,800 × 6,000 pixel file, and what file format does the studio require?”
          </p>
          <ol className={styles.walkthroughSteps} role="list">
            <li>
              <h4>Orchestration</h4>
              <p>Use a fixed route when the inputs are clear. Run the calculator and studio search in parallel.</p>
            </li>
            <li>
              <h4>Retrieval</h4>
              <p>Find the published format rule and any conditions. A wider search can recover evidence at the cost of noisier results.</p>
            </li>
            <li>
              <h4>Answer</h4>
              <p>Use the calculation for the size (16 × 20 inches) and cite the studio passage for the file format.</p>
            </li>
            <li>
              <h4>Verification</h4>
              <p>Check each claim against its own evidence. Dropping an unsupported sentence can also remove a supported fact.</p>
            </li>
          </ol>
        </figure>
        <ul className={styles.walkthroughLinks} role="list">
          <li>
            <a href="/projects/giclee-club-vivian/vivian-technical-maps.pdf" download>
              Download the technical maps (PDF)
            </a>
          </li>
          <li>
            <a href="https://github.com/alex-severino/vivian-ai-research">View the research on GitHub</a>
          </li>
        </ul>
      </section>

      <Chapter {...chapters.vivian} />
      <VivianExperience />
      <VivianArchitecture />
      <VivianRetrieval />
      <VivianRetrievalLab />
      <VivianHumanReview />
      <VivianOrchestration />
      <VivianOrchestrationLab />

      <Chapter {...chapters.preflight} />
      <GicleePreflightSection />

      <Chapter {...chapters.mcp} />
      <VivianInteroperability />

      <section id="decisions" className={`${styles.section} ${styles.decisions}`} aria-labelledby="decisions-title">
        <div className={styles.lead}>
          <h2 id="decisions-title">Keep the artist in the decision</h2>
          <p>
            The product works when the artist can see what the file supports, what the
            studio can confirm and what they still need to decide. We set the boundaries
            around those responsibilities.
          </p>
        </div>
        <div className={styles.editorialRow}>
          <h3>Make reliability a design choice</h3>
          <p>
            A model can help an artist express a goal. Deterministic code measures
            resolution and crop, keeps the artwork on the device and lets the studio
            receive a report even when AI is unavailable. The printmaker owns approval.
          </p>
        </div>
        <div className={styles.editorialRow}>
          <h3>Require evidence for the added step</h3>
          <p>
            The reviewed benchmark made the reranker’s gains visible and showed their
            latency and refusal cost. A passage about the right paper can still lack
            the requested price. Improving that judgment needs evidence about what a
            passage establishes, with human review of the labels used to measure it.
          </p>
        </div>
        <div className={styles.editorialRow}>
          <h3>Scale the tools where they help</h3>
          <p>
            Precompute the studio index, cap paid calls and make the same calculations
            available through a standard interface. That creates room for more clients
            and knowledge without requiring every request to use a longer agent loop or
            send artwork to a server.
          </p>
        </div>
      </section>

      <nav className={styles.related} aria-label="More Giclée Club case studies">
        <p>More Giclée Club</p>
        <Link href="/projects/giclee-club">
          <span>Brand and Product</span>
          <small>The identity from the print test sheet, and the website</small>
        </Link>
        <a href="https://www.gicleeclub.com">
          <span>Visit the studio ↗</span>
          <small>Fine art printing at Giclée Club</small>
        </a>
      </nav>
    </article>
  );
}

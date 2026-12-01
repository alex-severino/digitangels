"use client";

import { Fragment, useEffect, useRef, useState, type CSSProperties } from "react";
import type { VivianStep, VivianTrace } from "@/data/giclee-vivian";
import styles from "./giclee-vivian.module.css";

const STEP_MS = 650;

function formatArgs(args: Record<string, string | number>) {
  if (typeof args.query === "string") return `“${args.query}”`;
  const parts: string[] = [];
  if (args.width_px && args.height_px) parts.push(`${args.width_px} × ${args.height_px} px`);
  if (args.ppi) parts.push(`${args.ppi} PPI`);
  return parts.join(", ");
}

function Step({ step }: { step: VivianStep }) {
  switch (step.kind) {
    case "model":
      return (
        <>
          <p className={styles.stepHead}>
            <span>Model call {step.call}</span>
            <span>{(step.latencyMs / 1000).toFixed(2)} s</span>
          </p>
          <p>{step.requested.length ? `Asks for ${step.requested.join(" and ")}` : "Writes the answer from the evidence"}</p>
        </>
      );
    case "tool":
      return (
        <>
          <p className={styles.stepHead}>
            <span>{step.tool}</span>
            <span>{step.status}</span>
          </p>
          <p className={styles.query}>{formatArgs(step.args)}</p>
        </>
      );
    case "retrieval":
      return (
        <>
          <p className={styles.stepHead}>
            <span>{step.collection === "studio" ? "Studio" : "Academy"} passages</span>
            <span>{step.latencyMs} ms</span>
          </p>
          <ol className={styles.matches}>
            {step.matches.map((match) => (
              <li key={match.ref} className={match.cited ? styles.cited : undefined}>
                <span className={styles.ref}>{match.ref}</span>
                <span className={styles.matchTitle}>{match.title}</span>
                <span className={styles.score} style={{ "--s": match.similarity } as CSSProperties}>
                  {match.similarity.toFixed(2)}
                </span>
              </li>
            ))}
          </ol>
          {step.more ? <p className={styles.more}>+ {step.more} more passages returned</p> : null}
        </>
      );
    case "calculation":
      return (
        <>
          <p className={styles.stepHead}>
            <span>Calculation {step.ref}</span>
            <span>deterministic</span>
          </p>
          <p>{step.sentence}</p>
        </>
      );
    case "invalid":
      return (
        <>
          <p className={styles.stepHead}>
            <span>Answer rejected</span>
            <span>validation</span>
          </p>
          <p>{step.rule[0].toUpperCase() + step.rule.slice(1)}. The limit is six.</p>
        </>
      );
    case "repair":
      return (
        <>
          <p className={styles.stepHead}>
            <span>Repair round</span>
            <span>no tools</span>
          </p>
          <p>Rewritten with the exact validation error, then checked again.</p>
        </>
      );
  }
}

/**
 * Replays recorded Vivian turns step by step: model calls, tool calls,
 * ranked passages and the cited answer, with the same model's answer
 * without tools for comparison.
 */
export function VivianTraceReplay({ traces }: { traces: VivianTrace[] }) {
  const [active, setActive] = useState(0);
  const [shown, setShown] = useState(0);
  const [run, setRun] = useState(0);
  const [open, setOpen] = useState<number | null>(null);
  const [bare, setBare] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const trace = traces[active];
  const total = trace.steps.length + 1;
  const done = shown >= total;

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    // With reduced motion the stylesheet shows every step at once.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer = 0;
    let started = false;
    const tick = () => {
      setShown((count) => {
        if (count + 1 < total) timer = window.setTimeout(tick, STEP_MS);
        return count + 1;
      });
    };
    const io = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting && !started) {
        started = true;
        timer = window.setTimeout(tick, 300);
      }
    }, { threshold: 0.25 });
    io.observe(root);
    return () => {
      io.disconnect();
      window.clearTimeout(timer);
    };
  }, [active, run, total]);

  const choose = (index: number) => {
    setActive(index);
    setShown(0);
    setOpen(null);
    setBare(false);
    setRun((n) => n + 1);
  };

  const { end } = trace;
  let count = 0;
  const paragraphs = trace.paragraphs.map((paragraph) => ({
    ...paragraph,
    citations: paragraph.citations.map((citation) => ({ ...citation, n: ++count })),
  }));

  return (
    <div ref={rootRef} className={styles.replay}>
      <div className={styles.tabs} role="tablist" aria-label="Recorded questions">
        {traces.map((t, index) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={index === active}
            onClick={() => choose(index)}
          >
            {t.label}
          </button>
        ))}
        <button type="button" className={styles.again} onClick={() => choose(active)}>
          Replay ↺
        </button>
      </div>

      <p className={styles.question}>{trace.question}</p>

      <div className={styles.panes}>
        <ol className={styles.steps} aria-label="What Vivian did">
          {trace.steps.map((step, index) => (
            <li key={`${run}-${index}`} className={`${styles.step} ${styles[step.kind]}`} data-shown={index < shown || undefined}>
              <Step step={step} />
            </li>
          ))}
        </ol>

        <div className={styles.answer} data-shown={done || undefined} aria-live="polite">
          <p className={styles.answerLabel}>Vivian</p>
          {paragraphs.map((paragraph, p) => (
            <Fragment key={p}>
              <p>
                {paragraph.text}{" "}
                {paragraph.citations.length ? (
                  paragraph.citations.map(({ n, title }) => (
                    <button
                      key={n}
                      type="button"
                      className={styles.cite}
                      aria-expanded={open === n}
                      aria-label={`Source ${n}: ${title}`}
                      onClick={() => setOpen(open === n ? null : n)}
                    >
                      {n}
                    </button>
                  ))
                ) : (
                  <span className={styles.general}>general, no citation</span>
                )}
              </p>
              {paragraph.citations.map(({ n, title, excerpt }) =>
                open === n ? (
                  <blockquote key={n} className={styles.excerpt}>
                    <cite>{title}</cite>
                    <p>{excerpt}</p>
                  </blockquote>
                ) : null,
              )}
            </Fragment>
          ))}

          <dl className={styles.stats}>
            <div><dt>Model calls</dt><dd>{end.modelCalls}</dd></div>
            <div><dt>Tool calls</dt><dd>{end.toolCalls}</dd></div>
            <div><dt>Repairs</dt><dd>{end.repairs}</dd></div>
            <div><dt>Time</dt><dd>{(end.latencyMs / 1000).toFixed(1)} s</dd></div>
            <div><dt>Tokens</dt><dd>{(end.inputTokens + end.outputTokens).toLocaleString("en-GB")}</dd></div>
            <div><dt>Cost</dt><dd>${end.costUsd.toFixed(4)}</dd></div>
          </dl>

          <button type="button" className={styles.bareToggle} aria-expanded={bare} onClick={() => setBare(!bare)}>
            {bare ? "Hide" : "Show"} the same model without tools
          </button>
          {bare ? (
            <div className={styles.bare}>
              <p>{trace.withoutTools.answer}</p>
              <p className={styles.verdict}>
                {trace.withoutTools.passed ? "Passed the automated checks" : "Failed the automated checks"}
              </p>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}

"use client";

import { useState, type CSSProperties } from "react";
import { Mark } from "@/components/giclee-app-burst";
import { Phone } from "@/components/giclee-app-phone";
import {
  appShots,
  discoveries,
  journey,
  journeyPersona,
  journeyScores,
  personas,
  workById,
  type JourneyAnswers,
  type PersonaId,
} from "@/data/giclee-app";
import styles from "./giclee-app.module.css";

/*
 * Discovery, playable. The questions, weights, scoring and tie-break are the
 * app's (journey.ts); the screen is rebuilt in HTML inside the frame so it
 * can answer back. The panel beside it shows the arithmetic the app hides.
 */

const MAX = 6;
const optionBars = ["#ca89ea", "#ffb1e0", "#05b470", "#fe5581"];

/** Where each painting sits on the Pick a wall screenshot, in its 402 × 874 space. */
const wallCrops: Record<string, number> = { portrait: 24, lilies: 148, wave: 272 };

function WallThumb({ option }: { option: string }) {
  const x = wallCrops[option];
  return (
    <span className={styles.wallThumb} aria-hidden="true">
      {/* eslint-disable-next-line @next/next/no-img-element -- cropped from the original screenshot */}
      <img
        src={appShots.pictures.src}
        alt=""
        width={402}
        height={874}
        loading="lazy"
        style={{ width: `${(402 / 106) * 100}%`, marginLeft: `${(-x / 106) * 100}%`, marginTop: `${(-192 / 106) * 100}%` }}
      />
    </span>
  );
}

export function GicleeAppQuiz() {
  const [step, setStep] = useState(-1);
  const [answers, setAnswers] = useState<JourneyAnswers>({});
  const [preview, setPreview] = useState<string | null>(null);
  const [chosen, setChosen] = useState<PersonaId | null>(null);

  const scores = journeyScores(answers);
  const outcome = step >= journey.length ? journeyPersona(answers) : null;
  const shown = chosen ?? outcome?.persona ?? null;
  const persona = personas.find(({ id }) => id === shown);
  const question = step >= 0 && step < journey.length ? journey[step] : null;
  const ghost = question?.options.find(({ id }) => id === preview)?.weights ?? {};

  function answer(optionId: string) {
    if (!question) return;
    setAnswers((current) => ({ ...current, [question.id]: optionId }));
    setPreview(null);
    setStep(step + 1);
  }

  function restart() {
    setAnswers({});
    setChosen(null);
    setPreview(null);
    setStep(-1);
  }

  function back() {
    if (step <= 0) return setStep(-1);
    const previous = journey[step - 1];
    setAnswers((current) => {
      const next = { ...current };
      delete next[previous.id];
      return next;
    });
    setChosen(null);
    setStep(step - 1);
  }

  const dark = step < 0 || step >= journey.length;

  return (
    <div className={styles.quiz}>
      <Phone top={dark ? "#100c18" : "#ffffff"} dark={dark} className={styles.quizPhone}>
        <div className={styles.quizScreen} data-dark={dark ? "true" : "false"}>
          {step < 0 ? (
            <div className={styles.quizIntro} key="intro">
              <span className={styles.quizShapes} aria-hidden="true">
                <i />
                <i />
                <i />
                <i />
              </span>
              <p className={styles.quizEyebrow}>Art discovery</p>
              <h3>Find art you love</h3>
              <p>Four quick questions. No wrong answers. We match you to a way of looking, then pick three works and a Joker.</p>
              <button type="button" className={styles.quizBegin} onClick={() => setStep(0)}>
                Begin <span aria-hidden="true">→</span>
              </button>
            </div>
          ) : null}

          {question ? (
            <div className={styles.quizQuestion} key={question.id}>
              <div className={styles.quizTop}>
                <button type="button" onClick={back} aria-label="Back">
                  ←
                </button>
                <span className={styles.quizProgress} aria-hidden="true">
                  {journey.map((item, index) => (
                    <i key={item.id} data-on={index <= step ? "true" : "false"} />
                  ))}
                </span>
                <button type="button" onClick={restart} aria-label="Start again">
                  ×
                </button>
              </div>
              <p className={styles.quizKicker}>
                <i aria-hidden="true" />
                {step + 1} of {journey.length} · {question.kicker}
              </p>
              <h3>{question.title}</h3>
              <div className={styles.quizOptions} data-wall={question.id === "wall" ? "true" : "false"}>
                {question.options.map((option, index) => (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => answer(option.id)}
                    onMouseEnter={() => setPreview(option.id)}
                    onMouseLeave={() => setPreview(null)}
                    onFocus={() => setPreview(option.id)}
                    onBlur={() => setPreview(null)}
                    style={{ "--bar": optionBars[index] } as CSSProperties}
                  >
                    {question.id === "wall" ? <WallThumb option={option.id} /> : <i aria-hidden="true" />}
                    <span>
                      {option.label}
                      {option.detail ? <small>{option.detail}</small> : null}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          ) : null}

          {persona && outcome ? (
            <div className={styles.quizResult} key={`result-${persona.id}`}>
              <div className={styles.quizTop}>
                <button type="button" onClick={back} aria-label="Back">
                  ←
                </button>
                <span />
                <button type="button" onClick={restart} aria-label="Start again">
                  ×
                </button>
              </div>
              <div className={styles.quizReveal} style={{ "--c": persona.colour } as CSSProperties}>
                <p className={styles.quizEyebrow}>Your way of looking</p>
                <h3>{persona.name}</h3>
                <strong>{persona.headline}</strong>
                <ul>
                  {persona.lines.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </div>
              <p className={styles.quizPicksLabel}>Your first picks</p>
              <ol className={styles.quizPicks}>
                {discoveries[persona.id].map(([id], index) => {
                  const work = workById.get(id);
                  return (
                    <li key={id}>
                      <span className={styles.pickGround} style={{ background: work?.colour }} aria-hidden="true">
                        <span>{work ? <Mark ground={work.colour} saved={false} pop={0} /> : null}</span>
                      </span>
                      {index === 3 ? <em>Joker</em> : null}
                      <strong>{work?.title}</strong>
                      <span>{work?.artist}</span>
                    </li>
                  );
                })}
              </ol>
              <p className={styles.quizPicksLabel}>Not quite you?</p>
              <div className={styles.quizOthers}>
                {personas.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={item.id === persona.id}
                    onClick={() => setChosen(item.id === outcome.persona ? null : item.id)}
                    style={{ "--c": item.colour } as CSSProperties}
                  >
                    <i aria-hidden="true" />
                    {item.name}
                  </button>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </Phone>

      <div className={styles.weights}>
        <h3>The weights</h3>
        <p className={styles.weightsRule}>
          Every answer adds points to one or two ways of looking. Highest score wins. A tie goes to the one your first
          answer pointed to, so the reason you came decides.
        </p>
        <ul className={styles.meters}>
          {personas.map((item) => {
            const score = scores[item.id];
            const extra = ghost[item.id] ?? 0;
            const win = outcome?.persona === item.id;
            return (
              <li key={item.id} data-win={win ? "true" : "false"} style={{ "--c": item.colour, "--v": score / MAX, "--g": extra / MAX } as CSSProperties}>
                <span className={styles.meterName}>{item.name}</span>
                <span className={styles.meterTrack} aria-hidden="true">
                  <i />
                  <b />
                </span>
                <span className={styles.meterScore}>
                  {score}
                  {extra ? <small> +{extra}</small> : null}
                </span>
              </li>
            );
          })}
        </ul>
        {outcome?.tied ? <p className={styles.weightsTie}>A tie, settled by your first answer.</p> : null}
        <ol className={styles.ledger}>
          {journey.map((item, index) => {
            const option = item.options.find(({ id }) => id === answers[item.id]);
            return (
              <li key={item.id} data-done={option ? "true" : "false"}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <p>{option ? option.label : item.title}</p>
                <span className={styles.ledgerPoints}>
                  {option
                    ? personas
                        .filter(({ id }) => option.weights[id])
                        .map(({ id, name, colour }) => (
                          <b key={id} style={{ "--c": colour } as CSSProperties}>
                            +{option.weights[id]} {name}
                          </b>
                        ))
                    : null}
                </span>
              </li>
            );
          })}
        </ol>
        {persona && outcome ? (
          <ol className={styles.reasons}>
            {discoveries[persona.id].map(([id, reason], index) => (
              <li key={id}>
                <strong>
                  {index === 3 ? "Joker · " : ""}
                  {workById.get(id)?.title}
                </strong>
                {reason}
              </li>
            ))}
          </ol>
        ) : null}
      </div>
    </div>
  );
}

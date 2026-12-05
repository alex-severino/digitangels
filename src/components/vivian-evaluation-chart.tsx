import type { CSSProperties } from "react";
import styles from "./vivian-evaluation.module.css";

type ChartRow = { label: string; values: readonly [number, number] };

export function EvaluationLegend({ series }: { series: readonly [string, string] }) {
  return (
    <ul className={styles.legend} aria-label="Chart series">
      {series.map((label, index) => (
        <li key={label}><span data-series={index} aria-hidden="true" />{label}</li>
      ))}
    </ul>
  );
}

export function EvaluationChart({
  title, description, rows, series, max, format,
}: {
  title: string;
  description: string;
  rows: readonly ChartRow[];
  series: readonly [string, string];
  max: number;
  format: (value: number) => string;
}) {
  return (
    <section className={styles.chart} aria-label={title}>
      <h4>{title}</h4>
      <p>{description}</p>
      <ul className={styles.rows}>
        {rows.map(({ label, values }) => (
          <li key={label}>
            <span className={styles.strategy}>{label}</span>
            <dl className={styles.bars}>
              {values.map((value, index) => (
                <div key={series[index]}>
                  <dt className="sr-only">{series[index]}</dt>
                  <dd>
                    <span className={styles.track} aria-hidden="true">
                      <span data-series={index} style={{ "--bar-width": `${value / max * 100}%` } as CSSProperties} />
                    </span>
                    <span>{format(value)}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </li>
        ))}
      </ul>
      <div className={styles.axis} aria-hidden="true">
        <div><span>{format(0)}</span><span>{format(max)}</span></div>
      </div>
    </section>
  );
}

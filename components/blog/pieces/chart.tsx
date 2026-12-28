"use client";

import { useState } from "react";
import s from "./pieces.module.css";

type Props = {
  title: string;
  type?: "bars" | "line";
  /** One label for each value. */
  labels: (string | number)[];
  /** Up to three. */
  series: { name: string; values: number[] }[];
  /** Added after every value, like "ms". */
  unit?: string;
  caption?: string;
};

const colors = ["var(--series-1)", "var(--series-2)", "var(--series-3)"];

/** The next round number above the biggest value. */
function ceiling(max: number) {
  const step = 10 ** Math.floor(Math.log10(max || 1));
  return ([1, 2, 4, 5, 10].find((n) => n * step >= max) ?? 10) * step;
}

export function Chart({ title, type = "bars", labels, series, unit = "", caption }: Props) {
  const wrong = series.find((x) => x.values.length !== labels.length);
  if (wrong) throw new Error(`Chart "${title}": "${wrong.name}" has ${wrong.values.length} values for ${labels.length} labels.`);
  if (!series.length || series.length > colors.length) throw new Error(`Chart "${title}" needs one to three series.`);
  const show = (n: number) => `${n.toLocaleString("en")}${unit && ` ${unit}`}`;
  const top = ceiling(Math.max(...series.flatMap((x) => x.values)));

  return (
    <figure className={s.chart}>
      <figcaption>{title}</figcaption>
      {series.length > 1 && <ul className={s.legend} data-type={type}>{series.map((x, i) => <li key={x.name}><i style={{ background: colors[i] }} />{x.name}</li>)}</ul>}
      {type === "bars" ? (
        <div className={s.bars}>
          {labels.map((label, i) => (
            <div key={label}>
              <span>{label}</span>
              <div>{series.map((x, k) => (
                <p key={x.name}><i style={{ background: colors[k], width: `${(x.values[i] / top) * 100}%` }} /><b>{show(x.values[i])}</b></p>
              ))}</div>
            </div>
          ))}
        </div>
      ) : <Line {...{ title, labels, series, show, top }} />}
      {caption && <p className={s.caption}>{caption}</p>}
      <details>
        <summary>Show the numbers</summary>
        <div className={s.numbers} tabIndex={0} role="region" aria-label={`Numbers for ${title}`}>
          <table>
            <thead><tr><td />{series.map((x) => <th key={x.name} scope="col">{x.name}</th>)}</tr></thead>
            <tbody>{labels.map((l, i) => <tr key={l}><th scope="row">{l}</th>{series.map((x) => <td key={x.name}>{show(x.values[i])}</td>)}</tr>)}</tbody>
          </table>
        </div>
      </details>
    </figure>
  );
}

type LineProps = Pick<Props, "title" | "labels" | "series"> & { show: (n: number) => string; top: number };

function Line({ title, labels, series, show, top }: LineProps) {
  const [at, setAt] = useState<number | null>(null);
  const last = labels.length - 1;
  const x = (i: number) => (last ? (i / last) * 100 : 50);
  const y = (v: number) => 100 - (v / top) * 100;
  const ticks = [...new Set([0, 0.25, 0.5, 0.75, 1].map((n) => Math.round(n * last)))];
  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    setAt(Math.max(0, Math.min(last, Math.round(((e.clientX - box.left) / box.width) * last))));
  };
  const onKey = (e: React.KeyboardEvent) => {
    const by = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!by) return;
    e.preventDefault();
    setAt(Math.max(0, Math.min(last, (at ?? 0) + by)));
  };
  return (
    <div className={s.line}>
      <div className={s.scale} aria-hidden>{[1, 0.5, 0].map((n) => <span key={n} style={{ top: `${(1 - n) * 100}%` }}>{(n * top).toLocaleString("en")}</span>)}</div>
      <div className={s.plot} tabIndex={0} role="img" aria-label={`${title}. Use the left and right arrows to read values, or open the numbers below.`}
        onPointerMove={onMove} onPointerDown={onMove} onPointerLeave={() => setAt(null)} onKeyDown={onKey} onFocus={() => setAt((n) => n ?? 0)} onBlur={() => setAt(null)}>
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
          {[0, 50, 100].map((g) => <line key={g} x1={0} x2={100} y1={g} y2={g} />)}
          {series.map((q, k) => <polyline key={q.name} points={q.values.map((v, i) => `${x(i)},${y(v)}`).join(" ")} style={{ stroke: colors[k] }} />)}
        </svg>
        {at !== null && (
          <>
            <u style={{ left: `${x(at)}%` }} />
            {series.map((q, k) => <i key={q.name} style={{ left: `${x(at)}%`, top: `${y(q.values[at])}%`, background: colors[k] }} />)}
            <div className={s.tip} data-side={x(at) > 50 ? "left" : "right"} style={{ left: `${x(at)}%` }} role="status">
              <span>{labels[at]}</span>
              {series.map((q, k) => <p key={q.name}><em style={{ background: colors[k] }} /><b>{show(q.values[at])}</b> {q.name}</p>)}
            </div>
          </>
        )}
      </div>
      <div className={s.ticks} aria-hidden>{ticks.map((i) => <span key={i} style={{ left: `${x(i)}%` }}>{labels[i]}</span>)}</div>
    </div>
  );
}

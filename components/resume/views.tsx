"use client";

import { useState } from "react";
import { me } from "@/content/me";
import { resume } from "@/content/work";
import { all, education, first, jobs, span } from "@/lib/work";
import s from "./views.module.css";

type Entry = (typeof all)[number];

/** The same job keeps the same name in every view, so it can fly between them. 0 is the oldest. */
const fly = (job: Entry) => ({ "--job": `job-${all.indexOf(job)}` }) as React.CSSProperties;

/** A link without the https and www. */
const bare = (url: string) => url.replace(/^https:\/\/(www\.)?|\/$/g, "");

const Save = () => <button className={s.save} onClick={() => window.print()}>Save as PDF</button>;

export function Sheet() {
  return (
    <article className={s.sheet}>
      <header>
        <h1>{me.name}</h1>
        <p>{resume.intro}</p>
        <p className={s.contact} data-plain><a href={`mailto:${me.email}`}>{me.email}</a><a href={me.url}>{bare(me.url)}</a><a href={me.github}>{bare(me.github)}</a><a href={me.linkedin}>{bare(me.linkedin)}</a></p>
      </header>
      <section>
        <h2>Work</h2>
        {jobs.map((j) => <div key={all.indexOf(j)} className={s.job}><p>{j.years}</p><div><h3 data-job style={fly(j)}>{j.role}</h3><p>{j.place}</p><ul>{j.points.map((p) => <li key={p}>{p}</li>)}</ul></div></div>)}
      </section>
      <section>
        <h2>Education</h2>
        <div className={s.job}><p>{education.years}</p><div><h3 data-job style={fly(education)}>{education.role}</h3><p>{education.place}</p><ul>{education.points.map((p) => <li key={p}>{p}</li>)}</ul></div></div>
      </section>
      <section>
        <h2>Skills</h2>
        {resume.skills.map(({ name, list }) => <div key={name} className={s.job}><p>{name}</p><p>{list}</p></div>)}
        <div className={s.job}><p>Spoken</p><p>{resume.spoken}</p></div>
      </section>
    </article>
  );
}

export function Paper() {
  return <div className={s.desk}><Save /><Sheet /></div>;
}

export function Timeline() {
  const [open, setOpen] = useState(all.length - 1);
  const item = all[open];
  return (
    <div className={s.timeline}>
      <header><h1>{resume.timelineTitle}</h1><Save /></header>
      <div className={s.chart}>
        <div className={s.years} style={{ gridTemplateColumns: `repeat(${span}, 1fr)` }} aria-hidden>{Array.from({ length: span }, (_, i) => <span key={i}>{first + i}</span>)}</div>
        {all.map((j, i) => (
          <button key={all.indexOf(j)} aria-pressed={open === i} data-job data-short={(j.to - j.from) / span < 0.14} data-side={(j.from - first) / span < 0.4 ? "right" : "left"} onClick={() => setOpen(i)} onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(i)} onFocus={() => setOpen(i)}
            style={{ ...fly(j), marginLeft: `${((j.from - first) / span) * 100}%`, width: `${((j.to - j.from) / span) * 100}%` }}>
            <span>{j.title}</span>
          </button>
        ))}
      </div>
      <section key={open} className={s.detail} aria-live="polite">
        <div><h2>{item.role}</h2><p>{item.place}. {item.years}.</p></div>
        <div><ul>{item.points.map((p) => <li key={p}>{p}</li>)}</ul><p>{item.tools}</p></div>
      </section>
      <dl>{resume.skills.map(({ name, list }) => <div key={name}><dt>{name}</dt><dd>{list}</dd></div>)}</dl>
    </div>
  );
}

export function BigType() {
  return (
    <div className={s.big}>
      <header><h1>Resume</h1><div><p>{resume.intro}</p><Save /></div></header>
      {[...jobs, education].map((j, i) => (
        <details key={all.indexOf(j)} name="job" open={i === 0}>
          <summary><strong data-job style={fly(j)}>{j === education ? j.role : j.title}</strong><span>{j.place}<br />{j.years}</span></summary>
          <div><ul>{j.points.map((p) => <li key={p}>{p}</li>)}</ul><p>{j.tools}</p></div>
        </details>
      ))}
      <section><h2>Tools I reach for</h2><dl>{resume.skills.map(({ name, list }) => <div key={name}><dt>{name}</dt><dd>{list}</dd></div>)}</dl></section>
    </div>
  );
}

// Order matters: quickest read first.
export const views = [
  { id: "big", name: "Big type", time: "10 seconds", View: BigType },
  { id: "timeline", name: "Timeline", time: "a minute", View: Timeline },
  { id: "paper", name: "Paper", time: "all day", View: Paper },
];

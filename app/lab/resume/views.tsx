"use client";

import { useState } from "react";
import { site } from "@/data/site";
import s from "./views.module.css";

// From the January 2025 resume. To be rewritten with current details.
const jobs = [
  { place: "Valsoft, Aspire Software", role: "Software developer, DockMaster", from: 2024.3, to: 2026.99, years: "Apr 2024 to now", points: ["Builds features and AI prototypes in a Django product used by marinas.", "Looks after servers, performance and releases with the wider team."], tools: "Django, Python, AWS, Redis, Postgres, Datadog" },
  { place: "Valsoft, Aspire Software", role: "AI backend developer, Hospitality", from: 2023.8, to: 2024.3, years: "Oct 2023 to Apr 2024", points: ["Built a documentation chat for the support team.", "Automated first replies to tickets, with suggested fixes.", "Built an AI analyst that answers questions from reports."], tools: "FastAPI, OpenAI, Pinecone, Langchain, Docker" },
  { place: "FlairsTech", role: "AI full-stack developer, consultant", from: 2023.1, to: 2024.99, years: "Feb 2023 to Dec 2024", points: ["Built Quality AI, which transcribes and scores support calls.", "Cut review time by up to 80%.", "Handled everything: frontend, backend, models and servers."], tools: "SvelteKit, FastAPI, Whisper, Mistral, Postgres, AWS" },
  { place: "Valsoft, InnQuest", role: "API implementation engineer", from: 2022.8, to: 2023.8, years: "Oct 2022 to Oct 2023", points: ["Built, tested and deployed hotel system integrations.", "Wrote tools that made it faster to find and explain issues."], tools: "Python, Postman, Selenium, Pandas" },
  { place: "Vodafone UK", role: "Resolution manager", from: 2019.9, to: 2022.8, years: "Nov 2019 to Oct 2022", points: ["Led a team of 17 agents in home broadband support.", "Worked with teams in Egypt, India and the UK."], tools: "People, mostly" },
];
const school = { place: "Higher Technological Institute", role: "Electronics and Communication Engineering", from: 2016.7, to: 2021.7, years: "Sep 2016 to Sep 2021", points: ["Bachelor's degree, graded Very Good.", "Final project: an automated greenhouse, graded Excellent."], tools: "Arduino, C, networks" };
const all = [school, ...jobs.toReversed()];
const skills = [
  ["Languages", "Python, TypeScript, JavaScript, Go"],
  ["Web", "Django, FastAPI, Next.js, React, SvelteKit, Postgres, Redis"],
  ["AI", "OpenAI, Langchain, Whisper, vLLM, LiveKit, Pinecone"],
  ["Servers", "AWS, Azure, Docker, GitHub Actions, NGINX, Datadog"],
];
const intro = "Software developer in Cairo. I build AI features, web products and open source tools.";

/** The same job keeps the same name in every view, so it can fly between them. 0 is the oldest. */
const fly = (role: string) => ({ "--job": `job-${all.findIndex((j) => j.role === role)}` }) as React.CSSProperties;

const Save = () => <button className={s.save} onClick={() => window.print()}>Save as PDF</button>;

export function Sheet() {
  return (
    <article className={s.sheet}>
      <header>
        <h1>{site.name}</h1>
        <p>{intro}</p>
        <p className={s.contact}><a href={`mailto:${site.email}`}>{site.email}</a><a href={site.url}>andrewsam.xyz</a><a href={site.github}>github.com/asamgx</a><a href={site.linkedin}>linkedin.com/in/andrewsameh</a></p>
      </header>
      <section>
        <h2>Work</h2>
        {jobs.map((j) => <div key={j.role} className={s.job}><p>{j.years}</p><div><h3 data-job style={fly(j.role)}>{j.role}</h3><p>{j.place}</p><ul>{j.points.map((p) => <li key={p}>{p}</li>)}</ul></div></div>)}
      </section>
      <section>
        <h2>Education</h2>
        <div className={s.job}><p>{school.years}</p><div><h3 data-job style={fly(school.role)}>{school.role}</h3><p>{school.place}</p><ul>{school.points.map((p) => <li key={p}>{p}</li>)}</ul></div></div>
      </section>
      <section>
        <h2>Skills</h2>
        {skills.map(([k, v]) => <div key={k} className={s.job}><p>{k}</p><p>{v}</p></div>)}
        <div className={s.job}><p>Spoken</p><p>Arabic (native), English (professional)</p></div>
      </section>
    </article>
  );
}

export function Paper() {
  return <div className={s.desk}><Save /><Sheet /></div>;
}

const start = 2016, span = 11;

export function Timeline() {
  const [open, setOpen] = useState(all.length - 1);
  const item = all[open];
  return (
    <div className={s.timeline}>
      <header><h1>Ten years, one line</h1><Save /></header>
      <div className={s.chart}>
        <div className={s.years} aria-hidden>{Array.from({ length: span }, (_, i) => <span key={i}>{start + i}</span>)}</div>
        {all.map((j, i) => (
          <button key={j.role} aria-pressed={open === i} data-job data-short={j.to - j.from < 1.5} onClick={() => setOpen(i)} onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(i)} onFocus={() => setOpen(i)}
            style={{ ...fly(j.role), marginLeft: `${((j.from - start) / span) * 100}%`, width: `${((j.to - j.from) / span) * 100}%` }}>
            <span>{j === school ? "Engineering degree" : j.role.split(",")[0]}</span>
          </button>
        ))}
      </div>
      <section key={open} className={s.detail} aria-live="polite">
        <div><h2>{item.role}</h2><p>{item.place}. {item.years}.</p></div>
        <div><ul>{item.points.map((p) => <li key={p}>{p}</li>)}</ul><p>{item.tools}</p></div>
      </section>
      <dl>{skills.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
    </div>
  );
}

export function BigType() {
  return (
    <div className={s.big}>
      <header><h1>Resume</h1><div><p>{intro}</p><Save /></div></header>
      {[...jobs, school].map((j, i) => (
        <details key={j.role} name="job" open={i === 0}>
          <summary><strong data-job style={fly(j.role)}>{j.role.split(",")[0]}</strong><span>{j.place}<br />{j.years}</span></summary>
          <div><ul>{j.points.map((p) => <li key={p}>{p}</li>)}</ul><p>{j.tools}</p></div>
        </details>
      ))}
      <section><h2>Tools I reach for</h2><dl>{skills.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl></section>
    </div>
  );
}

// Order matters: quickest read first.
export const views = [
  { id: "big", name: "Big type", time: "10 seconds", View: BigType },
  { id: "timeline", name: "Timeline", time: "a minute", View: Timeline },
  { id: "paper", name: "Paper", time: "all day", View: Paper },
];

"use client";

import { useEffect, useRef, useState } from "react";
import { links } from "../content";
import { Brew, Disk } from "../full/projects";
import { Looks } from "../looks";
import { Pigeon } from "../pigeon";
import { Pyramid } from "../pyramid";
import { Watch } from "../watch";
import { eras, hours, months, top, total, weekdays, type StoryId, type Visit } from "./data";
import { Built, Hello, Languages, Now, School, Stars, Streak, Voice } from "./more";
import { You } from "./you";
import s from "./stories.module.css";

export type Props = { visit: Visit; go: (id: string) => void; use: (change: (v: Visit) => Partial<Visit>) => void };

const late = (i: number, step = 60, from = 350) => ({ animationDelay: `${from + i * step}ms` });

function Count({ to }: { to: number }) {
  const el = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const start = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, Math.max(0, (t - start - 300) / 1500));
      if (el.current) el.current.textContent = Math.round(to * (1 - (1 - p) ** 4)).toLocaleString("en");
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [to]);
  return <span ref={el}>{to.toLocaleString("en")}</span>;
}

function Start({ go }: Props) {
  return (
    <div className={s.start}>
      <Pyramid className={s.pyramid} weight={6} />
      <p>One year of an engineer in Cairo, told the way your music app does it every December.</p>
      <h1>Andrew,<br />unwrapped</h1>
      <button className={s.button} onClick={() => go("next")}>Unwrap it</button>
    </div>
  );
}

function Year() {
  const max = Math.max(...months.map((m) => m[1]));
  return (
    <div className={s.year}>
      <div className={s.copy}>
        <h2><Count to={total} /></h2>
        <p>contributions on GitHub this year. 40% of them in December, so I may have found a new hobby.</p>
      </div>
      <div className={s.months} aria-hidden>
        {months.map(([name, n], i) => (
          <div key={i}><i style={{ height: `${Math.max(1, (n / max) * 100)}%`, ...late(i, 70, 400) }} /><span>{name}</span></div>
        ))}
      </div>
    </div>
  );
}

function Day({ visit, use }: Props) {
  const max = Math.max(...weekdays.map((d) => d[1]));
  const { guess } = visit;
  return (
    <div className={s.day}>
      <h2>{!guess ? "Guess my busiest day." : guess === "Wednesday" ? "Wednesday. You got it." : `Not ${guess}. It's Wednesday.`}</h2>
      <div className={s.days}>
        {weekdays.map(([name, n], i) => (
          <button key={name} disabled={!!guess} data-pick={guess === name} style={late(i)} onClick={() => use(() => ({ guess: name }))}>
            <i style={{ width: guess ? `${(n / max) * 100}%` : 0, transitionDelay: `${i * 60}ms` }} />
            <span>{name}</span>
            {guess && <b>{n}</b>}
          </button>
        ))}
      </div>
    </div>
  );
}

function Hour() {
  const max = Math.max(...hours);
  return (
    <div className={s.hour}>
      <div className={s.copy}>
        <h2>10 pm</h2>
        <p>is my peak hour for open source. Nobody books a meeting at 10 pm.</p>
      </div>
      <svg viewBox="-110 -110 220 220" role="img" aria-label="Commits by hour of the day, with the peak at 10 pm">
        {hours.map((n, h) => (
          <line key={h} x1="0" x2="0" y1="-30" y2={-34 - (n / max) * 62} transform={`rotate(${h * 15})`} data-peak={n === max} style={late(h, 35, 300)} pathLength={1} />
        ))}
        {[[0, "12 am", 0, -102], [6, "6 am", 100, 2], [12, "12 pm", 0, 107], [18, "6 pm", -98, 2]].map(([h, label, x, y]) => <text key={h} x={x} y={y}>{label}</text>)}
      </svg>
    </div>
  );
}

function Top({ go }: Props) {
  return (
    <div className={s.top}>
      <h2>My top projects</h2>
      <ol>
        {top.map((p, i) => (
          <li key={p.name} style={late(top.length - i, 130, 250)}>
            {p.story ? <button onClick={() => go(p.story)}>{p.name}</button> : <a href={p.href}>{p.name}</a>}
            <span>{p.commits} commits</span>
          </li>
        ))}
      </ol>
      <p>Yes, number one is my settings files.</p>
    </div>
  );
}

function Simroll({ use }: Props) {
  return (
    <div className={s.simroll}>
      <Looks onLook={(look) => use(() => ({ look }))} />
      <div><h2>Simroll</h2><p>One photo, six film looks. Pick your favorite.</p><a href={links.simroll}>Try it on your own photo</a></div>
    </div>
  );
}

function Snitchy({ use }: Props) {
  return (
    <div className={s.snitchy}>
      <h2>Snitchy</h2>
      <Pigeon className={s.pigeon} line={s.line} onHear={() => use((v) => ({ gossip: v.gossip + 1 }))} />
      <p>Tells you what your Mac is up to on the network. Tap the pigeon, it knows more. <a href={links.snitchy}>Get Snitchy</a></p>
    </div>
  );
}

function Film({ use }: Props) {
  return (
    <div className={s.film}>
      <p>What the f*** should you watch tonight? <a href={links.wtfsiw}>Ask wtfsiw</a></p>
      <Watch onPick={(film) => use(() => ({ film }))} />
    </div>
  );
}

function Tools({ use }: Props) {
  return (
    <div className={s.tools} onClick={(e) => (e.target as Element).closest("button") && use(() => ({}))}>
      <article><h2><a href="https://github.com/asamgx/storix">Storix</a></h2><p>Where your disk space went</p><Disk /></article>
      <article><h2><a href="https://github.com/asamgx/brewsync">BrewSync</a></h2><p>The same apps on every Mac</p><Brew /></article>
    </div>
  );
}

function Work({ use }: Props) {
  const [open, setOpen] = useState(1);
  return (
    <div className={s.work}>
      <h2>I&apos;ve had three eras</h2>
      <div>
        {eras.map((e, i) => (
          <button key={e.name} aria-expanded={open === i} style={late(i, 120)} onClick={() => { setOpen(i); use(() => ({})); }}>
            <strong>{e.name}</strong>
            <span className={s.years}>{e.years}</span>
            <span className={s.about}><b>{e.place}</b>{e.text}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

function Hi({ go }: Props) {
  return (
    <div className={s.hi}>
      <Pyramid className={s.pyramid} weight={6} />
      <nav aria-label="Links">
        <a href={links.github}>GitHub</a>
        <a href="https://www.linkedin.com/in/andrewsameh/">LinkedIn</a>
        <a href="#hi">Resume</a>
        <button onClick={() => go("start")}>Play again</button>
      </nav>
      <a className={s.big} href={links.email}>Say hi</a>
    </div>
  );
}

const views: Record<StoryId, (p: Props) => React.ReactNode> = {
  hello: Hello, streak: Streak, languages: Languages, stars: Stars, voice: Voice, built: Built, school: School, now: Now,
  start: Start, year: Year, day: Day, hour: Hour, top: Top, simroll: Simroll, snitchy: Snitchy, wtfsiw: Film, tools: Tools, work: Work, you: You, hi: Hi,
};

export function Story({ id, ...props }: Props & { id: StoryId }) {
  const View = views[id];
  return <View {...props} />;
}

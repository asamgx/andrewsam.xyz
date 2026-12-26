"use client";

import { useState } from "react";
import { flushSync } from "react-dom";
import { intro, projects } from "../content";
import s from "./board.module.css";

const looks = {
  Original: "none",
  "Classic Chrome": "saturate(.6) contrast(1.12) sepia(.14)",
  Velvia: "saturate(1.75) contrast(1.12)",
  Acros: "grayscale(1) contrast(1.25)",
};

function Simroll() {
  const [look, setLook] = useState<keyof typeof looks>("Classic Chrome");
  return (
    <div className={s.film}>
      <svg viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice" style={{ filter: looks[look] }} aria-hidden>
        <rect width="400" height="240" fill="#f6a96c" />
        <rect width="400" height="90" fill="#6fa9cf" />
        <rect y="70" width="400" height="50" fill="#f2c9a0" />
        <circle cx="285" cy="112" r="30" fill="#fff0c4" />
        <path d="M40 170 130 70 220 170zM150 170 215 100 285 170z" fill="#b9793f" />
        <path d="M130 70 220 170H150zM215 100 285 170H232z" fill="#8a5330" />
        <path d="M0 165Q100 145 200 165T400 160V240H0z" fill="#d99a55" />
        <path d="M0 200Q130 175 260 205T400 195V240H0z" fill="#3f7a5b" />
      </svg>
      <div className={s.looks}>
        {(Object.keys(looks) as (keyof typeof looks)[]).map((l) => (
          <button key={l} onClick={() => setLook(l)} aria-pressed={look === l}>
            {l}
          </button>
        ))}
      </div>
    </div>
  );
}

function Snitchy() {
  const rows = [
    ["Photos", 82],
    ["Browser", 46],
    ["Music", 21],
    ["Mail", 6],
  ] as const;
  return (
    <div className={s.net}>
      {rows.map(([name, size]) => (
        <div key={name}>
          <span>{name}</span>
          <i style={{ width: `${size}%` }} />
        </div>
      ))}
      <small>Sample data</small>
    </div>
  );
}

const films = ["Arrival", "Heat", "Paprika", "Stalker", "The Yacoubian Building"];

function Watch() {
  const [i, setI] = useState(0);
  return (
    <div className={s.watch}>
      <strong>{films[i]}</strong>
      <button onClick={() => setI((i + 1) % films.length)}>Something else</button>
    </div>
  );
}

function Voice() {
  const [at, setAt] = useState(0.5);
  return (
    <div
      className={s.voice}
      aria-hidden
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        setAt((e.clientX - r.left) / r.width);
      }}
    >
      {Array.from({ length: 28 }, (_, i) => {
        const d = Math.abs(i / 27 - at);
        const h = 12 + 84 * Math.exp(-d * d * 22) * (0.55 + 0.45 * Math.abs(Math.sin(i * 1.9)));
        return <i key={i} style={{ height: `${h.toFixed(1)}%` }} />;
      })}
    </div>
  );
}

const minis: Record<string, React.ReactNode> = {
  simroll: <Simroll />,
  snitchy: <Snitchy />,
  wtfsiw: <Watch />,
  voice: <Voice />,
};

export function Board({ className }: { className: string }) {
  const [open, setOpen] = useState<string | null>(null);

  const toggle = (id: string) => {
    const update = () => setOpen(open === id ? null : id);
    if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) return update();
    document.startViewTransition(() => flushSync(update));
  };

  return (
    <main className={`${s.board} ${className}`}>
      <section className={s.about} style={{ viewTransitionName: "about" }}>
        <h1>Andrew Sameh</h1>
        <p>{intro}</p>
      </section>
      {projects.map((p) => (
        <section
          key={p.id}
          className={s[p.id]}
          data-open={open === p.id}
          style={{ viewTransitionName: `tile-${p.id}` }}
        >
          <div className={s.head}>
            <h2>{p.name}</h2>
            <button onClick={() => toggle(p.id)} aria-expanded={open === p.id}>
              {open === p.id ? "Close" : "Open"}
            </button>
          </div>
          <p>{p.text}</p>
          {minis[p.id]}
          {open === p.id && (
            <p className={s.more}>
              Built with {p.tech}. The full story goes here: why I made it, how it works and what I learned.{" "}
              {p.href && <a href={p.href}>Visit {p.name}</a>}
            </p>
          )}
        </section>
      ))}
      <nav className={s.links} aria-label="Main" style={{ viewTransitionName: "links" }}>
        <a href="#">Resume</a>
        <a href="#">GitHub</a>
        <a href="#">Say hi</a>
      </nav>
    </main>
  );
}

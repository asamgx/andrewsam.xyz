"use client";

import { useState } from "react";
import { intro, projects } from "../content";
import s from "./type.module.css";

const themes = [
  ["#1f5b45", "#f7dc8a"],
  ["#f0502e", "#2a0b1f"],
  ["#f6c12d", "#3a1a6b"],
  ["#5b3df0", "#ffd9ec"],
  ["#a9dcf2", "#0d2f5c"],
];

export function BigType({ className }: { className: string }) {
  const [active, setActive] = useState<number | null>(null);
  const [bg, fg] = active === null ? ["#e7e2f1", "#1c1238"] : themes[active];

  return (
    <main className={`${s.page} ${className}`} style={{ background: bg, color: fg }}>
      <header className={s.header}>
        <h1>Andrew Sameh</h1>
        <nav aria-label="Main">
          <a href="#">Resume</a>
          <a href="#">Say hi</a>
        </nav>
      </header>
      <ul className={s.list} onPointerLeave={(e) => e.pointerType === "mouse" && setActive(null)}>
        {projects.map((p, i) => (
          <li key={p.id} data-active={active === i} onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}>
            <button
              onClick={() => setActive(i)}
              onFocus={() => setActive(i)}
              aria-expanded={active === i}
            >
              {p.name}
            </button>
            <div className={s.detail} inert={active !== i}>
              <p>{p.text}</p>
              {p.href && <a href={p.href}>Open {p.name}</a>}
            </div>
          </li>
        ))}
      </ul>
      <p className={s.intro}>{intro}</p>
    </main>
  );
}

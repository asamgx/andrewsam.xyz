"use client";

import { useEffect, useRef, useState } from "react";
import { intro, logoPath, projects } from "../content";
import s from "./prism.module.css";

const colors = ["#ff6259", "#ffb03b", "#5fdc93", "#47a9ff", "#a07dff"];

type Geometry = {
  w: number;
  h: number;
  x: number;
  y: number;
  size: number;
  bands: string[];
};

export function Prism({ className }: { className: string }) {
  const stage = useRef<HTMLElement>(null);
  const slot = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const [geo, setGeo] = useState<Geometry | null>(null);
  const [active, setActive] = useState<number | null>(null);
  const [aim, setAim] = useState(0.62);

  useEffect(() => {
    const measure = () => {
      if (!stage.current || !slot.current || !list.current) return;
      const base = stage.current.getBoundingClientRect();
      const box = slot.current.getBoundingClientRect();
      const x = box.left - base.left;
      const y = box.top - base.top;
      const size = box.width;
      const ex = x + size * 0.69;
      const ey = y + size * 0.42;
      const rows = [...list.current.children].map((el) => el.getBoundingClientRect());
      const stacked = rows[0].top > box.bottom - 8;
      const l = list.current.getBoundingClientRect();
      const bands = rows.map((r, i) => {
        if (stacked) {
          const step = l.width / rows.length;
          const left = l.left - base.left + step * i;
          const bottom = l.top - base.top - 12;
          return `${ex},${ey} ${left},${bottom} ${left + step},${bottom}`;
        }
        const right = r.left - base.left - 20;
        return `${ex},${ey} ${right},${r.top - base.top} ${right},${r.bottom - base.top}`;
      });
      setGeo({ w: base.width, h: base.height, x, y, size, bands });
    };
    const observer = new ResizeObserver(measure);
    if (stage.current) observer.observe(stage.current);
    if (list.current) observer.observe(list.current);
    return () => observer.disconnect();
  }, []);

  return (
    <main
      ref={stage}
      className={`${s.stage} ${className}`}
      onPointerMove={(e) => setAim(e.clientY / window.innerHeight)}
    >
      {geo && (
        <svg className={s.light} viewBox={`0 0 ${geo.w} ${geo.h}`} aria-hidden>
          <line
            className={s.beam}
            pathLength={1}
            x1={0}
            y1={geo.y + geo.size * (0.1 + aim * 0.9)}
            x2={geo.x + geo.size * 0.31}
            y2={geo.y + geo.size * 0.42}
          />
          <g className={s.fan}>
            {geo.bands.map((points, i) => (
              <polygon
                key={colors[i]}
                points={points}
                fill={colors[i]}
                opacity={active === null ? 0.8 : active === i ? 1 : 0.16}
              />
            ))}
          </g>
          <polygon
            className={s.inside}
            points={`${geo.x + geo.size * 0.31},${geo.y + geo.size * 0.42} ${geo.x + geo.size * 0.69},${geo.y + geo.size * 0.37} ${geo.x + geo.size * 0.69},${geo.y + geo.size * 0.47}`}
          />
          <g transform={`translate(${geo.x} ${geo.y}) scale(${geo.size / 128})`}>
            <path d={logoPath} fill="#d5e7f5" />
          </g>
        </svg>
      )}

      <header className={s.header}>
        <h1>Andrew Sameh</h1>
        <nav aria-label="Main">
          <a href="#">Projects</a>
          <a href="#">Resume</a>
          <a href="#">Say hi</a>
        </nav>
      </header>

      <p className={s.intro}>{intro}</p>
      <div ref={slot} className={s.slot} />
      <ul ref={list} className={s.list} onPointerLeave={() => setActive(null)}>
        {projects.map((p, i) => (
          <li
            key={p.id}
            onPointerEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
            onBlur={() => setActive(null)}
            style={{ "--c": colors[i] } as React.CSSProperties}
          >
            <h2>{p.href ? <a href={p.href}>{p.name}</a> : p.name}</h2>
            <p>{p.text}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}

"use client";

import { useEffect, useState } from "react";
import { hours, months, top } from "@/content/numbers";
import { words, type Scene, type WorldProps } from "./worlds";
import s from "./worlds.module.css";

const points = 48;
/** Any shape as the same number of points, so that one can turn into another. */
function outline(corners: [number, number][]) {
  const mx = corners.reduce((n, c) => n + c[0], 0) / corners.length, my = corners.reduce((n, c) => n + c[1], 0) / corners.length;
  const turn = (c: [number, number]) => (Math.atan2(c[1] - my, c[0] - mx) / (Math.PI * 2) + 1) % 1;
  const sorted = corners.map((c) => ({ c, k: Math.round(turn(c) * points) % points })).sort((a, b) => a.k - b.k);
  return `polygon(${Array.from({ length: points }, (_, k) => {
    const j = sorted.findIndex((x) => x.k > k), next = sorted[j < 0 ? 0 : j], prev = sorted[(j < 0 ? sorted.length : j || sorted.length) - 1];
    const span = (next.k - prev.k + points) % points || points, t = ((k - prev.k + points) % points) / span;
    return `${(prev.c[0] + (next.c[0] - prev.c[0]) * t).toFixed(1)}% ${(prev.c[1] + (next.c[1] - prev.c[1]) * t).toFixed(1)}%`;
  }).join(",")})`;
}
const arc = (x: number, y: number, r: number, from: number, to: number, n = 24) => Array.from({ length: n + 1 }, (_, i): [number, number] => { const a = ((from + ((to - from) * i) / n) * Math.PI) / 180; return [x + Math.cos(a) * r, y + Math.sin(a) * r]; });
const shapes = {
  circle: outline(arc(50, 50, 50, 0, 352, 47)),
  square: outline([[0, 0], [100, 0], [100, 100], [0, 100]]),
  triangle: outline([[50, 0], [100, 100], [0, 100]]),
  half: outline([[0, 100], ...arc(50, 100, 50, 180, 360).map(([x, y]): [number, number] => [x, 100 - (100 - y) * 2]), [100, 100]]),
  quarter: outline([[0, 0], ...arc(0, 0, 100, 0, 90)]),
  leaf: outline([...arc(0, 100, 100, -90, 0), ...arc(100, 0, 100, 90, 180)]),
  petal: outline([[50, 100], [22, 55], [8, 28], [20, 8], [50, 0], [80, 8], [92, 28], [78, 55]]),
};
type Shape = keyof typeof shapes;
type Piece = { x: number; y: number; w: number; h: number; shape: Shape; color: string; turn?: number; z?: number };

const count = 40;
const ink = "var(--name)", yellow = "var(--hero)", coral = "var(--pulse)", pink = "var(--watch)", green = "var(--disk)", mint = "var(--on-disk)", lilac = "var(--bird)";
const backs: Record<Scene, [back: string, ink: string]> = {
  start: [yellow, ink], year: [coral, "var(--on-pulse)"], hour: ["#1b1b2e", "#fff"], top: [green, mint], snitchy: [mint, "#1b1b2e"], you: [pink, "var(--on-watch)"],
};
const paints = [coral, green, pink, "#1b1b2e", mint, lilac];

function lay(scene: Scene, w: number, h: number, beat: number): Piece[] {
  const wide = w > 760;
  const v = wide ? { x: w * 0.43, y: h * 0.1, w: w * 0.545, h: h * 0.76 } : { x: 18, y: h * 0.4, w: w - 36, h: h * 0.44 };
  const unit = Math.min(v.w, v.h), cx = v.x + v.w / 2, cy = v.y + v.h / 2;
  const all = Array.from({ length: count }, (_, i) => i);

  if (scene === "start") {
    // A quilt. A few patches turn on every beat.
    const cols = wide ? 8 : 8, rows = 5, k = Math.min(v.w / cols, v.h / rows), kinds: Shape[] = ["quarter", "half", "circle", "leaf", "triangle", "quarter", "leaf"];
    return all.map((i) => ({ x: v.x + v.w - cols * k + (i % cols) * k, y: cy - (rows * k) / 2 + Math.floor(i / cols) * k, w: k, h: k, shape: kinds[(i * 5 + (i >> 3)) % 7], color: paints[(i * 7 + (i >> 2)) % 6], turn: ((i * 3) % 4) * 90 + Math.floor((beat + (i * 7) % 5) / 5) * 90 }));
  }
  if (scene === "year") {
    // Each bar is a stack of blocks, more for the bigger months.
    const most = Math.max(...months.map((m) => m[1])), each = months.map((m) => 1 + Math.round((m[1] / most) * 9)), left = wide ? w * 0.026 : 18, step = (w - left * 2) / months.length, floor = h - (wide ? 120 : 140), tall = h * (wide ? 0.62 : 0.4);
    let spare = count - each.reduce((a, b) => a + b, 0);
    each[12] += Math.max(0, spare); while (spare < 0) { each[each.indexOf(Math.max(...each))]--; spare++; }
    return months.flatMap(([, n], m) => Array.from({ length: each[m] }, (_, k): Piece => {
      const H = Math.max(6, (n / most) * tall), b = H / each[m];
      return { x: left + m * step + 3, y: floor - b * (k + 1), w: step - 6, h: b + 0.5, shape: k === each[m] - 1 && H > 40 ? "half" : "square", color: [yellow, "var(--on-pulse)", pink, mint][(m + k) % 4] };
    }));
  }
  if (scene === "hour") {
    const most = Math.max(...hours);
    return all.map((i) => {
      if (i < 24) {
        const H = unit * (0.12 + 0.28 * (hours[i] / most)), W = unit * 0.095, a = (i / 24) * Math.PI * 2 - Math.PI / 2, far = unit * 0.11 + H / 2;
        return { x: cx + Math.cos(a) * far - W / 2, y: cy + Math.sin(a) * far - H / 2, w: W, h: H, shape: "petal", turn: i * 15, color: hours[i] === most ? yellow : [coral, pink, lilac][i % 3], z: hours[i] === most ? 3 : 1 };
      }
      const r = unit * (0.2 - (i - 24) * 0.012);
      return { x: cx - r / 2, y: cy - r / 2, w: r, h: r, shape: i % 2 ? "circle" : "triangle", color: i % 2 ? yellow : "#1b1b2e", turn: beat * 30 + i * 20, z: 4 };
    });
  }
  if (scene === "top") {
    const row = v.h / top.length;
    return all.map((i) => {
      const p = top[i % 5], k = Math.floor(i / 5), W = v.w * (0.2 + 0.8 * (p.commits / top[0].commits)), H = row - 8, b = W / 8;
      return { x: v.x + k * b * 0.97 - (k === 7 ? H * 0.5 : 0), y: v.y + (i % 5) * row, w: k === 7 ? H : b + 0.5, h: H, shape: k === 7 ? "circle" : "square", color: k === 7 ? yellow : [coral, pink, lilac, yellow, mint][i % 5], turn: 0 };
    });
  }
  if (scene === "snitchy") {
    // The pigeon, in paper. Numbers are shares of a 100 by 100 box.
    const k = unit * 1.06 / 100, x0 = v.x + v.w - 96 * k, y0 = h - (wide ? 0 : 66) - 100 * k, nod = beat % 6 === 0 ? 3 : 0;
    const p = (x: number, y: number, W: number, H: number, shape: Shape, color: string, turn = 0, z = 1): Piece => ({ x: x0 + x * k, y: y0 + y * k, w: W * k, h: H * k, shape, color, turn, z });
    const parts = [
      p(24, 58, 66, 44, "half", yellow, 0, 2), p(36, 44, 42, 34, "square", "#5b6fb5", 0, 1), p(34, 9 + nod, 46, 46, "circle", lilac, 0, 3),
      p(12, 27 + nod, 26, 17, "triangle", coral, -90, 2), p(42, 22 + nod, 17, 17, "circle", "#fff", 0, 4), p(44, 27 + nod, 9, 9, "circle", "#1b1b2e", 0, 5), p(40, 19 + nod, 22, 10, "half", "#1b1b2e", 14, 6),
      p(38, 56, 24, 30, "triangle", coral, 180, 4), p(56, 56, 24, 30, "triangle", coral, 180, 4), p(53, 76, 5, 5, "circle", "#1b1b2e", 0, 5), p(53, 87, 5, 5, "circle", "#1b1b2e", 0, 5),
      p(6, 46, 11, 32, "petal", lilac, -28, 5), p(13, 42, 11, 34, "petal", lilac, -10, 5), p(21, 44, 11, 32, "petal", lilac, 10, 5), p(12, 70, 24, 26, "circle", yellow, 0, 4), p(46, 50, 24, 9, "half", "#33a07b", 180, 3),
    ];
    // The rest is what it's watching: small packets flying by.
    return all.map((i) => parts[i] ?? { x: v.x - w * 0.02 + ((i * 97 + beat * 23) % 100) / 100 * v.w * 0.6, y: v.y + ((i * 53) % 90) / 100 * v.h * 0.5, w: 16, h: 16, shape: (["circle", "square", "triangle"] as const)[i % 3], color: paints[i % 4], turn: beat * 45, z: 0 });
  }
  const H = v.h * 0.94, W = H * 0.8, k = W / 8;
  return all.map((i) => ({ x: cx - W / 2 + (i % 8) * k, y: cy - H / 2 + Math.floor(i / 8) * k, w: k, h: k, shape: (["quarter", "leaf", "circle", "half"] as const)[(i * 3 + (i >> 3)) % 4], color: [yellow, coral, green, "#1b1b2e", lilac][(i * 3 + (i >> 3)) % 5], turn: ((i * 5) % 4) * 90 + Math.floor((beat + (i % 4)) / 4) * 90, z: 3 }));
}

/** Forty pieces of colored paper. They never leave, they rebuild themselves into the next picture. */
export function Paper({ scene, size: { w, h }, seconds }: WorldProps) {
  const [beat, setBeat] = useState(0);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => setBeat((b) => b + 1), 700);
    return () => clearInterval(timer);
  }, []);
  const [back, color] = backs[scene];
  const { title, text } = words[scene];
  return (
    <div className={s.paper} data-scene={scene} style={{ background: back, color }}>
      {lay(scene, w, h, beat).map((p, i) => (
        <i key={i} aria-hidden style={{ width: p.w, height: p.h, transform: `translate(${p.x}px, ${p.y}px) rotate(${p.turn ?? 0}deg)`, clipPath: shapes[p.shape], background: p.color, zIndex: p.z ?? 1, transitionDelay: `${(i * 37) % 260}ms` }} />
      ))}
      <div key={scene} className={s.words}><h2>{title}</h2><p>{text}</p></div>
      {scene === "year" && <div className={s.names}>{months.map(([m], i) => <span key={i}>{m}</span>)}</div>}
      <div key={`${scene}a`} className={s.area}>
        {scene === "top" && <ol className={s.rows}>{top.map((p) => <li key={p.name}>{p.name}<small>{p.commits}</small></li>)}</ol>}
        {scene === "you" && <div className={s.you}><h3>The visitor</h3><dl><div><dt>Time here</dt><dd>{seconds} seconds</dd></div><div><dt>Paper cuts</dt><dd>None</dd></div></dl></div>}
      </div>
    </div>
  );
}

"use client";

import { useEffect, useRef } from "react";

type Point = [number, number];

// A square pyramid with a small cap on top. Measured from the logo, so at rest it is the logo.
const height = 1.71;
const cap = 0.2;
const corners = [[0, -1], [1, 0], [0, 1], [-1, 0]];
const still = { turn: 0, tilt: -0.46 };

const line = (points: Point[]) => `M${points.map(([x, y]) => `${x.toFixed(2)} ${y.toFixed(2)}`).join("L")}`;

/** The outline around some points. */
function around(points: Point[]) {
  const sorted = points.toSorted((a, b) => a[0] - b[0] || a[1] - b[1]);
  const half = (list: Point[]) => {
    const out: Point[] = [];
    for (const p of list) {
      while (out.length > 1) {
        const [a, b] = out.slice(-2);
        if ((b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]) > 0) break;
        out.pop();
      }
      out.push(p);
    }
    return out.slice(0, -1);
  };
  return [...half(sorted), ...half(sorted.toReversed())];
}

function draw(turn: number, tilt: number) {
  const project = (x: number, y: number, z: number): Point => {
    const rx = x * Math.cos(turn) + z * Math.sin(turn);
    const rz = z * Math.cos(turn) - x * Math.sin(turn);
    const depth = 14 / (14 + y * Math.sin(tilt) + rz * Math.cos(tilt));
    return [100 + rx * 88 * depth, 80 - (y * Math.cos(tilt) - rz * Math.sin(tilt)) * 88 * depth];
  };
  const top = height / 2;
  const base = corners.map(([x, z]) => project(x, -top, z));
  const ring = corners.map(([x, z]) => project(x * cap, top - height * cap, z * cap));
  return {
    body: `${line(base)}Z${base.map((b, i) => line([ring[i], b])).join("")}`,
    // The cap hides what is behind it.
    cap: `${line(around([project(0, top, 0), ...ring]))}Z`,
  };
}

const start = draw(still.turn, still.tilt);

/** The logo in 3D. It turns with the pointer, and settles back into the logo when the pointer leaves. */
export function Pyramid({ className, weight = 7 }: { className?: string; weight?: number }) {
  const body = useRef<SVGPathElement>(null);
  const top = useRef<SVGPathElement>(null);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const now = { ...still };
    let to = still;
    let frame = 0;
    const tick = () => {
      now.turn += (to.turn - now.turn) * 0.09;
      now.tilt += (to.tilt - now.tilt) * 0.09;
      const next = draw(now.turn, now.tilt);
      body.current?.setAttribute("d", next.body);
      top.current?.setAttribute("d", next.cap);
      frame = Math.abs(to.turn - now.turn) + Math.abs(to.tilt - now.tilt) > 0.001 ? requestAnimationFrame(tick) : 0;
    };
    const go = (place: typeof still) => {
      to = place;
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "mouse") go({ turn: (e.clientX / innerWidth - 0.5) * 3.1, tilt: still.tilt + (e.clientY / innerHeight - 0.5) * 0.6 });
    };
    const onLeave = () => go(still);
    addEventListener("pointermove", onMove);
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <svg className={className} viewBox="0 0 200 200" overflow="visible" fill="none" stroke="currentColor" strokeWidth={weight} strokeLinejoin="round" strokeLinecap="round" aria-hidden>
      <path ref={body} d={start.body} />
      <path ref={top} d={start.cap} fill="var(--hero)" />
    </svg>
  );
}

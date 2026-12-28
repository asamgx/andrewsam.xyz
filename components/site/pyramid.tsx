"use client";

import { useEffect, useRef } from "react";

const apex = [0, 1.05, 0];
const base = [[1, -0.55, 0], [0, -0.55, 1], [-1, -0.55, 0], [0, -0.55, -1]];
const edges = [...base.map((b) => [apex, b]), ...base.map((b, i) => [b, base[(i + 1) % 4]])];

function draw(turn: number, tilt: number) {
  const project = ([x, y, z]: number[]) => {
    const rx = x * Math.cos(turn) + z * Math.sin(turn);
    const rz = -x * Math.sin(turn) + z * Math.cos(turn);
    const ry = y * Math.cos(tilt) - rz * Math.sin(tilt);
    const depth = 4.6 / (4.6 + y * Math.sin(tilt) + rz * Math.cos(tilt));
    return `${(100 + rx * 82 * depth).toFixed(2)} ${(108 - ry * 82 * depth).toFixed(2)}`;
  };
  return edges.map(([a, b]) => `M${project(a)}L${project(b)}`).join("");
}

/** The logo as a real 3D wireframe that turns with the pointer. */
export function Pyramid({ className, weight = 7 }: { className?: string; weight?: number }) {
  const path = useRef<SVGPathElement>(null);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let turn = 0.5, tilt = -0.3, toTurn = 0.5, toTilt = -0.3, frame = 0;
    const tick = () => {
      turn += (toTurn - turn) * 0.09;
      tilt += (toTilt - tilt) * 0.09;
      path.current?.setAttribute("d", draw(turn, tilt));
      frame = Math.abs(toTurn - turn) + Math.abs(toTilt - tilt) > 0.001 ? requestAnimationFrame(tick) : 0;
    };
    const onMove = (e: PointerEvent) => {
      toTurn = (e.clientX / innerWidth) * 3.1;
      toTilt = -0.55 + (e.clientY / innerHeight) * 0.6;
      if (!frame) frame = requestAnimationFrame(tick);
    };
    addEventListener("pointermove", onMove);
    return () => {
      removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <svg className={className} viewBox="0 0 200 200" aria-hidden>
      <path ref={path} d={draw(0.5, -0.3)} fill="none" stroke="currentColor" strokeWidth={weight} strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  );
}

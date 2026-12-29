"use client";

import { useEffect, type RefObject } from "react";
import s from "./moves.module.css";

/** Ways the words can move. Andrew is choosing, see player.tsx. */
export const moves = { now: "As it is", beat: "Beat", rubber: "Rubber", zoom: "Zoom" } as const;
export type Move = keyof typeof moves;

const narrow = 74, wide = 125, near = 0.24;

/** Letters widen near the pointer. When it is still, or on a phone, something invisible strolls past them instead. */
export function useRubber(stage: RefObject<HTMLElement | null>, on: boolean, paused: boolean) {
  useEffect(() => {
    if (!on || paused || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0, x = 0.5, y = 0.5, moved = -9999;
    const widths = new WeakMap<HTMLElement, number>();
    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      const idle = now - moved > 1800;
      const px = (idle ? 0.35 + 0.42 * Math.sin(now / 1100) : x) * innerWidth;
      const py = y * innerHeight;
      const letters = [...(stage.current?.querySelectorAll<HTMLElement>(`section:not([inert]) .${s.letter}`) ?? [])];
      // Read everything first, then write, so the page is only measured once.
      const goals = letters.map((el) => {
        const r = el.getBoundingClientRect();
        const dx = (r.left + r.width / 2 - px) / innerWidth, dy = idle ? 0 : (r.top + r.height / 2 - py) / innerHeight / 1.6;
        return narrow + (wide - narrow) * Math.exp(-(dx * dx + dy * dy) / (near * near));
      });
      letters.forEach((el, i) => {
        const before = widths.get(el) ?? 100;
        const next = before + (goals[i] - before) * 0.12;
        widths.set(el, next);
        if (Math.abs(next - before) > 0.05) el.style.fontStretch = `${next.toFixed(1)}%`;
      });
    };
    frame = requestAnimationFrame(tick);
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x = e.clientX / innerWidth;
      y = e.clientY / innerHeight;
      moved = performance.now();
    };
    addEventListener("pointermove", onMove);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("pointermove", onMove);
    };
  }, [stage, on, paused]);
}

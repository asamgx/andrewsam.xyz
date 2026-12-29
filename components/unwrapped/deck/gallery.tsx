"use client";

import { useEffect, useRef, useState } from "react";
import { Back } from "./card";
import { layouts, PhotoCard, type Layout } from "./photo";
import { shot as deck } from "./shots";
import s from "./gallery.module.css";

/** A card you can hold: it leans and shines with the pointer, and springs back. */
function Held({ card, layout, big, flipped, onPick }: { card: (typeof deck)[number]; layout: Layout; big?: boolean; flipped?: boolean; onPick: () => void }) {
  const el = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const node = el.current;
    if (!node || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0, held = false, last = 0;
    // Springs: where it is, how fast it moves and where it should be.
    const v = { x: 0.5, y: 0.5, on: 0 }, speed = { x: 0, y: 0, on: 0 }, to = { x: 0.5, y: 0.5, on: 0 };
    const tick = (now: number) => {
      const dt = Math.min(2, (now - last) / 16.7 || 1);
      last = now;
      if (big && !held) { to.x = 0.5 + 0.3 * Math.sin(now / 1100); to.y = 0.5 + 0.22 * Math.cos(now / 1500); to.on = 0.75; }
      let busy = held || !!big;
      for (const k of ["x", "y", "on"] as const) {
        speed[k] = (speed[k] + (to[k] - v[k]) * 0.055 * dt) * 0.8 ** dt;
        v[k] += speed[k] * dt;
        if (Math.abs(speed[k]) + Math.abs(to[k] - v[k]) > 0.002) busy = true;
        node.style.setProperty(`--${k}`, v[k].toFixed(4));
      }
      frame = busy ? requestAnimationFrame(tick) : 0;
    };
    const wake = () => { if (!frame) { last = performance.now(); frame = requestAnimationFrame(tick); } };
    const move = (e: PointerEvent) => {
      const r = node.getBoundingClientRect();
      held = true;
      to.x = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)); to.y = Math.max(0, Math.min(1, (e.clientY - r.top) / r.height)); to.on = 1;
      wake();
    };
    const leave = () => { held = false; to.x = to.y = 0.5; to.on = 0; wake(); };
    node.addEventListener("pointermove", move);
    node.addEventListener("pointerleave", leave);
    if (big) wake();
    return () => { cancelAnimationFrame(frame); node.removeEventListener("pointermove", move); node.removeEventListener("pointerleave", leave); };
  }, [big]);
  return (
    <button ref={el} className={s.held} onClick={onPick} aria-label={big ? `Turn over ${card.title}` : `Pick up ${card.title}`}>
      <span className={s.lean}><span className={s.flip} data-flipped={flipped}><span className={s.side}><PhotoCard card={card} layout={layout} /></span><span className={`${s.side} ${s.back}`}><Back /></span></span></span>
    </button>
  );
}

export function Gallery({ className }: { className: string }) {
  const [layout, setLayout] = useState<Layout>("full");
  const [open, setOpen] = useState<number | null>(null);
  const [flipped, setFlipped] = useState(false);
  const show = (i: number | null) => { setOpen(i); setFlipped(false); };
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (open === null) return;
      if (e.key === "Escape") show(null);
      if (e.key === "ArrowRight") show((open + 1) % deck.length);
      if (e.key === "ArrowLeft") show((open - 1 + deck.length) % deck.length);
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open]);
  return (
    <main className={`${s.gallery} ${className}`}>
      <div className={s.grid} inert={open !== null}>{deck.map((card, i) => <Held key={card.id} card={card} layout={layout} onPick={() => show(i)} />)}</div>
      {open !== null && (
        <div className={s.big} style={{ "--table": deck[open].back } as React.CSSProperties} onClick={(e) => e.target === e.currentTarget && show(null)}>
          <div key={open} className={s.stand}><Held big card={deck[open]} layout={layout} flipped={flipped} onPick={() => setFlipped(!flipped)} /></div>
          <button className={s.close} onClick={() => show(null)}>Put it back</button>
        </div>
      )}
      <nav className={s.pick} aria-label="Card layout">{(Object.keys(layouts) as Layout[]).map((x) => <button key={x} aria-pressed={x === layout} onClick={() => setLayout(x)}>{layouts[x]}</button>)}</nav>
    </main>
  );
}

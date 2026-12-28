"use client";

import { useState } from "react";
import { views } from "./views";
import s from "./switches.module.css";

type SwitchProps = { at: number; go: (to: number) => void };

const last = views.length - 1;

/** "I have 10 seconds / a minute / all day". The view changes when you let go. */
export function Time({ at, go }: SwitchProps) {
  const [drag, setDrag] = useState<number | null>(null);
  const value = drag ?? at;
  const near = Math.round(value);
  const drop = () => {
    if (drag === null) return;
    setDrag(null);
    go(near);
  };
  return (
    <label className={s.time}>
      <span>I have <strong key={near}>{views[near].time}</strong></span>
      <input
        type="range" min={0} max={last} step={0.01} value={value}
        aria-valuetext={`${views[near].time}, ${views[near].name}`}
        onChange={(e) => setDrag(Number(e.target.value))}
        onPointerUp={drop} onPointerCancel={drop} onBlur={drop}
        onKeyDown={(e) => {
          const step = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key];
          if (!step) return;
          e.preventDefault();
          go(Math.min(last, Math.max(0, at + step)));
        }}
      />
    </label>
  );
}

/** Three tiny pages, fanned out like cards. Pick one and it comes to the front. */
export function Pages({ at, go }: SwitchProps) {
  return (
    <div className={s.pages} role="group" aria-label="Resume view">
      {views.map((v, i) => (
        <button key={v.id} data-view={v.id} aria-pressed={i === at} aria-label={v.name} onClick={() => go(i)}>
          <span aria-hidden>{Array.from({ length: 5 }, (_, n) => <i key={n} />)}</span>
          <em aria-hidden>{v.name}</em>
        </button>
      ))}
    </div>
  );
}

/** A mode dial, like the one on top of a camera. */
export function Dial({ at, go }: SwitchProps) {
  return (
    <div className={s.dial} role="group" aria-label="Resume view">
      {views.map((v, i) => <button key={v.id} aria-pressed={i === at} onClick={() => go(i)}>{v.name}</button>)}
      <button className={s.knob} style={{ rotate: `${(at - 1) * 52}deg` }} onClick={() => go((at + 1) % views.length)} aria-label="Turn to the next view"><i /></button>
    </div>
  );
}

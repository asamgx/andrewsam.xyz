"use client";

import { useEffect, useReducer, useState } from "react";
import { take } from "./limits";
import s from "./token-bucket.module.css";

type State = { tokens: number; last: number; log: boolean[] };
type Action = { now: number; send: number; capacity: number; rate: number };

function step(state: State, { now, send, capacity, rate }: Action): State {
  let bucket = { tokens: Math.min(capacity, state.tokens + ((now - state.last) / 1000) * rate), last: now };
  const log = [...state.log];
  for (let i = 0; i < send; i++) {
    const next = take(bucket, now, capacity, rate);
    bucket = next.bucket;
    log.push(next.ok);
  }
  return { ...bucket, log: log.slice(-40) };
}

/** A working token bucket to play with. Runs the same code the post explains. */
export function TokenBucket() {
  const [capacity, setCapacity] = useState(10);
  const [rate, setRate] = useState(2);
  const [state, act] = useReducer(step, { tokens: 10, last: 0, log: [] });
  const full = state.tokens >= capacity;

  useEffect(() => {
    if (full) return;
    const timer = setInterval(() => act({ now: performance.now(), send: 0, capacity, rate }), 100);
    return () => clearInterval(timer);
  }, [full, capacity, rate]);

  const send = (n: number) => act({ now: performance.now(), send: n, capacity, rate });
  return (
    <figure className={s.demo}>
      <figcaption>A real bucket. Try to empty it.</figcaption>
      <div className={s.tokens} role="img" aria-label={`${Math.floor(state.tokens)} of ${capacity} tokens left`}>
        {[...Array(capacity).keys()].map((i) => <i key={i} style={{ "--full": Math.max(0, Math.min(1, state.tokens - i)) } as React.CSSProperties} />)}
      </div>
      <div className={s.send}>
        <button onClick={() => send(1)}>Send 1 request</button>
        <button onClick={() => send(8)}>Send 8 at once</button>
      </div>
      <label>Bucket size <b>{capacity}</b><input type="range" min={1} max={20} value={capacity} onChange={(e) => setCapacity(Number(e.target.value))} /></label>
      <label>Refill <b>{rate} a second</b><input type="range" min={1} max={10} value={rate} onChange={(e) => setRate(Number(e.target.value))} /></label>
      <p aria-live="polite">{state.log.length ? `Last ${state.log.length}: ${state.log.filter(Boolean).length} allowed, ${state.log.filter((x) => !x).length} refused` : "Nothing sent yet"}</p>
      <div className={s.log} aria-hidden>{state.log.map((ok, i) => <span key={i} data-ok={ok}>{ok ? "✓" : "×"}</span>)}</div>
    </figure>
  );
}

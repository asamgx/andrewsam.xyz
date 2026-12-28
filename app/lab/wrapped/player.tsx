"use client";

import { useEffect, useReducer, useRef, useState } from "react";
import { stories, type Visit } from "./data";
import { Story } from "./stories";
import s from "./player.module.css";

type State = {
  /** The story on screen, with the one it is covering underneath. */
  layers: { i: number; id: number }[];
  touched: boolean;
  startedAt: number;
  visit: Visit;
};
type Action = { type: "go"; to: number; now: number } | { type: "use"; change: (v: Visit) => Partial<Visit> };

function reduce(state: State, action: Action): State {
  if (action.type === "use") return { ...state, touched: true, visit: { ...state.visit, ...action.change(state.visit) } };
  const last = state.layers[state.layers.length - 1];
  if (action.to === last.i || !stories[action.to]) return state;
  const startedAt = state.startedAt || action.now;
  const seconds = stories[action.to].id === "you" ? Math.max(1, Math.round((action.now - startedAt) / 1000)) : state.visit.seconds;
  return { layers: [last, { i: action.to, id: last.id + 1 }], touched: false, startedAt, visit: { ...state.visit, seconds } };
}

const find = (id: string) => stories.findIndex((x) => x.id === id);

export function Player({ className }: { className: string }) {
  const [state, dispatch] = useReducer(reduce, { layers: [{ i: 0, id: 0 }], touched: false, startedAt: 0, visit: { seconds: 0, gossip: 0 } });
  const [paused, setPaused] = useState(false);
  const [pressing, setPressing] = useState(false);
  const menu = useRef<HTMLDialogElement>(null);
  const press = useRef({ at: 0, x: 0, y: 0 });
  const wheel = useRef(0);
  const now = state.layers[state.layers.length - 1];
  const story = stories[now.i];

  const go = (to: number) => dispatch({ type: "go", to, now: Date.now() });

  // Every story has its own link, such as #simroll.
  useEffect(() => {
    const read = () => dispatch({ type: "go", to: find(location.hash.slice(1)), now: Date.now() });
    read();
    addEventListener("hashchange", read);
    return () => removeEventListener("hashchange", read);
  }, []);
  useEffect(() => {
    if (now.id) history.replaceState(history.state, "", `#${story.id}`);
  }, [now.id, story.id]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (menu.current?.open || e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === "ArrowRight") dispatch({ type: "go", to: now.i + 1, now: Date.now() });
      if (e.key === "ArrowLeft") dispatch({ type: "go", to: now.i - 1, now: Date.now() });
      if (e.key === " " && !(e.target as Element).closest("button, a")) {
        e.preventDefault();
        setPaused((p) => !p);
      }
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [now.i]);

  const stopped = paused || pressing;

  return (
    <main
      className={`${s.player} ${className}`}
      style={{ color: `var(${story.ink})` }}
      onWheel={(e) => {
        const by = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
        if (menu.current?.open || Math.abs(by) < 12) return;
        // One story per scroll gesture, however long the trackpad keeps coasting.
        const quiet = e.timeStamp - wheel.current > 160;
        wheel.current = e.timeStamp;
        if (quiet) go(now.i + Math.sign(by));
      }}
    >
      <div
        className={s.stage}
        onPointerDown={(e) => {
          press.current = { at: e.timeStamp, x: e.clientX, y: e.clientY };
          setPressing(true);
        }}
        onPointerUp={() => setPressing(false)}
        onPointerCancel={() => setPressing(false)}
        onPointerLeave={() => setPressing(false)}
        onTouchEnd={(e) => {
          const dx = e.changedTouches[0].clientX - press.current.x;
          if (Math.abs(dx) > 50) go(now.i - Math.sign(dx));
        }}
        onClick={(e) => {
          const held = e.timeStamp - press.current.at > 350;
          const moved = Math.abs(e.clientX - press.current.x) > 12;
          if (held || moved || (e.target as Element).closest("button, a")) return;
          go(now.i + (e.clientX < innerWidth * 0.3 ? -1 : 1));
        }}
      >
        {state.layers.map(({ i, id }) => (
          <section
            key={id}
            className={s.layer}
            data-first={id === 0}
            inert={id !== now.id}
            aria-label={stories[i].title}
            style={{ background: `var(${stories[i].bg})`, color: `var(${stories[i].ink})` }}
          >
            <Story id={stories[i].id} visit={state.visit} go={(to) => go(find(to))} use={(change) => dispatch({ type: "use", change })} />
          </section>
        ))}
      </div>

      <header className={s.top}>
        <div className={s.progress} aria-hidden>
          {stories.map((x, i) => (
            <i key={x.id}>
              {i <= now.i && (
                <b
                  key={i === now.i ? now.id : "done"}
                  data-running={i === now.i && !!x.seconds && !state.touched}
                  style={{ animationDuration: `${x.seconds}s`, animationPlayState: stopped ? "paused" : "running" }}
                  onAnimationEnd={() => go(now.i + 1)}
                />
              )}
            </i>
          ))}
        </div>
        <div className={s.bar}>
          <button onClick={() => go(0)}>Andrew, unwrapped</button>
          <span>
            <button onClick={() => setPaused(!paused)}>{paused ? "Play" : "Pause"}</button>
            <button onClick={() => { setPaused(true); menu.current?.showModal(); }}>All stories</button>
          </span>
        </div>
      </header>

      <p className={s.quiet} aria-live="polite">{story.title}, {now.i + 1} of {stories.length}</p>
      {now.i > 0 && <button className={`${s.step} ${s.back}`} onClick={() => go(now.i - 1)}>Back</button>}
      {now.i < stories.length - 1 && now.i > 0 && <button className={`${s.step} ${s.next}`} onClick={() => go(now.i + 1)}>Next</button>}

      <dialog ref={menu} className={s.menu} aria-label="All stories" onClose={() => setPaused(false)} onClick={(e) => e.target === e.currentTarget && menu.current?.close()}>
        <div>
          <button className={s.close} onClick={() => menu.current?.close()}>Close</button>
          <ul>
            {stories.map((x, i) => (
              <li key={x.id}>
                <button aria-current={i === now.i ? "true" : undefined} onClick={() => { menu.current?.close(); go(i); }}>{x.title}</button>
              </li>
            ))}
          </ul>
          <p>In a hurry? <a href="/lab/full">See it as a normal page</a></p>
        </div>
      </dialog>
    </main>
  );
}

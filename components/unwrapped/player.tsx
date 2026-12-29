"use client";

import { useEffect, useLayoutEffect, useReducer, useRef, useState } from "react";
import { useCut, useLook } from "./cut";
import { useClose } from "./door";
import { hours, months } from "@/content/numbers";
import { stories, type StoryId, type Visit } from "./data";
import { Glow } from "./glow";
import { Story } from "./stories";
import { useSwipe } from "./swipe";
import s from "./player.module.css";

type State = {
  /** The story on screen, with the one it is covering underneath. */
  layers: { story: StoryId; id: number }[];
  touched: boolean;
  startedAt: number;
  visit: Visit;
};
type Action = { type: "reset" } | { type: "go"; to: StoryId; now: number } | { type: "use"; change: (v: Visit) => Partial<Visit> };

const fresh: State = { layers: [{ story: "start", id: 0 }], touched: false, startedAt: 0, visit: { seconds: 0, gossip: 0 } };

function reduce(state: State, action: Action): State {
  if (action.type === "reset") return fresh;
  if (action.type === "use") return { ...state, touched: true, visit: { ...state.visit, ...action.change(state.visit) } };
  const last = state.layers[state.layers.length - 1];
  if (action.to === last.story) return state;
  const startedAt = state.startedAt || action.now;
  const seconds = action.to === "you" ? Math.max(1, Math.round((action.now - startedAt) / 1000)) : state.visit.seconds;
  return { layers: [last, { story: action.to, id: last.id + 1 }], touched: false, startedAt, visit: { ...state.visit, seconds } };
}

const clock = () => Date.now();

const byId = (id: string) => stories.find((x) => x.id === id);

// Two stories lend their numbers to the landscape behind them.
const scale = (n: readonly number[]) => n.map((v) => v / Math.max(...n));
const heights: Partial<Record<StoryId, number[]>> = { year: scale(months.map((m) => m[1])), hour: scale(hours) };

export function Player({ className }: { className: string }) {
  const [state, dispatch] = useReducer(reduce, fresh);
  const [paused, setPaused] = useState(false);
  const [pressing, setPressing] = useState(false);
  const menu = useRef<HTMLDialogElement>(null);
  const press = useRef({ at: 0, x: 0, y: 0 });
  const wheel = useRef(0);
  const now = state.layers[state.layers.length - 1];
  const story = byId(now.story) ?? stories[0];
  const cut = useCut();
  const glow = useLook() === "glow";
  const list = stories.filter((x) => cut.includes(x.id) || x.id === now.story);
  const i = list.findIndex((x) => x.id === now.story);
  const before = list[i - 1]?.id;
  const after = list[i + 1]?.id;

  const go = (to?: StoryId) => to && dispatch({ type: "go", to, now: clock() });

  const close = useClose();

  // Next.js keeps this page alive after someone leaves. Rewind it, so it opens from the start.
  useLayoutEffect(() => {
    const dialog = menu.current;
    return () => {
      dialog?.close();
      setPaused(false);
      dispatch({ type: "reset" });
    };
  }, []);

  // Every story has its own link, such as #simroll.
  useEffect(() => {
    const read = () => {
      const to = byId(location.hash.slice(1));
      if (to) dispatch({ type: "go", to: to.id, now: Date.now() });
    };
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
      const to = e.key === "ArrowRight" ? after : e.key === "ArrowLeft" ? before : undefined;
      if (to) dispatch({ type: "go", to, now: Date.now() });
      if (e.key === "Escape") close();
      if (e.key === " " && !(e.target as Element).closest("button, a")) {
        e.preventDefault();
        setPaused((p) => !p);
      }
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  });

  // On a phone the stories go up and down with the finger. CSS takes over from where it let go.
  const stage = useRef<HTMLDivElement>(null);
  const [came] = state.layers;
  const way = stories.findIndex((x) => x.id === came.story) > stories.findIndex((x) => x.id === now.story) ? "down" : "up";
  const drag = (px: number, settling: boolean) => {
    const layer = stage.current?.querySelector<HTMLElement>("section:not([inert])");
    if (!layer) return;
    layer.style.transition = settling ? "translate .3s cubic-bezier(.2, .8, .2, 1)" : "none";
    layer.style.translate = `0 ${px}px`;
    layer.style.setProperty("--let-go", `${px}px`);
  };
  const dragged = useRef(0);
  const swipe = useSwipe({
    move: (px) => { dragged.current = (px < 0 ? after : before) ? px : px * 0.2; drag(dragged.current, false); },
    end: (by) => {
      setPressing(false);
      const to = by > 0 ? after : by < 0 ? before : undefined;
      if (to) go(to);
      else drag(0, true);
    },
  });

  const stopped = paused || pressing;

  return (
    <main
      className={`${s.player} unwrapped ${className}`}
      style={{ color: `var(${story.ink})` }}
      onWheel={(e) => {
        const by = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
        if (menu.current?.open || Math.abs(by) < 12) return;
        // One story per scroll gesture, however long the trackpad keeps coasting.
        const quiet = e.timeStamp - wheel.current > 160;
        wheel.current = e.timeStamp;
        if (quiet) go(by > 0 ? after : before);
      }}
    >
      {glow && <Glow className={s.glow} view={story.glow} data={heights[story.id]} paused={paused} />}
      <div
        ref={stage}
        className={s.stage}
        data-way={way}
        {...swipe}
        onPointerDown={(e) => {
          press.current = { at: e.timeStamp, x: e.clientX, y: e.clientY };
          setPressing(true);
        }}
        onPointerUp={() => setPressing(false)}
        onPointerCancel={() => setPressing(false)}
        onPointerLeave={() => setPressing(false)}
        onTouchEnd={(e) => {
          swipe.onTouchEnd(e);
          const dx = e.changedTouches[0].clientX - press.current.x;
          if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(e.changedTouches[0].clientY - press.current.y)) go(dx < 0 ? after : before);
        }}
        onClick={(e) => {
          const held = e.timeStamp - press.current.at > 350;
          const moved = Math.hypot(e.clientX - press.current.x, e.clientY - press.current.y) > 12;
          if (held || moved || (e.target as Element).closest("button, a")) return;
          go(e.clientX < innerWidth * 0.3 ? before : after);
        }}
      >
        {state.layers.map((layer) => {
          const x = byId(layer.story) ?? stories[0];
          return (
            <section
              key={layer.id}
              className={s.layer}
              data-first={layer.id === 0}
              inert={layer.id !== now.id}
              aria-label={x.title}
              style={{ background: `var(${x.bg})`, color: `var(${x.ink})` }}
            >
              <Story id={x.id} visit={state.visit} go={(to) => go(to === "next" ? after : byId(to)?.id)} use={(change) => dispatch({ type: "use", change })} />
            </section>
          );
        })}
      </div>

      <header className={s.top}>
        <div className={s.progress} aria-hidden>
          {list.map((x, n) => (
            <i key={x.id}>
              {n <= i && (
                <b
                  key={n === i ? now.id : "done"}
                  data-running={n === i && !!x.seconds && !state.touched}
                  style={{ animationDuration: `${x.seconds}s`, animationPlayState: stopped ? "paused" : "running" }}
                  onAnimationEnd={() => go(after)}
                />
              )}
            </i>
          ))}
        </div>
        <div className={s.bar}>
          <button onClick={() => go("start")}>Andrew, unwrapped</button>
          <span>
            <button onClick={() => setPaused(!paused)}>{paused ? "Play" : "Pause"}</button>
            <button onClick={() => { setPaused(true); menu.current?.showModal(); }}>All stories</button>
            <button onClick={close}>Close</button>
          </span>
        </div>
      </header>

      <p className={s.quiet} aria-live="polite">{story.title}, {i + 1} of {list.length}</p>
      {before && <button className={`${s.step} ${s.back}`} onClick={() => go(before)}>Back</button>}
      {before && after && <button className={`${s.step} ${s.next}`} onClick={() => go(after)}>Next</button>}

      <dialog ref={menu} className={s.menu} aria-label="All stories" onClose={() => setPaused(false)} onClick={(e) => e.target === e.currentTarget && menu.current?.close()}>
        <div>
          <button className={s.close} onClick={() => menu.current?.close()}>Close</button>
          <ul>
            {list.map((x, n) => (
              <li key={x.id}>
                <button aria-current={n === i ? "true" : undefined} onClick={() => { menu.current?.close(); go(x.id); }}>{x.title}</button>
              </li>
            ))}
          </ul>
          {process.env.NODE_ENV === "development" && <p><a href="/unwrapped/pick">Choose what goes in</a></p>}
        </div>
      </dialog>
    </main>
  );
}

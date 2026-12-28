"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { flushSync } from "react-dom";
import { Dial, Pages, Time } from "./switches";
import { Sheet, views } from "./views";
import s from "./resume.module.css";
import "./morph.css";

// What visitors see when they arrive: the timeline.
const first = 1;
const switches = [["Time slider", Time], ["Stack of pages", Pages], ["Camera dial", Dial]] as const;

function subscribe(update: () => void) {
  addEventListener("hashchange", update);
  return () => removeEventListener("hashchange", update);
}

export function Resume() {
  const hash = useSyncExternalStore(subscribe, () => location.hash.slice(1), () => "");
  const linked = views.findIndex((v) => v.id === hash);
  const [chosen, setChosen] = useState<number | null>(null);
  const at = chosen ?? (linked < 0 ? first : linked);
  const [option, setOption] = useState(0);
  const { View } = views[at];
  const Switch = switches[option][1];

  function go(to: number) {
    if (to === at) return;
    const change = () => {
      flushSync(() => setChosen(to));
      scrollTo({ top: 0, behavior: "instant" });
    };
    // Every job flies to its place in the next view.
    if (document.startViewTransition && !matchMedia("(prefers-reduced-motion: reduce)").matches) document.startViewTransition(change);
    else change();
    history.replaceState(null, "", `#${views[to].id}`);
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.repeat) return;
      if (["1", "2", "3"].includes(e.key)) setOption(Number(e.key) - 1);
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className={s.resume}>
      <div className={s.view}><View /></div>
      {views[at].id !== "paper" && <div className={s.print}><Sheet /></div>}
      <div className={s.switch}><Switch at={at} go={go} /></div>
      <div className={s.lab} role="group" aria-label="Demo: ways to switch">
        {switches.map(([name], i) => <button key={name} aria-pressed={i === option} onClick={() => setOption(i)}>{i + 1} {name}</button>)}
      </div>
    </div>
  );
}

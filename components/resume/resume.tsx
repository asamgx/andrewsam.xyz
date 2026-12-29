"use client";

import { useState, useSyncExternalStore } from "react";
import { flushSync } from "react-dom";
import { settings } from "@/content/settings";
import { Time } from "./time";
import { Sheet, views } from "./views";
import s from "./resume.module.css";
import "./morph.css";

// What visitors see when they arrive.
const first = views.findIndex((v) => v.id === settings.resume);

function subscribe(update: () => void) {
  addEventListener("hashchange", update);
  return () => removeEventListener("hashchange", update);
}

export function Resume() {
  const hash = useSyncExternalStore(subscribe, () => location.hash.slice(1), () => "");
  const linked = views.findIndex((v) => v.id === hash);
  const [chosen, setChosen] = useState<number | null>(null);
  const at = chosen ?? (linked < 0 ? first : linked);
  const { View } = views[at];

  function go(to: number) {
    if (to === at) return;
    const change = () => {
      flushSync(() => setChosen(to));
      scrollTo({ top: 0, behavior: "instant" });
    };
    // Every job flies to its place in the next view.
    if (document.startViewTransition && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const root = document.documentElement.dataset;
      root.flying = "";
      document.startViewTransition(change).finished.finally(() => { delete root.flying; });
    } else change();
    history.replaceState(null, "", `#${views[to].id}`);
  }

  return (
    <div className={s.resume}>
      <div className={s.view}><View /></div>
      {views[at].id !== "paper" && <div className={s.print}><Sheet /></div>}
      <div className={`${s.switch} resume-switch`}><Time at={at} go={go} /></div>
    </div>
  );
}

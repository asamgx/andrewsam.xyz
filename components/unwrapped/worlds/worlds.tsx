"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { me } from "@/content/me";
import { total } from "@/content/numbers";
import { peak, say } from "@/content/unwrapped";
import { Cards } from "./cards";
import { Dots } from "./dots";
import { Paper } from "./paper";
import s from "./worlds.module.css";

/** The same six stories in every world. */
export const scenes = ["start", "year", "hour", "top", "snitchy", "you"] as const;
export type Scene = (typeof scenes)[number];
export type WorldProps = { scene: Scene; size: { w: number; h: number }; seconds: number };

export const words: Record<Scene, { title: string; text: string }> = {
  start: { title: `${me.first}, unwrapped`, text: say.start.line },
  year: { title: total.toLocaleString("en"), text: say.year },
  hour: { title: peak, text: say.hour },
  top: { title: "My top projects", text: say.top },
  snitchy: { title: "Snitchy", text: say.snitchy },
  you: { title: "Enough about me. Here’s you.", text: "Made in your browser. Nothing was sent or stored." },
};

const worlds = {
  dots: { name: "4,139 dots", View: Dots },
  paper: { name: "Cut paper", View: Paper },
  cards: { name: "Card pack", View: Cards },
};
type World = keyof typeof worlds;

const watch = (update: () => void) => {
  addEventListener("resize", update);
  return () => removeEventListener("resize", update);
};

export function Worlds({ className }: { className: string }) {
  const [world, setWorld] = useState<World>("dots");
  const [i, setI] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const began = useRef(0);
  const at = useSyncExternalStore(watch, () => `${innerWidth}x${innerHeight}`, () => "");
  const [w, h] = at.split("x").map(Number);
  const scene = scenes[i];
  const { View } = worlds[world];

  function go(by: number) {
    const next = Math.max(0, Math.min(scenes.length - 1, i + by));
    began.current ||= Date.now();
    setSeconds(Math.max(1, Math.round((Date.now() - began.current) / 1000)));
    setI(next);
  }
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  });

  return (
    <main className={`${s.worlds} ${className}`} onClick={(e) => { if (!(e.target as Element).closest("nav, a, button")) go(e.clientX < innerWidth * 0.25 ? -1 : 1); }}>
      {at && <View key={world} scene={scene} size={{ w, h }} seconds={seconds} />}
      <nav className={s.pick}>
        {(Object.keys(worlds) as World[]).map((x) => <button key={x} aria-pressed={x === world} onClick={() => { setWorld(x); setI(0); }}>{worlds[x].name}</button>)}
        <span>{i + 1}/{scenes.length}</span>
      </nav>
    </main>
  );
}

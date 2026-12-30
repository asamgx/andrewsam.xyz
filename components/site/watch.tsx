"use client";

import { useState } from "react";
import { moods } from "@/content/projects";
import s from "./watch.module.css";

/** A tiny version of wtfsiw: pick a mood, get an answer. */
export function Watch() {
  const [mood, setMood] = useState(0);
  const [pick, setPick] = useState(0);
  const title = moods[mood].films[pick];
  return (
    <div className={s.watch}>
      <p className={s.title} key={title} aria-live="polite">{title}</p>
      <div className={s.moods}>
        {moods.map(({ name, films }, i) => (
          <button
            key={name}
            aria-pressed={mood === i}
            onClick={() => {
              setPick(mood === i ? (pick + 1) % films.length : 0);
              setMood(i);
            }}
          >
            {name}
          </button>
        ))}
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import { moods } from "@/content/projects";
import s from "./watch.module.css";

/** A tiny version of wtfsiw: pick a mood, get an answer. */
export function Watch({ onPick }: { onPick?: (title: string) => void }) {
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
              const next = mood === i ? (pick + 1) % films.length : 0;
              setPick(next);
              onPick?.(films[next]);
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

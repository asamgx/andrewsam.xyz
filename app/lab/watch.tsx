"use client";

import { useState } from "react";
import { moods } from "./content";
import s from "./watch.module.css";

/** A tiny version of wtfsiw: pick a mood, get an answer. */
export function Watch({ onPick }: { onPick?: (title: string) => void }) {
  const [mood, setMood] = useState(0);
  const [pick, setPick] = useState(0);
  const title = moods[mood][1][pick];
  return (
    <div className={s.watch}>
      <p className={s.title} key={title} aria-live="polite">{title}</p>
      <div className={s.moods}>
        {moods.map(([name], i) => (
          <button
            key={name}
            aria-pressed={mood === i}
            onClick={() => {
              const next = mood === i ? (pick + 1) % 3 : 0;
              setPick(next);
              onPick?.(moods[i][1][next]);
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

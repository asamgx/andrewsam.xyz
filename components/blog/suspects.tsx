"use client";

import { useState } from "react";
import s from "./post.module.css";

// Snitchy's example data.
const suspects = [
  { name: "nsurlsessiond", speed: 5.8, who: "macOS background downloads", why: "Transferring Apple Intelligence models, 66% done.", sure: "Known" },
  { name: "git", speed: 0.99, who: "git, inside Ghostty", why: "Talking to a server in Germany.", sure: "Likely" },
  { name: "Menu Weather", speed: 0.02, who: "Menu Weather", why: "Runs from the Downloads folder, and just used a network it never used before.", sure: "Worth a look" },
];

export function Suspects() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <figure className={s.suspects}>
      <figcaption>Three things are using this Mac&apos;s network. Tap one to question it.</figcaption>
      {suspects.map((x, i) => (
        <button key={x.name} aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)}>
          <i style={{ width: `${Math.max(4, Math.sqrt(x.speed / 5.8) * 100)}%` }} />
          <strong>{open === i ? x.who : x.name}</strong>
          <span>{x.speed} MB/s</span>
          {open === i && <em>{x.why} <b>{x.sure}.</b></em>}
        </button>
      ))}
    </figure>
  );
}

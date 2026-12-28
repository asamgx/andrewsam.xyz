"use client";

import { useState } from "react";
import s from "./pieces.module.css";

type Side = { src: string; name: string };

/** Two pictures of the same size, with a handle to drag between them. */
export function Compare({ before, after, alt }: { before: Side; after: Side; alt: string }) {
  const [at, setAt] = useState(50);
  return (
    <figure className={s.compare} style={{ "--at": `${at}%` } as React.CSSProperties}>
      {/* eslint-disable-next-line @next/next/no-img-element -- the size of a post's picture is not known here */}
      <img src={before.src} alt={alt} />
      {/* eslint-disable-next-line @next/next/no-img-element -- same */}
      <img src={after.src} alt="" />
      <span>{before.name}</span><span>{after.name}</span>
      <input type="range" min={0} max={100} value={at} onChange={(e) => setAt(Number(e.target.value))} aria-label={`Compare ${before.name} with ${after.name}`} />
    </figure>
  );
}

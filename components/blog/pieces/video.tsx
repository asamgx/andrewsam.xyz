"use client";

import { useState } from "react";
import s from "./pieces.module.css";

/** A YouTube video. Nothing loads from YouTube until someone presses play. */
export function Video({ id, title }: { id: string; title: string }) {
  const [on, setOn] = useState(false);
  return (
    <div className={s.video}>
      {on
        ? <iframe src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1`} title={title} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" />
        : <button onClick={() => setOn(true)}><strong>{title}</strong><span>Play from YouTube</span></button>}
    </div>
  );
}

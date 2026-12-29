"use client";

import { useState } from "react";

export function Copy({ text, className }: { text: string; className: string }) {
  const [done, setDone] = useState(false);
  return (
    <button type="button" className={className} onClick={() => navigator.clipboard.writeText(text).then(() => {
      setDone(true);
      setTimeout(() => setDone(false), 2000);
    })}>
      {done ? "Copied" : "Copy install command"}
    </button>
  );
}

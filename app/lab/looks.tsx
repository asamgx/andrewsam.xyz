"use client";

import Image from "next/image";
import { useState } from "react";
import { looks } from "./content";
import s from "./looks.module.css";

/** One photo cut into six film looks. Point at a slice to open it. */
export function Looks({ className = "" }: { className?: string }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div className={`${s.looks} ${className}`} onPointerLeave={() => setOpen(null)}>
      {looks.map(([file, name], i) => (
        <button
          key={file}
          style={{ "--i": i } as React.CSSProperties}
          data-open={open === i}
          onPointerEnter={() => setOpen(i)}
          onClick={() => setOpen(i)}
          onFocus={() => setOpen(i)}
          aria-label={`Show ${name}`}
        >
          <Image src={`/lab/day-${file}.jpg`} alt="" fill sizes="100vw" unoptimized loading="eager" />
          <span>{name}</span>
        </button>
      ))}
    </div>
  );
}

"use client";

import { useRef, useState } from "react";
import s from "./pieces.module.css";

/** Every code block, with a copy button. */
export function Code(props: React.ComponentProps<"pre">) {
  const pre = useRef<HTMLPreElement>(null);
  const [said, setSaid] = useState("Copy");
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(pre.current?.textContent ?? "");
      setSaid("Copied");
    } catch {
      setSaid("Could not copy");
    }
    setTimeout(() => setSaid("Copy"), 1600);
  };
  return <div className={s.code}><pre {...props} ref={pre} /><button onClick={copy} aria-live="polite">{said}</button></div>;
}

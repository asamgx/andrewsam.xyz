"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { openMenu } from "./menu/open";
import { flip, set, useSetting } from "./settings";
import s from "./switcher.module.css";

const moves = [["slide", "Slide"], ["grow", "Grow"], ["ripple", "Ripple"]] as const;
const menus = [["big", "Big list"], ["small", "Small box"], ["sentence", "Sentence"]] as const;

/** Demo bar for the movement round. */
export function Switcher() {
  const move = useSetting("move", "slide");
  const menu = useSetting("menu", "big");
  const pathname = usePathname();
  const draft = pathname.startsWith("/lab/blog/");

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.repeat || e.target instanceof HTMLInputElement) return;
      if (e.key.toLowerCase() === "d") flip();
      const n = Number(e.key) - 1;
      // On a draft post, 1 to 3 try its style instead.
      if (moves[n] && !draft) set("move", moves[n][0]);
      if (menus[n - 3]) {
        e.preventDefault();
        set("menu", menus[n - 3][0]);
        openMenu();
      }
    };
    // Remember where the click was, for Ripple. A click from the keyboard has no position, so use the link's.
    const onClick = (e: MouseEvent) => {
      const box = e.detail ? null : (e.target as Element).getBoundingClientRect();
      const root = document.documentElement.style;
      root.setProperty("--x", `${box ? box.x + box.width / 2 : e.clientX}px`);
      root.setProperty("--y", `${box ? box.y + box.height / 2 : e.clientY}px`);
    };
    addEventListener("keydown", onKey);
    addEventListener("click", onClick, true);
    return () => {
      removeEventListener("keydown", onKey);
      removeEventListener("click", onClick, true);
    };
  }, [draft]);

  if (pathname.startsWith("/lab/unwrapped")) return null;

  return (
    <div className={`${s.bar} demo-bar`} role="group" aria-label="Demo options">
      <div>
        <span>Pages</span>
        {moves.map(([id, name], i) => <button key={id} aria-pressed={move === id} onClick={() => set("move", id)}>{i + 1} <em>{name}</em></button>)}
      </div>
      <div>
        <span>⌘K</span>
        {menus.map(([id, name], i) => <button key={id} aria-pressed={menu === id} onClick={() => { set("menu", id); openMenu(); }}>{i + 4} <em>{name}</em></button>)}
      </div>
    </div>
  );
}

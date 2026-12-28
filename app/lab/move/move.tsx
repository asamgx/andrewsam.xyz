"use client";

import { ViewTransition, type ViewTransitionInstance } from "react";
import { useSetting } from "../settings";
import "./move.css";

/** Ripple: open the new page from where the visitor clicked, behind a ring of color. Set here because only now is the scroll position known. */
function ripple({ group, new: page }: ViewTransitionInstance) {
  const { dataset, style } = document.documentElement;
  if (dataset.move !== "ripple") return;
  const x = parseFloat(style.getPropertyValue("--x")) || innerWidth / 2;
  const y = (parseFloat(style.getPropertyValue("--y")) || innerHeight / 2) + scrollY;
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const open = [{ clipPath: `circle(0px at ${x}px ${y}px)` }, { clipPath: `circle(${Math.hypot(innerWidth, innerHeight)}px at ${x}px ${y}px)` }];
  const how = { duration: still ? 0 : 750, easing: "cubic-bezier(.5, 0, .3, 1)", fill: "both" } as const;
  // Browsers do not draw a circle this far down a long page, so fade there.
  if (scrollY > 3500) {
    group.animate([{ opacity: 0 }, { opacity: 1 }], { ...how, duration: still ? 0 : 400 });
    return;
  }
  group.animate(open.map((frame) => ({ ...frame, opacity: 1 })), how);
  page.animate(open, { ...how, delay: still ? 0 : 90 });
}

/** Wrap a whole page in this. How it arrives and leaves is in move.css. Links with the "back" type go the other way. */
export function Page({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition
      enter={{ back: "page-in page-back", default: "page-in" }}
      exit={{ back: "page-out page-back", default: "page-out" }}
      default="none"
      onEnter={ripple}
    >
      {children}
    </ViewTransition>
  );
}

/** The same name on two pages makes one thing grow from its old place into its new one. Only in Grow. */
export function Carry({ name, text, children }: { name: string; text?: boolean; children: React.ReactNode }) {
  const on = useSetting("move", "slide") === "grow";
  if (!on) return children;
  return <ViewTransition name={name} share={text ? "carry-text" : "carry"} default="none">{children}</ViewTransition>;
}

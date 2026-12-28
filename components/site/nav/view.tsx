"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, useSyncExternalStore } from "react";
import { UnwrappedLink } from "@/components/unwrapped/door";
import { me } from "@/content/me";
import { openMenu } from "../menu/open";
import s from "./nav.module.css";

// The versions Andrew is choosing from. Once chosen, the others go.
const bars = { now: "Today’s", words: "Words", tabs: "Paper tabs", sentence: "Sentence" };
type Bar = keyof typeof bars;
const first: Bar = "now";

const read = (): Bar => {
  const saved = sessionStorage.getItem("bar");
  return saved && Object.hasOwn(bars, saved) ? (saved as Bar) : first;
};
const watch = (changed: () => void) => {
  addEventListener("bar", changed);
  return () => removeEventListener("bar", changed);
};
const choose = (bar: string) => {
  sessionStorage.setItem("bar", bar);
  dispatchEvent(new Event("bar"));
};

const shortcut = { "aria-label": "Open the quick menu", "aria-keyshortcuts": "Meta+K Control+K", onClick: openMenu };

function Links({ blog, tabs }: { blog: boolean; tabs?: boolean }) {
  const path = usePathname();
  const back = ["back"];
  const on = (start: string) => (path.startsWith(start) ? ("page" as const) : undefined);
  return (
    <>
      <Link href="/" transitionTypes={back} aria-current={path === "/" ? "page" : undefined} data-name>{me.first}</Link>
      <Link href="/#projects" transitionTypes={back} aria-current={on("/projects")} data-tone="coral">Projects</Link>
      <Link href="/resume" aria-current={on("/resume")} data-tone="green">Resume</Link>
      {blog && <Link href="/blog" aria-current={on("/blog")} data-tone="pink">Writing</Link>}
      <UnwrappedLink />
      <Link href="/#hi" transitionTypes={back} data-tone={tabs ? "white" : undefined} data-hi>Say hi</Link>
    </>
  );
}

/** Where you are, as the start of the sentence the quick menu finishes. */
function place(path: string) {
  if (path.startsWith("/resume")) return "This is the resume.";
  if (path.startsWith("/blog")) return "This is the blog.";
  if (path.startsWith("/projects")) return "This is a project.";
  return "This is home.";
}

/** Hides while reading down, and comes back when scrolling up. */
function useScroll() {
  const [state, setState] = useState("top");
  useEffect(() => {
    let last = scrollY;
    const onScroll = () => {
      const y = scrollY;
      if (y < 60) setState("top");
      else if (Math.abs(y - last) > 6) setState(y < last ? "up" : "down");
      last = y;
    };
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);
  return state;
}

export function NavView({ blog }: { blog: boolean }) {
  const bar = useSyncExternalStore(watch, read, () => first);
  const path = usePathname();
  const scroll = useScroll();
  return (
    <>
      {bar === "now" && <nav className={`${s.now} site-nav`} aria-label="Main"><Links blog={blog} /><button {...shortcut}>⌘K</button></nav>}
      {bar === "words" && <nav className={`${s.words} site-nav`} data-scroll={scroll} aria-label="Main"><Links blog={blog} /><button {...shortcut}>Menu</button></nav>}
      {bar === "tabs" && <nav className={`${s.tabs} site-nav`} aria-label="Main"><Links blog={blog} tabs /><button {...shortcut}>Menu</button></nav>}
      {bar === "sentence" && (
        <nav className={`${s.sentence} site-nav`} aria-label="Main">
          <Link href="/" transitionTypes={["back"]}>{me.first}</Link>
          <button {...shortcut}><span>{place(path)}</span> Take me to <i aria-hidden /></button>
        </nav>
      )}
      {process.env.NODE_ENV === "development" && (
        <div className={s.pick} role="group" aria-label="Try another top bar">
          {Object.entries(bars).map(([id, name]) => <button key={id} aria-pressed={id === bar} onClick={() => choose(id)}>{name}</button>)}
        </div>
      )}
    </>
  );
}

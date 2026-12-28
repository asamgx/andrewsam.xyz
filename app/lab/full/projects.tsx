"use client";

import Link from "next/link";
import { useLayoutEffect, useRef, useState } from "react";
import { links } from "../content";
import { Looks } from "../looks";
import { Carry } from "../move/move";
import { Pigeon } from "../pigeon";
import { Watch } from "../watch";
import s from "./projects.module.css";

const names = ["Simroll", "Snitchy", "wtfsiw", "Storix", "BrewSync"];

const disk = [
  ["Personal files", 30],
  ["Developer", 24],
  ["Applications", 18],
  ["App data", 16],
  ["Containers", 12],
] as const;

const packages = ["ripgrep", "ghostty", "fzf", "spotify", "neovim"];

export function Disk() {
  return (
    <div className={s.disk}>
      {disk.map(([name, size]) => <div key={name} style={{ flexGrow: size }}><span>{name}</span></div>)}
    </div>
  );
}

export function Brew() {
  const [synced, setSynced] = useState(false);
  return (
    <div className={s.brew}>
      <ul>{packages.map((p) => <li key={p}>{p}</li>)}</ul>
      <button onClick={() => setSynced(!synced)}>{synced ? "Undo" : "Sync"}</button>
      <ul data-synced={synced}>
        {packages.map((p, i) => <li key={p} data-new={i % 2 === 1 || i === 4} style={{ transitionDelay: `${i * 50}ms` }}>{p}</li>)}
      </ul>
    </div>
  );
}

/** On wide screens the section pins and scrolling down moves the strip sideways. */
export function Projects() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [travel, setTravel] = useState(0);
  const [current, setCurrent] = useState(0);

  // Before the first paint, so a link into the middle of the homepage lands in the right place.
  useLayoutEffect(() => {
    const el = track.current;
    const root = section.current;
    if (!el || !root) return;
    const wide = matchMedia("(min-width: 761px)");
    let distance = 0;
    const move = () => {
      const x = Math.min(Math.max(-root.getBoundingClientRect().top, 0), distance);
      el.style.transform = distance ? `translate3d(${-x}px, 0, 0)` : "";
      const middle = innerWidth / 2;
      const i = [...el.children].findIndex((c) => c.getBoundingClientRect().right > middle);
      setCurrent(x >= distance - 2 && distance ? names.length - 1 : Math.max(0, i));
    };
    const size = () => {
      // Next.js keeps this page alive but hidden behind other pages. Its size is zero then.
      if (!el.offsetWidth) return;
      distance = wide.matches ? Math.max(0, el.scrollWidth - innerWidth) : 0;
      root.style.height = distance ? `calc(100dvh + ${distance}px)` : "";
    };
    const measure = () => {
      size();
      setTravel(distance);
      move();
    };
    size();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    addEventListener("resize", measure);
    addEventListener("scroll", move, { passive: true });
    return () => {
      observer.disconnect();
      removeEventListener("resize", measure);
      removeEventListener("scroll", move);
    };
  }, []);

  const go = (i: number) => {
    const root = section.current;
    const sheet = track.current?.children[i] as HTMLElement | undefined;
    if (!root || !sheet) return;
    const behavior = matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
    if (!travel) return sheet.scrollIntoView({ behavior, block: "center" });
    const x = Math.min(Math.max(sheet.offsetLeft - (innerWidth - sheet.offsetWidth) / 2, 0), travel);
    scrollTo({ top: root.offsetTop + x, behavior });
  };

  return (
    <section id="projects" ref={section} className={s.projects}>
      <div className={s.pin}>
        <div className={s.head}>
          <h2>Projects</h2>
          <div>
            {names.map((n, i) => (
              <button key={n} onClick={() => go(i)} aria-current={current === i ? "true" : undefined}>{n}</button>
            ))}
          </div>
        </div>
        <div ref={track} className={s.track} onFocus={(e) => {
          if (!e.target.matches(":focus-visible")) return;
          const i = [...e.currentTarget.children].findIndex((c) => c.contains(e.target));
          if (i >= 0 && i !== current) go(i);
        }}>
          <article className={s.simroll}>
            <Looks />
            <a href={links.simroll}><h3>Simroll</h3><p>The Fuji look for any photo, free on your phone</p></a>
          </article>
          <Carry name="snitchy"><article className={s.snitchy}>
            <Link href="/lab/project"><Carry name="snitchy-name" text><h3>Snitchy</h3></Carry></Link>
            <Pigeon className={s.pigeon} line={s.line} />
          </article></Carry>
          <article className={s.wtfsiw}>
            <a href={links.wtfsiw}><p>What the f*** should I watch?</p></a>
            <Watch />
          </article>
          <article className={s.storix}>
            <a href="https://github.com/asamgx/storix"><h3>Storix</h3><p>Where your disk space went, down to the last byte</p></a>
            <Disk />
            <small>Sample data</small>
          </article>
          <article className={s.brewsync}>
            <a href="https://github.com/asamgx/brewsync"><h3>BrewSync</h3><p>The same apps on every Mac you own</p></a>
            <Brew />
          </article>
        </div>
      </div>
    </section>
  );
}

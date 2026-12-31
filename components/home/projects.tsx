"use client";

import Link from "next/link";
import Image from "next/image";
import { useLayoutEffect, useRef, useState } from "react";
import { projects } from "@/content/projects";
import type { Project } from "@/content/types";
import { linkOf } from "@/lib/projects";
import { Foil } from "@/components/site/foil/foil";
import { Looks } from "@/components/site/looks";
import { Pigeon } from "@/components/site/pigeon";
import { Watch } from "@/components/site/watch";
import s from "./projects.module.css";

const names = projects.map((p) => p.name);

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
        {packages.map((p, i) => <li key={p} data-new={i % 2 === 1 || i === 4} aria-hidden={!synced && (i % 2 === 1 || i === 4)} style={{ transitionDelay: `${i * 50}ms` }}>{p}</li>)}
      </ul>
    </div>
  );
}

/** One project in the strip. Those with a toy show it, the others show their picture. */
function Panel({ project: p }: { project: Project }) {
  const tone = `tone-${p.color}`;
  const title = <Link href={linkOf(p)}><h3>{p.name}</h3>{p.toy !== "pigeon" && <p>{p.line}</p>}</Link>;
  switch (p.toy) {
    case "looks":
      // Pointing at the photo already opens a slice, so a mouse click can follow the link. A tap opens the slice.
      return (
        <article className={s.simroll} onClick={(e) => {
          const mouse = (e.nativeEvent as PointerEvent).pointerType === "mouse";
          if (mouse && !(e.target as Element).closest("a")) e.currentTarget.querySelector("a")?.click();
        }}>
          <Looks />{title}
        </article>
      );
    case "pigeon":
      return <article className={`${s.snitchy} ${tone}`}>{title}<Pigeon className={s.pigeon} line={s.line} /></article>;
    case "pack":
      return <article className={`${s.foilpack} ${tone}`}>{title}<Foil /></article>;
    case "films":
      return <article className={`${s.wtfsiw} ${tone}`}><Link href={linkOf(p)}><p>{p.line}</p></Link><Watch /></article>;
    case "disk":
      return <article className={`${s.storix} ${tone}`}>{title}<Disk /><small>Sample data</small></article>;
    case "sync":
      return <article className={`${s.brewsync} ${tone}`}>{title}<Brew /></article>;
    default:
      return <article className={`${s.plain} ${tone}`}>{title}{p.image && <Image {...p.image} alt={p.image.alt} unoptimized />}</article>;
  }
}

/** How far to scroll into the section to get this one in the middle. */
const center = (sheet: HTMLElement, travel: number) => Math.min(Math.max(sheet.offsetLeft - (innerWidth - sheet.offsetWidth) / 2, 0), travel);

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
      // Every project has its own link, such as #storix. These marks sit where the page has to scroll to.
      const top = root.getBoundingClientRect().top;
      root.querySelectorAll<HTMLElement>("[data-mark]").forEach((mark, i) => {
        const sheet = el.children[i] as HTMLElement;
        mark.style.top = `${distance ? center(sheet, distance) : sheet.getBoundingClientRect().top - top - 10}px`;
      });
    };
    const measure = () => {
      size();
      setTravel(distance);
      move();
    };
    size();
    // The browser went to #storix before the marks were in place.
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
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
    scrollTo({ top: root.offsetTop + center(sheet, travel), behavior });
  };

  return (
    <section id="projects" ref={section} className={s.projects}>
      {projects.map((p) => <i key={p.id} id={p.id} data-mark className={s.mark} aria-hidden />)}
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
          {projects.map((p) => <Panel key={p.id} project={p} />)}
        </div>
      </div>
    </section>
  );
}

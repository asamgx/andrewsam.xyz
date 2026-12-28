"use client";

import { useEffect, useRef, useState } from "react";
import { links, more } from "../content";
import { Looks } from "../looks";
import { Pigeon } from "../pigeon";
import { Pyramid } from "../pyramid";
import { Watch } from "../watch";
import s from "./strip.module.css";

const stops = ["Andrew Sameh", "Simroll", "Snitchy", "wtfsiw", "More", "Say hi"];

export function Strip({ className }: { className: string }) {
  const track = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    // A normal mouse wheel moves the strip sideways.
    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY) || el.scrollWidth <= el.clientWidth) return;
      e.preventDefault();
      el.scrollLeft += e.deltaY;
    };
    const onScroll = () => {
      const middle = innerWidth / 2;
      const i = [...el.children].findIndex((c) => c.getBoundingClientRect().right > middle);
      const atEnd = el.scrollWidth > el.clientWidth && el.scrollLeft + el.clientWidth > el.scrollWidth - 4;
      setCurrent(atEnd ? stops.length - 1 : Math.max(0, i));
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      el.removeEventListener("wheel", onWheel);
      el.removeEventListener("scroll", onScroll);
    };
  }, []);

  const go = (i: number) =>
    track.current?.children[i].scrollIntoView({
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      inline: "center",
      block: "nearest",
    });

  return (
    <main className={`${s.page} ${className}`}>
      <nav className={s.nav} aria-label="Main">
        {stops.map((name, i) => (
          <button key={name} onClick={() => go(i)} aria-current={current === i ? "true" : undefined}>
            {name}
          </button>
        ))}
      </nav>
      <div ref={track} className={s.track} tabIndex={0} aria-label="Projects">
        <section className={s.intro}>
          <h1>Andrew makes small software with strong opinions.</h1>
          <p>Engineer in Cairo. AI and web products at work, open source tools after hours.</p>
          <Pyramid className={s.pyramid} />
        </section>
        <section className={s.simroll}>
          <Looks />
          <a href={links.simroll}>
            <h2>Simroll</h2>
            <span>The Fuji look, free on your phone</span>
          </a>
        </section>
        <section className={s.snitchy}>
          <a href={links.snitchy}><h2>Snitchy</h2></a>
          <Pigeon className={s.pigeon} line={s.line} />
        </section>
        <section className={s.wtfsiw}>
          <a href={links.wtfsiw}><h2>What the f*** should I watch?</h2></a>
          <Watch />
        </section>
        <section className={s.more}>
          {more.map((p) => (
            <div key={p.name}>
              <h2>{p.href ? <a href={p.href}>{p.name}</a> : p.name}</h2>
              <p>{p.text}</p>
            </div>
          ))}
        </section>
        <section className={s.end}>
          <a href={links.email} className={s.hi}>Say hi</a>
          <div><a href={links.github}>GitHub</a><a href="#">Resume</a></div>
        </section>
      </div>
    </main>
  );
}

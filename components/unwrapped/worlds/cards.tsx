"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { me } from "@/content/me";
import { hours, months, top } from "@/content/numbers";
import { Logo } from "@/components/site/logo";
import { scenes, words, type Scene, type WorldProps } from "./worlds";
import s from "./worlds.module.css";

const tones: Record<Scene, [card: string, ink: string, table: string]> = {
  start: ["var(--hero)", "var(--name)", "var(--hero)"],
  year: ["var(--pulse)", "var(--on-pulse)", "var(--watch)"],
  hour: ["#1b1b2e", "var(--bird)", "var(--bird)"],
  top: ["var(--disk)", "var(--on-disk)", "var(--on-disk)"],
  snitchy: ["#1b1b2e", "var(--bird)", "var(--pulse)"],
  you: ["var(--watch)", "var(--on-watch)", "var(--disk)"],
};

function Art({ scene, seconds }: { scene: Scene; seconds: number }) {
  if (scene === "year") return <div className={s.bars}>{months.map(([m, n], i) => <i key={i} style={{ height: `${Math.max(2, (n / Math.max(...months.map((x) => x[1]))) * 100)}%`, animationDelay: `${500 + i * 40}ms` }}><b>{m[0]}</b></i>)}</div>;
  if (scene === "hour") return <svg viewBox="-50 -50 100 100">{hours.map((n, h) => <path key={h} d={`M0 -14V${-16 - (n / Math.max(...hours)) * 30}`} transform={`rotate(${h * 15})`} stroke={n === Math.max(...hours) ? "var(--hero)" : "currentColor"} strokeWidth={5} strokeLinecap="round" />)}</svg>;
  if (scene === "snitchy") return <Image src="/images/pigeon.png" alt="" width={690} height={600} unoptimized loading="eager" />;
  return <div className={s.blank}><Logo /><b>{seconds}s</b></div>;
}

const stats: Partial<Record<Scene, [string, string][]>> = {
  year: [["Best month", "December"], ["Quietest", "July"]],
  hour: [["Shape", "Night owl"], ["Meetings at this hour", "0"]],
  snitchy: [["Weapon", "Read-only"], ["Weakness", "Crumbs"]],
  you: [["Time here", ""], ["Copies made", "1 of 1"]],
};

function Card({ scene, seconds, old }: { scene: Scene; seconds: number; old: boolean }) {
  const [back, ink] = tones[scene], n = scenes.indexOf(scene), { title } = words[scene];
  return (
    <div className={s.slot} data-old={old} style={{ "--n": n } as React.CSSProperties}>
      <div className={s.tilt}>
        <div className={s.flip}>
          <article className={s.face} style={{ background: back, color: ink }}>
            <header><b>{scene === "you" ? "The visitor" : title}</b><small>{n}/5</small></header>
            <div className={s.art}><Art scene={scene} seconds={seconds} /></div>
            <dl>{(stats[scene] ?? []).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v || `${seconds} seconds`}</dd></div>)}</dl>
            <i className={s.foil} data-rare={scene === "snitchy" || scene === "you"} />
          </article>
          <div className={s.back}><Logo /></div>
        </div>
      </div>
    </div>
  );
}

/** You rip open a pack, and every story is a foil card. */
export function Cards({ scene, seconds }: WorldProps) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    // The light on the foil follows the pointer, or drifts by itself.
    let frame = 0, x = 0.5, y = 0.5, tx = 0.5, ty = 0.5, moved = -9999;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      if (now - moved > 2000) { tx = 0.5 + 0.34 * Math.sin(now / 1300); ty = 0.5 + 0.28 * Math.cos(now / 1700); }
      x += (tx - x) * 0.08; y += (ty - y) * 0.08;
      root.current?.style.setProperty("--x", x.toFixed(4));
      root.current?.style.setProperty("--y", y.toFixed(4));
    };
    if (!still) frame = requestAnimationFrame(tick);
    const onMove = (e: PointerEvent) => { if (e.pointerType === "mouse") { tx = e.clientX / innerWidth; ty = e.clientY / innerHeight; moved = performance.now(); } };
    addEventListener("pointermove", onMove);
    return () => { cancelAnimationFrame(frame); removeEventListener("pointermove", onMove); };
  }, []);
  const at = scenes.indexOf(scene), { title, text } = words[scene], table = tones[scene][2];
  return (
    <div ref={root} className={s.cards} data-scene={scene} style={{ background: table, color: scene === "you" ? "var(--on-disk)" : "#1b1b2e" }}>
      <div key={scene} className={s.words}><h2>{title}</h2><p>{text}</p></div>
      <div className={s.table}>
        <div className={s.pack} data-open={at > 0}>
          <div className={s.tilt}>
            <div className={s.strip}><i className={s.foil} data-rare /></div>
            <div className={s.bag}><Logo /><b>{me.first},<br />unwrapped</b><small>5 cards inside</small><i className={s.foil} data-rare /></div>
          </div>
        </div>
        {scenes.slice(1, at + 1).filter((x) => x !== "top").map((x) => <Card key={x} scene={x} seconds={seconds} old={x !== scene} />)}
        {at >= 3 && (
          <div className={s.fan} data-old={scene !== "top"}>
            {top.map((p, i) => {
              const [back, ink] = [tones.start, tones.year, tones.snitchy, tones.you, tones.top][i];
              return (
                <div key={p.name} className={s.hand} style={{ "--i": i } as React.CSSProperties}>
                  <article className={s.face} style={{ background: back, color: ink }}>
                    <header><b>{p.name}</b><small>#{i + 1}</small></header>
                    <div className={s.power}>{p.commits}<small>commits</small></div>
                    <i className={s.foil} data-rare={i === 0} />
                  </article>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

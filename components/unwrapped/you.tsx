"use client";

import { useRef } from "react";
import { Pyramid } from "@/components/site/pyramid";
import type { Visit } from "./data";
import { Glow, type View } from "./glow";
import { Big } from "./big";
import s from "./stories.module.css";

function read(v: Visit) {
  if (v.gossip >= 2) return ["The Gossip", "You kept going back to the pigeon for more."];
  if (v.seconds < 25) return ["The Speedrunner", "You skipped like the ads were on."];
  if (v.look && v.film && v.guess) return ["The Inspector", "You pressed every button I made. Thank you."];
  if (v.film) return ["The Critic", "You came for software and left with a film."];
  if (v.look) return ["The Photographer", "You went straight for the film looks."];
  return ["The Quiet One", "You watched, you touched nothing. I respect it."];
}

const time = (n: number) => (n < 60 ? `${n} ${n === 1 ? "second" : "seconds"}` : `${Math.floor(n / 60)} min ${n % 60} s`);

const map: View = [0, 0.5, 0.62, 0.85, 0.56, 0.3];

/** Same visit, same map. A different visit gives a different one. */
const seed = (v: Visit) => [...JSON.stringify(v)].reduce((n, c) => (n * 31 + c.charCodeAt(0)) % 9973, 7) / 10;

/** The visitor's own card. It is worked out in the browser and never sent anywhere. */
export function You({ visit }: { visit: Visit }) {
  const card = useRef<HTMLDivElement>(null);
  const [name, line] = read(visit);
  const rows = [
    ["Time here", time(visit.seconds)],
    ["Film look", visit.look ?? "Undecided"],
    ["Watching tonight", visit.film ?? "Still scrolling"],
    ["Pigeon secrets", String(visit.gossip)],
  ];

  const save = () => {
    const el = card.current;
    if (!el) return;
    const css = getComputedStyle(el);
    const canvas = document.createElement("canvas");
    canvas.width = 1080;
    canvas.height = 1350;
    const c = canvas.getContext("2d");
    if (!c) return;
    const font = (weight: number, size: number) => { c.font = `${weight} ${size}px ${css.fontFamily}`; c.letterSpacing = `${size * -0.035}px`; };
    c.fillStyle = css.backgroundColor;
    c.fillRect(0, 0, 1080, 1350);
    const art = el.querySelector("canvas");
    const glow = document.documentElement.dataset.look === "glow";
    if (glow && art) {
      c.drawImage(art, 0, 0, 1080, 1350);
      const shade = c.createLinearGradient(0, 640, 0, 820);
      const night = css.getPropertyValue("--night").trim();
      shade.addColorStop(0, `${night}00`);
      shade.addColorStop(1, `${night}e6`);
      c.fillStyle = shade;
      c.fillRect(0, 0, 1080, 1350);
    }
    c.fillStyle = c.strokeStyle = css.color;
    font(800, 172);
    name.split(" ").forEach((w, i) => c.fillText(w, 64, 220 + i * 160, 950));
    font(500, 40);
    c.fillText(line, 72, 800, 936);
    rows.forEach(([k, v], i) => {
      const y = 905 + i * 92;
      c.fillRect(72, y - 56, 936, 3);
      font(500, 38);
      c.textAlign = "left";
      c.fillText(k, 72, y);
      font(800, 42);
      c.textAlign = "right";
      c.fillText(v, 1008, y);
    });
    c.textAlign = "left";
    font(800, 38);
    c.fillText("andrewsam.xyz", 72, 1296);
    const path = el.querySelector("path")?.getAttribute("d");
    if (path && !glow) {
      c.translate(640, 380);
      c.scale(1.85, 1.85);
      c.lineWidth = 7;
      c.lineJoin = c.lineCap = "round";
      c.stroke(new Path2D(path));
    }
    canvas.toBlob((blob) => {
      if (!blob) return;
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "my-visit-unwrapped.png";
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    });
  };

  return (
    <div className={s.you}>
      <div className={s.copy}>
        <h2><Big>Enough about me. Here’s you.</Big></h2>
        <button className={s.button} onClick={save}>Save your card</button>
        <p>Made in your browser. Nothing was sent or stored.</p>
      </div>
      <div ref={card} className={s.card}>
        <Glow className={s.map} view={map} seed={seed(visit)} />
        <Pyramid weight={7} />
        <h3>{name.split(" ").map((w) => <span key={w}>{w} </span>)}</h3>
        <p>{line}</p>
        <dl>{rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
      </div>
    </div>
  );
}

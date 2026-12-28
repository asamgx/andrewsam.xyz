"use client";

import { useState } from "react";
import { PlayMyYear } from "@/components/unwrapped/door";
import data from "@/content/activity.json";
import s from "@/components/home/home.module.css";

const start = new Date(`${data.start}T00:00:00Z`);
const total = data.counts.reduce((a, b) => a + b, 0);
const max = Math.max(...data.counts);
const format = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", timeZone: "UTC" });

export function Activity() {
  const [day, setDay] = useState<number | null>(null);
  const date = day === null ? null : format.format(new Date(start.getTime() + day * 864e5));
  return (
    <section className={s.activity}>
      <div className={s.numbers}>
        <p aria-hidden={day !== null}>
          <strong>{(day === null ? total : data.counts[day]).toLocaleString("en")}</strong>
          <span>{date ? `contributions on ${date}` : "contributions on GitHub in the last year"}</span>
        </p>
        <PlayMyYear />
      </div>
      <div
        className={s.bars}
        aria-hidden
        onPointerMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          setDay(Math.min(data.counts.length - 1, Math.max(0, Math.floor(((e.clientX - r.left) / r.width) * data.counts.length))));
        }}
        onPointerLeave={() => setDay(null)}
      >
        {data.counts.map((c, i) => (
          <i key={i} data-on={day === i} style={{ height: `${(2 + 98 * Math.sqrt(c / max)).toFixed(1)}%` }} />
        ))}
      </div>
    </section>
  );
}

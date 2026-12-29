"use client";

import { useState } from "react";
import { me } from "@/content/me";
import { activeDays, languages, stars } from "@/content/numbers";
import { built, courses, say } from "@/content/unwrapped";
import type { Props } from "./stories";
import { Big } from "./big";
import s from "./more.module.css";

const late = (i: number) => ({ animationDelay: `${350 + i * 90}ms` });

export function Hello() {
  return (
    <div className={s.story}>
      <h2><Big>{say.hello.title}</Big></h2>
      {say.hello.text.map((t) => <p key={t}>{t}</p>)}
    </div>
  );
}

export function Streak() {
  return (
    <div className={s.story}>
      <h2 className={s.number}><Big>{`${activeDays}`}</Big></h2>
      <p>{say.streak}</p>
    </div>
  );
}

export function Languages() {
  return (
    <div className={s.story}>
      <p>My top languages</p>
      <ol className={s.languages}>
        {languages.map(([name, n], i) => <li key={name} style={{ ...late(i), fontSize: `${1 - i * 0.15}em` }}>{name}<span>{n}</span></li>)}
      </ol>
      <p>{say.languages}</p>
    </div>
  );
}

export function Stars() {
  return (
    <div className={s.story}>
      <h2 className={s.number}><Big>{`${stars}`}</Big></h2>
      <p>{say.stars} <a href="https://github.com/asamgx/andrewsam.xyz">Star it anyway</a></p>
    </div>
  );
}

export function Voice() {
  return (
    <div className={`${s.story} ${s.apart}`}>
      <h2><Big>{say.voice.title}</Big></h2>
      <p>{say.voice.text} <a href={say.voice.href}>See how it works</a></p>
    </div>
  );
}

export function Built({ use }: Props) {
  const [open, setOpen] = useState(0);
  return (
    <div className={s.story}>
      <p>Built at work</p>
      <ul className={s.built}>
        {built.map((b, i) => (
          <li key={b.name} style={late(i)}>
            <button aria-expanded={open === i} onClick={() => { setOpen(i); use(() => ({})); }}>{b.name}</button>
            {open === i && <p>{b.text}</p>}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function School() {
  return (
    <div className={s.story}>
      <h2><Big>{say.school.title}</Big></h2>
      <p>{say.school.text}</p>
      <p>Then came the courses: {courses.join("; ")}.</p>
    </div>
  );
}

export function Now() {
  return (
    <div className={`${s.story} ${s.apart}`}>
      <h2><Big>{me.now.line}</Big></h2>
      <p>{say.now}</p>
    </div>
  );
}

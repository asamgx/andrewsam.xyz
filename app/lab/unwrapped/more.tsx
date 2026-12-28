"use client";

import { useState } from "react";
import { activeDays, built, courses, languages, streak } from "./data";
import type { Props } from "./stories";
import s from "./more.module.css";

const late = (i: number) => ({ animationDelay: `${350 + i * 90}ms` });

export function Hello() {
  return (
    <div className={s.story}>
      <h2>Hi, I&apos;m Andrew.</h2>
      <p>I studied electronics, ran a support team, then taught myself to build the software I kept wishing they had.</p>
      <p>Now I make AI and web products in Cairo, and small tools for myself at night.</p>
    </div>
  );
}

export function Streak() {
  return (
    <div className={s.story}>
      <h2 className={s.number}>{activeDays}</h2>
      <p>days with code in them. The longest run was {streak} days in a row. The other {366 - activeDays} days, I went outside.</p>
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
      <p>Commits in my public repos. At work it&apos;s Python, Django, FastAPI, Next.js, Postgres and AWS.</p>
    </div>
  );
}

export function Stars() {
  return (
    <div className={s.story}>
      <h2 className={s.number}>73</h2>
      <p>stars on my most popular project: my old website. So naturally, I deleted it and started again. <a href="https://github.com/asamgx/andrewsam.xyz">Star it anyway</a></p>
    </div>
  );
}

export function Voice() {
  return (
    <div className={`${s.story} ${s.apart}`}>
      <h2>&ldquo;Hi, can I book the cinema for Friday?&rdquo;</h2>
      <p>Voice Assistant takes bookings for a private cinema over a real voice call. No menus, no &ldquo;press 2&rdquo;. <a href="https://github.com/asamgx/VoiceAssistant-Backend">See how it works</a></p>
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
      <h2>Before code, there were circuits.</h2>
      <p>I have a degree in Electronics and Communication Engineering. My final project was a greenhouse that looked after its own plants. It was graded excellent. The plants had no comment.</p>
      <p>Then came the courses: {courses.join("; ")}.</p>
    </div>
  );
}

export function Now() {
  return (
    <div className={`${s.story} ${s.apart}`}>
      <h2>Right now I&apos;m matching film looks to real cameras, and teaching a pigeon to read network traffic.</h2>
      <p>First blog post soon. It&apos;s probably about the pigeon.</p>
    </div>
  );
}

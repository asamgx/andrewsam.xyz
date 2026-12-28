"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { links } from "../content";
import { Looks } from "../looks";
import { Carry } from "../move/move";
import { Pigeon } from "../pigeon";
import s from "./project.module.css";

// Facts come from Snitchy's README.
const install = "curl -fsSL https://github.com/asamgx/snitchy/releases/latest/download/snitchy-macos-arm64.tar.gz | tar -xz -C ~/.local/bin snitchy";
const questions = [
  ["Who?", "The app you know, not a process name. Tools you run in a terminal show up underneath it."],
  ["Where?", "Every address, who owns it, and which country it's in."],
  ["Why?", "A plain reason with its evidence. When Snitchy doesn't know, it says so."],
];

function Copy() {
  const [done, setDone] = useState(false);
  return (
    <button className={s.button} onClick={() => navigator.clipboard.writeText(`mkdir -p ~/.local/bin\n${install}\n~/.local/bin/snitchy`).then(() => setDone(true))}>
      {done ? "Copied" : "Copy install command"}
    </button>
  );
}

const Screen = () => <Image className={s.screen} src="/lab/snitchy.png" alt="Snitchy's live view: apps with their speeds and countries, and the reason macOS is downloading" width={1200} height={736} unoptimized loading="eager" />;

const Next = () => (
  <a className={s.next} href={links.simroll}>
    <Looks />
    <span><small>Next project</small>Simroll</span>
  </a>
);

export function Poster() {
  return (
    <article className={s.poster}>
      <Carry name="snitchy"><header>
        <Carry name="snitchy-name" text><h1>Snitchy</h1></Carry>
        <Pigeon className={s.bird} line={s.line} />
        <div className={s.actions}><Copy /><a href="#ask">Ask the pigeon</a><a href={links.snitchy}>See the code</a></div>
      </header></Carry>
      <section className={s.why}>
        <p>Your Mac is downloading at 5 MB/s. Other tools say it&apos;s <code>nsurlsessiond</code>. That&apos;s true, but it doesn&apos;t help.</p>
        <dl>{questions.map(([q, a]) => <div key={q}><dt>{q}</dt><dd>{a}</dd></div>)}</dl>
      </section>
      <section className={s.stage}><h2>It names names.</h2><Screen /></section>
      <AskThePigeon />
      <section className={s.facts}>
        <h2>It only watches.</h2>
        <p>Read-only, no sudo, no account. It never looks up your connections online, and your history stays on your Mac.</p>
        <p>Written in Rust, free, MIT licensed. Needs macOS 27 and Apple silicon.</p>
      </section>
      <Next />
    </article>
  );
}

const chat: { q: string; a: React.ReactNode }[] = [
  { q: "What do you do?", a: "I watch your Mac's network and tell you which app is talking, where it's calling, and why. Quietly. Mostly." },
  { q: "Can't my Mac tell me that?", a: "Your Mac says “nsurlsessiond”. That's a middleman. I tell you it's Apple Intelligence downloading, and it's 66% done." },
  { q: "Who looks suspicious?", a: "Menu Weather. It runs from your Downloads folder and just called a network it never used before. I'm not accusing anyone. I'm just saying." },
  { q: "Do you snitch on me?", a: "Never. I only read, I need no account, I don't look anything up online, and my notes stay on your Mac." },
  { q: "How do I hire you?", a: <>I&apos;m free. You need macOS 27 on Apple silicon. <Copy /></> },
];

function AskThePigeon() {
  const [asked, setAsked] = useState([0]);
  const end = useRef<HTMLDivElement>(null);
  const left = chat.map((_, i) => i).filter((i) => !asked.includes(i));
  useEffect(() => {
    if (asked.length > 1) end.current?.scrollIntoView({ block: "end", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }, [asked]);
  return (
    <section id="ask" className={s.ask}>
      <header>
        <h2>Ask the pigeon</h2>
        <Image key={asked.length} src="/lab/pigeon.png" alt="" width={690} height={600} unoptimized loading="eager" />
      </header>
      <div className={s.talk}>
        <div aria-live="polite">
          {asked.map((i) => <div key={i}><p className={s.q}>{chat[i].q}</p><div className={s.a}>{chat[i].a}</div></div>)}
        </div>
        <div ref={end} className={s.choices}>
          {left.map((i) => <button key={i} onClick={() => setAsked([...asked, i])}>{chat[i].q}</button>)}
          {!left.length && <p>That&apos;s all I know. <a href={links.snitchy}>Read the full manual</a></p>}
        </div>
      </div>
    </section>
  );
}

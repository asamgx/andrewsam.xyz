"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { ProjectPage, Reply, Talk } from "@/content/types";
import { Copy } from "@/components/project/copy";
import { Sticker } from "@/components/site/sticker";
import { usePigeon, type Entry } from "./use-pigeon";
import s from "./pigeon.module.css";

type Props = { chat: NonNullable<ProjectPage["chat"]>; talk: Talk; install?: string };
type View = { title: string; questions: Reply[]; talk: Talk; install?: string } & ReturnType<typeof usePigeon>;

const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

function Bird({ mood }: { mood: string | number }) {
  return <Image key={mood} className={s.bird} src="/images/pigeon.png" alt="" width={690} height={600} unoptimized loading="eager" />;
}

function Stamp({ entry }: { entry: Entry }) {
  return entry.verdict ? <strong className={s.stamp} data-verdict={entry.verdict}>{entry.verdict}</strong> : null;
}

/** The box to type in, with things to try. */
function Box({ talk, questions, ask, waiting, off, entries, hints = 4 }: Omit<View, "title"> & { hints?: number }) {
  const [text, setText] = useState("");
  const used = new Set(entries.map((e) => e.said));
  const list = (off ? questions.map((r) => r.q) : [...talk.try, ...questions.map((r) => r.q)]).filter((q) => !used.has(q)).slice(0, hints);
  return (
    <div className={s.box}>
      <div className={s.hints}>{list.map((q) => <button key={q} type="button" disabled={!!waiting} onClick={() => ask(q)}>{q}</button>)}</div>
      {!off && (
        <form onSubmit={(e) => { e.preventDefault(); if (text.trim().length > 1 && !waiting) { ask(text); setText(""); } }}>
          <input value={text} onChange={(e) => setText(e.target.value)} maxLength={160} placeholder={talk.prompt} aria-label={talk.prompt} autoComplete="off" enterKeyHint="send" />
          <button disabled={!!waiting}>{waiting ? "Hmm" : "Ask"}</button>
        </form>
      )}
      {!off && <small>{talk.note}</small>}
    </div>
  );
}

/** A conversation, like messages. */
function Chat(v: View) {
  const { entries, waiting, title, questions, install } = v;
  const list = useRef<HTMLDivElement>(null);
  useEffect(() => {
    list.current?.scrollTo({ top: list.current.scrollHeight, behavior: calm() ? "auto" : "smooth" });
  }, [entries.length, waiting]);
  const shown: Entry[] = [{ id: 0, said: questions[0].q, text: questions[0].a }, ...entries];
  return (
    <div className={s.chat}>
      <header><h2>{title}</h2><Bird mood={entries.length} /></header>
      <div className={s.side}>
        <div ref={list} className={s.talk} aria-live="polite">
          {shown.map((e) => (
            <div key={e.id}>
              <p className={s.said}>{e.said}</p>
              <Stamp entry={e} />
              <p className={s.reply}>{e.text}</p>
              {e.install && install && <Copy className={s.copy} text={install} />}
            </div>
          ))}
          {waiting && <div><p className={s.said}>{waiting}</p><p className={s.dots} aria-label="Thinking"><i /><i /><i /></p></div>}
        </div>
        <Box {...v} />
      </div>
    </div>
  );
}

/** One thing at a time, very large, with a lie detector. */
function Detector(v: View) {
  const { entries, waiting, title, install } = v;
  const last = entries.at(-1);
  const lean = waiting ? 0.5 : last?.lean ?? 0.5;
  const size = (t: string) => (t.length < 34 ? "short" : t.length < 80 ? "middle" : "long");
  return (
    <div className={s.detector}>
      <div className={s.dial} data-busy={!!waiting} data-idle={!waiting && last?.lean === undefined} aria-hidden>
        <svg viewBox="0 0 200 108">
          <path d="M14 100A86 86 0 0 1 54 27.2" stroke="var(--disk)" /><path d="M59.5 24A86 86 0 0 1 140.500 24" stroke="var(--hero)" /><path d="M146 27.200A86 86 0 0 1 186 100" stroke="var(--pulse)" />
          <g style={{ transform: `rotate(${(lean - 0.5) * 156}deg)` }}><path d="M100 100V34" stroke="#fff" /></g><circle cx="100" cy="100" r="7" fill="#fff" />
        </svg>
      </div>
      <div className={s.big} aria-live="polite">
        <p>{waiting || last?.said || title}</p>
        {waiting ? <h2 data-size="short">Hmm.</h2> : <h2 key={last?.id} data-size={size(last?.text ?? "")}>{last?.text ?? "Go on, then."}</h2>}
        {!waiting && last && <Stamp key={`s${last.id}`} entry={last} />}
        {!waiting && last?.install && install && <Copy className={s.copy} text={install} />}
      </div>
      <Bird mood={waiting ? "waiting" : entries.length} />
      <Box {...v} hints={3} />
    </div>
  );
}

/** Every answer is a card on the wall that you can move around. */
function Board(v: View) {
  const { entries, waiting, title, questions, install } = v;
  const all: Entry[] = [{ id: 0, said: questions[0].q, text: questions[0].a }, ...entries];
  // Seven places on the wall. A new card goes over the oldest one.
  const shown = all.slice(-7);
  return (
    <div className={s.board}>
      <h2>{title}</h2>
      <div className={s.wall} aria-live="polite">
        {shown.map((e) => (
          <Sticker key={e.id} className={`${s.card} ${s[`p${e.id % 7}`]}`} turn={[-3, 2.5, -1.5, 4, -4, 1.5, 3][e.id % 7]}>
            <div data-tone={e.id % 3}>
              <b>{e.said}</b>
              <p>{e.text}</p>
              {e.install && install && <Copy className={s.copy} text={install} />}
              <Stamp entry={e} />
            </div>
          </Sticker>
        ))}
      </div>
      <Bird mood={waiting ? "waiting" : entries.length} />
      <Box {...v} hints={3} />
    </div>
  );
}

const views = { Chat, "Lie detector": Detector, "Case board": Board };

export function Interrogation({ chat, talk, install }: Props) {
  const pigeon = usePigeon(chat.questions, talk);
  const [name, setName] = useState<keyof typeof views>("Chat");
  const View = views[name];
  return (
    <section id="ask" className={s.ask}>
      <View {...pigeon} title={chat.title} questions={chat.questions} talk={talk} install={install} />
      {/* For choosing a version. Only in development. */}
      {process.env.NODE_ENV === "development" && (
        <nav className={s.pick} aria-label="Version">{(Object.keys(views) as (keyof typeof views)[]).map((n) => <button key={n} type="button" aria-pressed={n === name} onClick={() => setName(n)}>{n}</button>)}</nav>
      )}
    </section>
  );
}

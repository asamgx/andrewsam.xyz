"use client";

import Image from "next/image";
import { useState } from "react";
import type { ProjectPage, Reply, Talk } from "@/content/types";
import { Copy } from "@/components/project/copy";
import { usePigeon, type Entry } from "./use-pigeon";
import s from "./pigeon.module.css";

type Props = { chat: NonNullable<ProjectPage["chat"]>; talk: Talk; install?: string };
type BoxProps = { talk: Talk; questions: Reply[] } & ReturnType<typeof usePigeon>;

function Bird({ mood }: { mood: string | number }) {
  return <Image key={mood} className={s.bird} src="/images/pigeon.png" alt="" width={690} height={600} unoptimized loading="eager" />;
}

function Stamp({ entry }: { entry: Entry }) {
  return entry.verdict ? <strong className={s.stamp} data-verdict={entry.verdict}>{entry.verdict}</strong> : null;
}

/** The box to type in, with things to try. */
function Box({ talk, questions, ask, waiting, off, entries }: BoxProps) {
  const [text, setText] = useState("");
  const used = new Set(entries.map((e) => e.said));
  const list = (off ? questions.map((r) => r.q) : [...talk.try, ...questions.map((r) => r.q)]).filter((q) => !used.has(q)).slice(0, 3);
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

/** Ask the pigeon: one thing at a time, very large, with a lie detector. Its words are in content/projects.ts. */
export function Interrogation({ chat, talk, install }: Props) {
  const pigeon = usePigeon(chat.questions, talk);
  const { entries, waiting } = pigeon;
  const last = entries.at(-1);
  const lean = waiting ? 0.5 : last?.lean ?? 0.5;
  const size = (t: string) => (t.length < 34 ? "short" : t.length < 80 ? "middle" : "long");
  return (
    <section id="ask" className={s.ask}>
      <div className={s.dial} data-busy={!!waiting} data-idle={!waiting && last?.lean === undefined} aria-hidden>
        <svg viewBox="0 0 200 108">
          <path d="M14 100A86 86 0 0 1 54 27.2" stroke="var(--disk)" /><path d="M59.5 24A86 86 0 0 1 140.500 24" stroke="var(--hero)" /><path d="M146 27.200A86 86 0 0 1 186 100" stroke="var(--pulse)" />
          <g style={{ transform: `rotate(${(lean - 0.5) * 156}deg)` }}><path d="M100 100V34" stroke="#fff" /></g><circle cx="100" cy="100" r="7" fill="#fff" />
        </svg>
      </div>
      <div className={s.big} aria-live="polite">
        <p>{waiting || last?.said || chat.title}</p>
        {waiting ? <h2 data-size="short">Hmm.</h2> : <h2 key={last?.id} data-size={size(last?.text ?? "")}>{last?.text ?? "Go on, then."}</h2>}
        {!waiting && last && <Stamp key={`s${last.id}`} entry={last} />}
        {!waiting && last?.install && install && <Copy className={s.copy} text={install} />}
      </div>
      <Bird mood={waiting ? "waiting" : entries.length} />
      <Box {...pigeon} talk={talk} questions={chat.questions} />
    </section>
  );
}

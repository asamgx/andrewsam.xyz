"use client";

import Link from "next/link";
import { useState } from "react";
import { saveCut, useCut } from "@/components/unwrapped/cut";
import { ideas, stories } from "@/components/unwrapped/data";
import s from "./picker.module.css";

const groups = ["You", "Your numbers", "Your projects", "Your work", "The ending"];

function Row({ id, title, what, from, on, flip }: { id: string; title: string; what: string; from?: string; on: boolean; flip: (id: string) => void }) {
  return (
    <li>
      <label>
        <input type="checkbox" checked={on} onChange={() => flip(id)} />
        <strong>{title}</strong>
        <span>{what}</span>
        {from && <em>{from}</em>}
      </label>
      {from && <a href={`/unwrapped#${id}`} aria-label={`See ${title}`}>See it</a>}
    </li>
  );
}

export function Picker({ className }: { className: string }) {
  const cut = useCut();
  const [copied, setCopied] = useState("");
  const flip = (id: string) => {
    setCopied("");
    saveCut(cut.includes(id) ? cut.filter((x) => x !== id) : [...cut, id]);
  };
  const playing = stories.filter((x) => cut.includes(x.id));
  const wanted = ideas.filter(([id]) => cut.includes(id));
  const minutes = playing.reduce((n, x) => n + (x.seconds || 8), 0) / 60;

  const text = [
    `Keep: ${playing.map((x) => x.title).join(", ") || "nothing"}`,
    `Remove: ${stories.filter((x) => !cut.includes(x.id)).map((x) => x.title).join(", ") || "nothing"}`,
    `Build next: ${wanted.map((x) => x[1]).join(", ") || "nothing"}`,
  ].join("\n");

  return (
    <main className={`${s.page} ${className}`}>
      <header>
        <h1>What goes in?</h1>
        <p>Tick what you want in the show. It changes straight away.</p>
      </header>
      {groups.map((g) => (
        <section key={g}>
          <h2>{g}</h2>
          <ul>{stories.filter((x) => x.group === g).map((x) => <Row key={x.id} {...x} on={cut.includes(x.id)} flip={flip} />)}</ul>
        </section>
      ))}
      <section>
        <h2>Ideas, not built yet</h2>
        <ul>{ideas.map(([id, title, what]) => <Row key={id} id={id} title={title} what={what} on={cut.includes(id)} flip={flip} />)}</ul>
      </section>
      <footer>
        <p><strong>{playing.length} stories</strong>, about {minutes < 1.25 ? "a minute" : `${Math.round(minutes * 2) / 2} minutes`}{wanted.length > 0 && `, plus ${wanted.length} to build`}</p>
        <button onClick={() => navigator.clipboard.writeText(text).then(() => setCopied("Copied. Paste it in the chat."), () => setCopied(text))}>Copy my choices</button>
        <Link href="/unwrapped">Play it</Link>
        <p role="status">{copied}</p>
      </footer>
    </main>
  );
}

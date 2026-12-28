"use client";

import Image from "next/image";
import { useState } from "react";
import s from "./post.module.css";

// Sample draft, so the layouts have real sentences in them. App names and numbers are Snitchy's example data.
const title = "My Mac was busy and wouldn't tell me why";
const date = "Sample draft";

const suspects = [
  { name: "nsurlsessiond", speed: 5.8, who: "macOS background downloads", why: "Transferring Apple Intelligence models, 66% done.", sure: "Known" },
  { name: "git", speed: 0.99, who: "git, inside Ghostty", why: "Talking to a server in Germany.", sure: "Likely" },
  { name: "Menu Weather", speed: 0.02, who: "Menu Weather", why: "Runs from the Downloads folder, and just used a network it never used before.", sure: "Worth a look" },
];

/** A React component living inside the post. */
function Suspects() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <figure className={s.suspects}>
      <figcaption>Three things are using this Mac&apos;s network. Tap one to question it.</figcaption>
      {suspects.map((x, i) => (
        <button key={x.name} aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)}>
          <i style={{ width: `${Math.max(4, Math.sqrt(x.speed / 5.8) * 100)}%` }} />
          <strong>{open === i ? x.who : x.name}</strong>
          <span>{x.speed} MB/s</span>
          {open === i && <em>{x.why} <b>{x.sure}.</b></em>}
        </button>
      ))}
    </figure>
  );
}

const Code = () => (
  <pre>{`$ snitchy why background
macOS background downloads: Transferring Apple
Intelligence models, 66% done
  Confidence: Known`}</pre>
);

function Body({ notes = false }: { notes?: boolean }) {
  const note = (text: string) => notes && <small className={s.note}>{text}</small>;
  return (
    <div className={s.body}>
      <p>The fan was on. The network was pulling 5 MB/s. I hadn&apos;t asked for anything. So I opened the usual tool, and it gave me a name: <code>nsurlsessiond</code>.</p>
      <p>{note("nsurlsessiond handles downloads for other apps, even after you close them.")}That&apos;s true, and it&apos;s useless. It&apos;s like asking who ate the cake and being told &ldquo;a mouth&rdquo;. It downloads things for other apps, so the name on the bill is never the name you want.</p>
      <h2 id="question">The question is never &ldquo;which process&rdquo;</h2>
      <p>It&apos;s who, where and why. Who is this really for? Where is it going? And why now? Try it yourself:</p>
      <Suspects />
      <h2 id="unknown">Saying &ldquo;I don&apos;t know&rdquo;</h2>
      <p>{note("Every answer in Snitchy is marked Known, Likely or Unknown.")}The hardest part wasn&apos;t finding answers. It was admitting when there isn&apos;t one. A tool that guesses is worse than no tool, because you&apos;ll believe it.</p>
      <Code />
      <h2 id="pigeon">Why a pigeon</h2>
      <p>Pigeons carry messages, sit everywhere, and see everything. Also, nobody suspects them. The trench coat was non-negotiable.</p>
    </div>
  );
}

export function Quiet() {
  return <article className={s.quiet}><header><p>{date}</p><h1>{title}</h1></header><Body /></article>;
}

export function Margins() {
  return (
    <article className={s.margins}>
      <header><h1>{title}</h1><p>{date}</p></header>
      <nav aria-label="In this post"><a href="#question">The question</a><a href="#unknown">Saying “I don’t know”</a><a href="#pigeon">Why a pigeon</a></nav>
      <Body notes />
    </article>
  );
}

export function Loud() {
  return (
    <article className={s.loud}>
      <header><h1>{title}</h1><p>{date}</p><Image src="/lab/pigeon.png" alt="" width={690} height={600} unoptimized loading="eager" /></header>
      <Body />
    </article>
  );
}

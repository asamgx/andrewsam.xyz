"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Project, ProjectPage } from "@/content/types";
import { after, placeOf } from "@/lib/projects";
import { Looks } from "@/components/site/looks";
import { Pigeon } from "@/components/site/pigeon";
import { Copy } from "./copy";
import { Interrogation } from "./pigeon/pigeon";
import s from "./project.module.css";

const img = { unoptimized: true, loading: "eager" } as const;

/** Text between backticks becomes code. */
const rich = (text: string) => text.split("`").map((part, i) => (i % 2 ? <code key={i}>{part}</code> : part));

function Next({ id }: { id: string }) {
  const next = after(id);
  if (!next) return null;
  const photo = next.toy === "looks";
  return (
    <Link className={`${s.next} tone-${next.color}`} data-photo={photo} href={placeOf(next)} transitionTypes={next.page ? undefined : ["back"]}>
      {photo && <Looks />}
      <span><small>Next project</small>{next.name}</span>
    </Link>
  );
}

/** The page of one project. All its words are in content/projects.ts. */
export function Poster({ project, page }: { project: Project; page: ProjectPage }) {
  const { name, line, toy, image, color, site, code } = project;
  return (
    <article className={s.poster}>
      <header className={`tone-${color}`} data-photo={toy === "looks"}>
        {toy === "looks" && <Looks className={s.photo} />}
        <h1>{name}</h1>
        {toy === "pigeon" ? <Pigeon className={s.bird} line={s.line} /> : <p className={s.line}>{line}</p>}
        {toy !== "pigeon" && toy !== "looks" && image && <Image className={s.picture} {...image} alt={image.alt} {...img} />}
        <div className={s.actions}>
          {page.install && <Copy className={s.button} text={page.install} />}
          {site && <a href={site}>Open it</a>}
          {page.chat && <a href="#ask">{page.chat.title}</a>}
          {code && <a href={code}>See the code</a>}
        </div>
      </header>
      <section className={s.why}>
        <p>{rich(page.problem)}</p>
        <dl>{page.points.map((p) => <div key={p.title}><dt>{p.title}</dt><dd>{p.text}</dd></div>)}</dl>
      </section>
      {page.screen && (
        <section className={s.stage}>
          <h2>{page.screen.title}</h2>
          <Image className={s.screen} {...page.screen.image} alt={page.screen.image.alt} {...img} />
        </section>
      )}
      {page.chat?.talk && <Interrogation chat={page.chat} talk={page.chat.talk} install={page.install} />}
      {page.chat && !page.chat.talk && <Chat chat={page.chat} install={page.install} pigeon={toy === "pigeon"} code={code} />}
      <section className={s.facts}>
        <h2>{page.closing.title}</h2>
        {page.closing.text.map((t) => <p key={t}>{t}</p>)}
      </section>
      <Next id={project.id} />
    </article>
  );
}

function Chat({ chat, install, pigeon, code }: { chat: NonNullable<ProjectPage["chat"]>; install?: string; pigeon: boolean; code?: string }) {
  const { questions } = chat;
  const [asked, setAsked] = useState([0]);
  const end = useRef<HTMLDivElement>(null);
  const left = questions.map((_, i) => i).filter((i) => !asked.includes(i));
  useEffect(() => {
    if (asked.length > 1) end.current?.scrollIntoView({ block: "end", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }, [asked]);
  return (
    <section id="ask" className={s.ask}>
      <header>
        <h2>{chat.title}</h2>
        {pigeon && <Image key={asked.length} src="/images/pigeon.png" alt="" width={690} height={600} {...img} />}
      </header>
      <div className={s.talk}>
        <div aria-live="polite">
          {asked.map((i) => (
            <div key={i}>
              <p className={s.q}>{questions[i].q}</p>
              <div className={s.a}>{questions[i].a} {questions[i].install && install && <Copy className={s.button} text={install} />}</div>
            </div>
          ))}
        </div>
        <div ref={end} className={s.choices}>
          {left.map((i) => <button key={i} onClick={() => setAsked([...asked, i])}>{questions[i].q}</button>)}
          {!left.length && <p>{chat.end} {code && <a href={code}>Read the full manual</a>}</p>}
        </div>
      </div>
    </section>
  );
}

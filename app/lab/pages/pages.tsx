"use client";

import Link from "next/link";
import { useEffect, useSyncExternalStore } from "react";
import { UnwrappedLink } from "../unwrapped/door";
import { AskThePigeon, Manual, Poster } from "./project";
import { BigType, Paper, Sheet, Timeline } from "./resume";
import { Loud, Margins, Quiet } from "./post";
import s from "./pages.module.css";

const pages = [
  { id: "project", name: "Project", options: [["Poster", Poster], ["Manual", Manual], ["Ask the pigeon", AskThePigeon]] },
  { id: "resume", name: "Resume", options: [["Paper", Paper], ["Timeline", Timeline], ["Big type", BigType]] },
  { id: "post", name: "Blog post", options: [["Quiet", Quiet], ["Margin notes", Margins], ["Loud", Loud]] },
] as const;

function subscribe(update: () => void) {
  addEventListener("hashchange", update);
  return () => removeEventListener("hashchange", update);
}

function show(page: string, option: number) {
  location.hash = `${page}-${option + 1}`;
  scrollTo({ top: 0, behavior: "instant" });
}

function flip() {
  const root = document.documentElement.dataset;
  root.mode = root.mode === "dark" ? "light" : "dark";
  localStorage.setItem("mode", root.mode);
}

export function Pages({ className }: { className: string }) {
  const hash = useSyncExternalStore(subscribe, () => location.hash.slice(1), () => "");
  const [id, number] = hash.split("-");
  const page = pages.find((p) => p.id === id) ?? pages[0];
  const at = Math.min(2, Math.max(0, (Number(number) || 1) - 1));
  const View = page.options[at][1];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.repeat) return;
      if (["1", "2", "3"].includes(e.key)) show(page.id, Number(e.key) - 1);
      if (e.key.toLowerCase() === "d") flip();
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [page.id]);

  return (
    <div className={`${s.page} ${className}`}>
      <nav className={s.nav} aria-label="Main">
        <Link href="/lab/full">Andrew</Link>
        <Link href="/lab/full#projects">Projects</Link>
        <Link href="/lab/full#work">Work</Link>
        <UnwrappedLink />
        <Link href="/lab/full#hi">Say hi</Link>
      </nav>
      <main key={`${page.id}-${at}`} className={s.view}><View /></main>
      {page.id === "resume" && at !== 0 && <div className={s.print}><Sheet /></div>}
      <div className={s.bar} role="group" aria-label="Design options">
        <div>{pages.map((p) => <button key={p.id} aria-pressed={p === page} onClick={() => show(p.id, 0)}>{p.name}</button>)}</div>
        <div>
          {page.options.map(([name], i) => <button key={name} aria-pressed={i === at} onClick={() => show(page.id, i)}>{i + 1} {name}</button>)}
          <button onClick={flip}>Dark (D)</button>
        </div>
      </div>
    </div>
  );
}

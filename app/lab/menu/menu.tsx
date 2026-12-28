"use client";

import { Rethink_Sans } from "next/font/google";
import { useRouter } from "next/navigation";
import { addTransitionType, startTransition, useEffect, useId, useRef, useState } from "react";
import { site } from "@/data/site";
import { palettes } from "@/data/theme";
import { links } from "../content";
import { flip, set, useSetting } from "../settings";
import s from "./menu.module.css";

const sans = Rethink_Sans({ subsets: ["latin"] });

type Item = { name: string; hint: string; words?: string; href?: string; run?: () => void | Promise<void>; stay?: string };

const repaint = () => {
  const i = palettes.findIndex((p) => p.id === document.documentElement.dataset.palette);
  set("palette", palettes[(i + 1) % palettes.length].id);
};

const items: Item[] = [
  { name: "Home", hint: "The front page", words: "andrew start", href: "/lab/full" },
  { name: "Projects", hint: "Everything I build", words: "work apps tools", href: "/lab/full#projects" },
  { name: "Snitchy", hint: "Ask the pigeon", words: "network mac bird", href: "/lab/project" },
  { name: "Resume", hint: "In 10 seconds or all day", words: "cv work jobs experience", href: "/lab/resume" },
  { name: "Writing", hint: "The blog", words: "blog posts", href: "/lab/blog" },
  { name: "Unwrapped", hint: "Play my year", words: "year story stats", href: "/lab/unwrapped" },
  { name: "Lights", hint: "Switch light and dark", words: "dark light mode theme", run: flip },
  { name: "Repaint", hint: "Try other colors", words: "palette theme colors", run: repaint, stay: "Repainted" },
  { name: "Copy email", hint: site.email, words: "contact hi mail", run: () => navigator.clipboard.writeText(site.email), stay: "Copied" },
  { name: "GitHub", hint: "All the code", words: "code source", href: links.github },
  { name: "Simroll", hint: "Film looks for any photo", words: "photo fuji camera", href: links.simroll },
  { name: "LinkedIn", hint: "The formal version", words: "contact", href: site.linkedin },
];

function find(text: string) {
  const q = text.trim().toLowerCase();
  if (!q) return items;
  const score = (i: Item) => {
    const name = i.name.toLowerCase();
    if (name.startsWith(q)) return 0;
    if (name.includes(q)) return 1;
    return `${i.words} ${i.hint}`.toLowerCase().split(" ").some((w) => w.startsWith(q)) ? 2 : 9;
  };
  return items.filter((i) => score(i) < 9).sort((a, b) => score(a) - score(b));
}

/** Opens with Command or Control and K. Three looks, chosen with data-menu on <html>. */
export function Menu() {
  const dialog = useRef<HTMLDialogElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const id = useId();
  const router = useRouter();
  const look = useSetting("menu", "big");
  const [text, setText] = useState("");
  const [at, setAt] = useState(0);
  const [done, setDone] = useState("");
  const found = find(text);
  const item = found[at];

  useEffect(() => {
    const open = () => {
      if (dialog.current?.open) return dialog.current.close();
      setText("");
      setAt(0);
      setDone("");
      dialog.current?.showModal();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() !== "k" || !(e.metaKey || e.ctrlKey) || e.repeat) return;
      e.preventDefault();
      open();
    };
    addEventListener("keydown", onKey);
    addEventListener("open-menu", open);
    return () => {
      removeEventListener("keydown", onKey);
      removeEventListener("open-menu", open);
    };
  }, []);

  useEffect(() => {
    list.current?.children[at]?.scrollIntoView({ block: "nearest" });
  }, [at, text]);

  async function pick(chosen: Item | undefined) {
    if (!chosen) return;
    if (chosen.run) {
      try {
        await chosen.run();
      } catch {
        return setDone("That didn’t work");
      }
      if (chosen.stay) return setDone(chosen.stay);
    }
    dialog.current?.close();
    const { href } = chosen;
    if (!href) return;
    if (!href.startsWith("/")) return void location.assign(href);
    startTransition(() => {
      if (href.startsWith("/lab/full")) addTransitionType("back");
      router.push(href);
    });
  }

  const ghost = item && text && item.name.toLowerCase().startsWith(text.toLowerCase()) ? item.name.slice(text.length) : "";

  return (
    <dialog
      ref={dialog}
      className={`${s.menu} ${sans.className}`}
      data-look={look}
      aria-label="Quick menu"
      onClick={(e) => { if (e.target === e.currentTarget) e.currentTarget.close(); }}
      onKeyDown={(e) => {
        // Command K still reaches the page, to close the menu. Other keys stay in here.
        if (!(e.metaKey || e.ctrlKey)) e.stopPropagation();
        const step = { ArrowDown: 1, ArrowUp: -1 }[e.key];
        if (step && found.length) {
          e.preventDefault();
          setAt((at + step + found.length) % found.length);
          setDone("");
        }
        if (e.key === "Enter" && e.target instanceof HTMLInputElement && !e.nativeEvent.isComposing) {
          e.preventDefault();
          pick(item);
        }
      }}
    >
      <div>
        <label>
          <span>{look === "sentence" ? "Take me to" : "Where to?"}</span>
          <span className={s.type}>
            <input
              autoFocus value={text} role="combobox" aria-expanded aria-controls={id} aria-autocomplete="list"
              aria-activedescendant={item ? `${id}-${at}` : undefined} autoComplete="off" spellCheck={false}
              placeholder={look === "sentence" ? item?.name.toLowerCase() : "Type a name"}
              onChange={(e) => { setText(e.target.value); setAt(0); setDone(""); }}
            />
            {ghost && <i aria-hidden><b>{text}</b>{ghost}</i>}
          </span>
        </label>
        <ul ref={list} id={id} role="listbox" aria-label="Places and actions">
          {found.map((i, n) => (
            <li key={i.name} id={`${id}-${n}`} role="option" aria-selected={n === at} onPointerMove={() => n !== at && setAt(n)} onClick={() => pick(i)}>
              <strong>{i.name}</strong>
              <span>{n === at && done ? done : i.hint}</span>
            </li>
          ))}
        </ul>
        {!found.length && <p>Nothing called “{text}”. Even the pigeon hasn’t heard of it.</p>}
        <p className={s.said} role="status">{done}</p>
      </div>
    </dialog>
  );
}

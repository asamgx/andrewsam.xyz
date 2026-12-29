"use client";

import { Rethink_Sans } from "next/font/google";
import { useRouter } from "next/navigation";
import { addTransitionType, startTransition, useEffect, useId, useRef, useState } from "react";
import { match, type Listed } from "@/components/blog/styles";
import { me } from "@/content/me";
import { palettes } from "@/lib/palettes";
import type { Guess } from "@/components/search/guess";
import { useGuess } from "@/components/search/use-guess";
import { flip, set } from "@/components/site/settings";
import { toTop } from "@/components/site/move/top";
import { places, type Place } from "./places";
import s from "./menu.module.css";

const sans = Rethink_Sans({ subsets: ["latin"] });

type Item = Place & { run?: () => void | string | Promise<void>; stay?: string };

const repaint = () => {
  const i = palettes.findIndex((p) => p.id === document.documentElement.dataset.palette);
  const next = palettes[(i + 1) % palettes.length];
  set("palette", next.id);
  return `Now ${next.name}. Again?`;
};

/** What the places without an address do. `stay` keeps the menu open and says so, unless `run` has something better to say. */
const actions: Record<string, Pick<Item, "run" | "stay">> = {
  Lights: { run: flip },
  Repaint: { run: repaint, stay: "Repainted" },
  "Copy email": { run: () => navigator.clipboard.writeText(me.email), stay: "Copied" },
};

const everything: Item[] = places.map((p) => ({ ...p, ...actions[p.name] }));

function find(items: Item[], text: string) {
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

/** Posts show up once you type, after the pages. */
const findPosts = (posts: Listed[], text: string): Item[] =>
  text.trim().length < 2 ? [] : posts
    .map((p) => ({ p, score: match(p, text) }))
    .filter((x) => x.score)
    .sort((a, b) => a.score! - b.score!)
    .map(({ p }) => ({ name: p.post.title, hint: "Post", href: `/blog/${p.slug}` }));

/** How much to shrink the letters so `length` of them fit where `room` normally do. */
const fit = (length: number, room: number) => Math.max(0.3, Math.min(1, room / length));

/** The best guess, when nothing matches the words. */
function fromGuess(guess: Guess, items: Item[], posts: Listed[]): Item[] {
  const place = "place" in guess && items.find((i) => i.name === guess.place);
  if (place) return [{ ...place, hint: "Best guess, by AI" }];
  const post = "post" in guess && posts.find((p) => p.slug === guess.post);
  return post ? [{ name: post.post.title, hint: "Best guess, by AI", href: `/blog/${post.slug}` }] : [];
}

/** Opens with Command or Control and K. You finish the sentence "Take me to". */
export function Menu({ blog }: { blog: boolean }) {
  // The blog stays out of the menu until it has a post.
  const items = blog ? everything : everything.filter((i) => i.href !== "/blog");
  const dialog = useRef<HTMLDialogElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const asked = useRef(false);
  const id = useId();
  const router = useRouter();
  const [text, setText] = useState("");
  const [at, setAt] = useState(0);
  // What was just done, and by which one.
  const [done, setDone] = useState<{ name: string; what: string } | null>(null);
  const [posts, setPosts] = useState<Listed[]>([]);
  const sure = [...find(items, text), ...findPosts(posts, text)];
  const { guess, thinking } = useGuess(text, { when: !sure.length });
  const found = sure.length || !guess ? sure : fromGuess(guess, items, posts);
  const item = found[at];

  useEffect(() => {
    const open = () => {
      if (dialog.current?.open) return dialog.current.close();
      setText("");
      setAt(0);
      setDone(null);
      dialog.current?.showModal();
      // The posts load the first time the menu opens. Without them the rest still works.
      if (blog && !asked.current) {
        asked.current = true;
        fetch("/posts.json").then((r) => r.json()).then(setPosts).catch(() => { asked.current = false; });
      }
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
  }, [blog]);

  useEffect(() => {
    list.current?.children[at]?.scrollIntoView({ block: "nearest" });
  }, [at, text]);

  async function pick(chosen: Item | undefined) {
    if (!chosen) return;
    if (chosen.run) {
      const say = (what: string) => setDone({ name: chosen.name, what });
      try {
        const said = await chosen.run();
        if (chosen.stay) return say(said || chosen.stay);
      } catch {
        return say("That didn’t work");
      }
    }
    dialog.current?.close();
    const { href } = chosen;
    if (!href) return;
    if (!href.startsWith("/")) return void location.assign(href);
    toTop(href);
    startTransition(() => {
      if (href === "/" || href.startsWith("/#")) addTransitionType("back");
      router.push(href);
    });
  }

  const ghost = item && text && item.name.toLowerCase().startsWith(text.toLowerCase()) ? item.name.slice(text.length) : "";

  return (
    <dialog
      ref={dialog}
      className={`${s.menu} ${sans.className}`}
      aria-label="Quick menu"
      onClick={(e) => { if (e.target === e.currentTarget) e.currentTarget.close(); }}
      onKeyDown={(e) => {
        // Command K still reaches the page, to close the menu. Other keys stay in here.
        if (!(e.metaKey || e.ctrlKey)) e.stopPropagation();
        const step = { ArrowDown: 1, ArrowUp: -1 }[e.key];
        if (step && found.length) {
          e.preventDefault();
          setAt((at + step + found.length) % found.length);
          setDone(null);
        }
        if (e.key === "Enter" && e.target instanceof HTMLInputElement && !e.nativeEvent.isComposing) {
          e.preventDefault();
          pick(item);
        }
      }}
    >
      <div>
        {/* Long sentences get smaller letters, so they stay readable. */}
        <label style={{ "--fit": fit(text.length + 11, 22), "--fit-phone": fit(text.length, 13) } as React.CSSProperties}>
          <span>Take me to</span>
          <span className={s.type}>
            <input
              autoFocus value={text} role="combobox" aria-expanded aria-controls={id} aria-autocomplete="list"
              aria-activedescendant={item ? `${id}-${at}` : undefined} autoComplete="off" spellCheck={false}
              placeholder={item?.name.toLowerCase()}
              onChange={(e) => { setText(e.target.value); setAt(0); setDone(null); }}
            />
            {ghost && <i aria-hidden><b>{text}</b>{ghost}</i>}
          </span>
        </label>
        <ul ref={list} id={id} role="listbox" aria-label="Places and actions">
          {found.map((i, n) => (
            <li key={i.name} id={`${id}-${n}`} role="option" aria-selected={n === at} onPointerMove={() => n !== at && setAt(n)} onClick={() => pick(i)}>
              <strong data-outside={i.href?.startsWith("http") || undefined}>{i.name}</strong>
              <span>{done?.name === i.name ? done.what : i.hint}</span>
            </li>
          ))}
        </ul>
        {!found.length && <p>{thinking ? "Asking the pigeon…" : `Nothing called “${text}”. Even the pigeon hasn’t heard of it.`}</p>}
        <p className={s.said} role="status">{done?.what}</p>
      </div>
    </dialog>
  );
}

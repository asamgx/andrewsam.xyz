"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { useState } from "react";
import { useGuess } from "@/components/search/use-guess";
import { PostBox } from "./box";
import { match, type Listed } from "./styles";
import s from "./finder.module.css";

/** Every post, or the ones that fit the search and the tag. Both are kept in the address, so a result can be shared. */
export function Finder({ posts }: { posts: Listed[] }) {
  const params = useSearchParams();
  const path = usePathname();
  const tag = params.get("tag");
  const [text, setText] = useState(params.get("q") ?? "");
  const tags = [...new Set(posts.flatMap((p) => p.post.tags ?? []))].sort();

  const go = (q: string, t: string | null) => {
    const next = new URLSearchParams();
    if (q.trim()) next.set("q", q);
    if (t) next.set("tag", t);
    history.replaceState(null, "", next.size ? `${path}?${next}` : path);
  };

  const found = posts
    .filter((p) => !tag || p.post.tags?.includes(tag))
    .map((p) => ({ p, score: match(p, text) }))
    .filter((x) => x.score)
    .sort((a, b) => a.score! - b.score!)
    .map((x) => x.p);

  const { guess, thinking } = useGuess(text, { when: !found.length && !tag, postsOnly: true });
  const maybe = !found.length && guess && "post" in guess ? posts.filter((p) => p.slug === guess.post) : [];

  return (
    <>
      <div className={s.find} role="search">
        <input type="search" value={text} placeholder="Search posts" aria-label="Search posts" onChange={(e) => { setText(e.target.value); go(e.target.value, tag); }} />
        {tags.map((t) => <button key={t} aria-pressed={t === tag} onClick={() => go(text, t === tag ? null : t)}>{t}</button>)}
      </div>
      <p className={s.said} role="status">{(text.trim() || tag) && (maybe.length ? "No exact match, showing a best guess" : `${found.length} ${found.length === 1 ? "post" : "posts"} found`)}</p>
      {maybe.length > 0 && <p className={s.none}>No post says exactly that. Best guess, by AI:</p>}
      {found.length || maybe.length ? <Posts posts={found.length ? found : maybe} /> : (
        <p className={s.none}>{thinking ? "Asking the pigeon…" : "Nothing about that yet."} <button onClick={() => { setText(""); go("", null); }}>Show everything</button></p>
      )}
    </>
  );
}

export function Posts({ posts }: { posts: Listed[] }) {
  return <div className={s.posts}>{posts.map(({ slug, post }) => <PostBox key={slug} post={post} href={`/blog/${slug}`} />)}</div>;
}

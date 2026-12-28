"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Carry } from "@/app/lab/move/move";
import { styles, type Post, type PostStyle } from "./styles";
import s from "./post.module.css";

type Props = { slug: string; post: Post; headings: { title: string; id: string }[]; children: React.ReactNode };

/** One layout for every post. `data-style` decides how it looks, so changing style never touches the text. */
export function Article({ slug, post, headings, children }: Props) {
  const [style, setStyle] = useState<PostStyle>(post.style);

  // Drafts can be tried in every style before choosing one.
  useEffect(() => {
    if (!post.draft) return;
    const onKey = (e: KeyboardEvent) => {
      const next = (Object.keys(styles) as PostStyle[])[Number(e.key) - 1];
      if (next && !e.metaKey && !e.ctrlKey && !e.altKey) setStyle(next);
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [post.draft]);

  return (
    <>
      <article className={s.post} data-style={style}>
        <Carry name={`post-${slug}`}><header>
          <Carry name={`post-${slug}-title`} text><h1>{post.title}</h1></Carry>
          <p>{post.draft ? "Sample draft" : post.date}</p>
          {post.cover && style === "loud" && <Image src={post.cover} alt="" width={690} height={600} unoptimized loading="eager" />}
        </header></Carry>
        {style === "margins" && headings.length > 1 && (
          <nav aria-label="In this post">{headings.map((h) => <a key={h.id} href={`#${h.id}`}>{h.title}</a>)}</nav>
        )}
        <div className={s.body}>{children}</div>
      </article>
      {post.draft && (
        <div className={s.try} role="group" aria-label="Try this draft in another style">
          <span>Draft, try it as</span>
          {(Object.keys(styles) as PostStyle[]).map((id, i) => (
            <button key={id} aria-pressed={id === style} onClick={() => setStyle(id)}>{i + 1} {styles[id]}</button>
          ))}
        </div>
      )}
    </>
  );
}

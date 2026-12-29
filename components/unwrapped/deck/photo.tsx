import { Logo } from "@/components/site/logo";
import type { Shot } from "./shots";
import s from "./photo.module.css";

export const layouts = { full: "Edge to edge", framed: "Framed" } as const;
export type Layout = keyof typeof layouts;

/** One card with its photo. Its angle and light come from --x and --y, from 0 to 1. */
export function PhotoCard({ card, layout }: { card: Shot; layout: Layout }) {
  return (
    <article className={`${s.card} ${s[layout]}`} style={{ "--back": card.back, "--ink": card.ink } as React.CSSProperties}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <span className={s.photo}><img src={card.photo} alt={card.alt} width={1000} height={1400} /></span>
      <div className={s.words}>
        <h3 data-long={card.title.length > 8}>{card.title}</h3>
        <p>{card.text}</p>
      </div>
      <footer>
        <Logo />
        <span>{card.facts[0][0]} <b>{card.facts[0][1]}</b></span>
        <span>{card.number}</span>
      </footer>
      <i className={s.light} aria-hidden />
    </article>
  );
}

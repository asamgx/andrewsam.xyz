import { Logo } from "@/components/site/logo";
import { deck, type CardInfo } from "./deck";
import s from "./photo.module.css";

export const layouts = { full: "Edge to edge", framed: "Framed" } as const;
export type Layout = keyof typeof layouts;

// Shot in Blender, one object per card: notes/cards-3d. Each has the color of its backdrop and a dark ink from the same family.
const shots: Partial<Record<CardInfo["id"], { back: string; ink: string; alt: string }>> = {
  hour: { back: "#3b2f93", ink: "#f4edff", alt: "A red flip clock under a full moon" },
  stars: { back: "#f78fae", ink: "#4a0b26", alt: "A glass jar full of gold stars" },
  simroll: { back: "#2f86d6", ink: "#ffffff", alt: "A roll of film with one photo in six looks" },
  snitchy: { back: "#14825b", ink: "#eafbe9", alt: "A pigeon in a gold coat, built from small blocks" },
};
export const shot = deck.filter((c) => shots[c.id]);

/** One card with its photo. Its angle and light come from --x and --y, from 0 to 1. */
export function PhotoCard({ card, layout }: { card: CardInfo; layout: Layout }) {
  const { back, ink, alt } = shots[card.id]!;
  return (
    <article className={`${s.card} ${s[layout]}`} style={{ "--back": back, "--ink": ink } as React.CSSProperties}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <span className={s.photo}><img src={`/images/cards/${card.id}.webp`} alt={alt} width={1000} height={1400} /></span>
      <div className={s.words}>
        <h3>{card.title}</h3>
        <p>{card.text}</p>
      </div>
      <footer>
        <Logo />
        <span>{card.facts[0][0]} <b>{card.facts[0][1]}</b></span>
        <span>{deck.indexOf(card) + 1} of {deck.length}</span>
      </footer>
      <i className={s.light} aria-hidden />
    </article>
  );
}

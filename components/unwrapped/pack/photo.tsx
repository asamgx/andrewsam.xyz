import { Logo } from "@/components/site/logo";
import type { Shot } from "./shots";
import s from "./photo.module.css";

/** One plain card, for browsers without 3D. */
export function PhotoCard({ card }: { card: Shot }) {
  return (
    <article className={s.card} style={{ "--back": card.back, "--ink": card.ink } as React.CSSProperties}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <span className={s.photo}><img src={card.photo} alt={card.alt} width={1000} height={1400} /></span>
      <div className={s.words}>
        <h3 data-long={card.title.length > 8}>{card.title}</h3>
        <p>{card.text}</p>
      </div>
      <footer>
        <Logo />
        <span>{card.fact[0]} <b>{card.fact[1]}</b></span>
        <span>{card.number}</span>
      </footer>
    </article>
  );
}

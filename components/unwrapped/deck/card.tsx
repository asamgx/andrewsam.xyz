"use client";

import { Logo } from "@/components/site/logo";
import { Art, Front } from "./art";
import { deck, type CardInfo } from "./deck";
import s from "./card.module.css";

export const styles = { full: "Full art", collector: "Collector", window: "Window" } as const;
export type Style = keyof typeof styles;

const Foil = ({ finish }: { finish: CardInfo["finish"] }) => <i className={s.foil} data-finish={finish} aria-hidden />;
const number = (c: CardInfo) => `${deck.indexOf(c) + 1}`.padStart(2, "0");
const Facts = ({ card }: { card: CardInfo }) => <dl>{card.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>;

/** One card. Its angle and light come from --x and --y, from 0 to 1. */
export function Card({ card, style }: { card: CardInfo; style: Style }) {
  const size = card.title.length > 7 ? "long" : card.title.length > 6 ? "middle" : "short";
  return (
    <article className={`${s.card} ${s[style]}`} data-finish={card.finish} data-size={size} style={{ "--back": card.back, "--ink": card.ink } as React.CSSProperties}>
      {style === "full" && (
        <>
          <Art id={card.id} /><Foil finish={card.finish} /><Front id={card.id} />
          <header><h3>{card.title}</h3><small>{number(card)}</small></header>
          <footer><p>{card.text}</p></footer>
        </>
      )}
      {style === "collector" && (
        <>
          <Foil finish={card.finish} />
          <header><h3>{card.title}</h3><Logo /></header>
          <div className={s.pane}><Art id={card.id} /><Foil finish={card.finish} /><Front id={card.id} /></div>
          <div className={s.kind}><b>{card.kind}</b><span>{card.rarity}</span></div>
          <p>{card.text}</p>
          <Facts card={card} />
          <footer><span>Andrew, unwrapped 2026</span><span>{number(card)} of {deck.length}</span></footer>
        </>
      )}
      {style === "window" && (
        <>
          <div className={s.pane}><Art id={card.id} /><Foil finish={card.finish} /><Front id={card.id} /></div>
          <h3>{card.title}</h3>
          <Facts card={card} />
          <small>{number(card)}</small>
        </>
      )}
    </article>
  );
}

export function Back() {
  return <div className={s.reverse}><i className={s.foil} data-finish="holo" /><Logo /><b>Andrew,<br />unwrapped</b></div>;
}

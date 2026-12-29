import { deck, type CardId } from "./deck";

// Shot in Blender, one object per card: notes/cards-3d. `back` is the color of its backdrop, `ink` what is readable on it.
const shots: Partial<Record<CardId, { back: string; ink: string; alt: string }>> = {
  hour: { back: "#3b2f93", ink: "#f4edff", alt: "A red flip clock under a full moon" },
  stars: { back: "#f78fae", ink: "#4a0b26", alt: "A glass jar full of gold stars" },
  simroll: { back: "#2f86d6", ink: "#ffffff", alt: "A roll of film with one photo in six looks" },
  snitchy: { back: "#14825b", ink: "#eafbe9", alt: "A pigeon in a gold coat, built from small blocks" },
};

/** The cards that have their photo, in the order they come out of the pack. */
export const shot = deck.flatMap((card, i) => {
  const s = shots[card.id];
  return s ? [{ ...card, ...s, number: `${i + 1} of ${deck.length}`, photo: `/images/cards/${card.id}.webp`, foil: `/images/cards/${card.id}-foil.webp` }] : [];
});
export type Shot = (typeof shot)[number];

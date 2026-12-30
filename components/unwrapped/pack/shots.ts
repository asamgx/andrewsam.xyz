import { cards } from "@/content/unwrapped";

type CardId = keyof typeof cards;

// Shot in Blender, one object per card: notes/cards-3d. `back` is the color of its backdrop, `ink` what is readable on it, `table` the page around it if not the backdrop.
const shots: Record<CardId, { back: string; ink: string; alt: string; table?: string }> = {
  year: { back: "#f4553f", ink: "#fff6ea", alt: "Twelve stacks of gold coins, one for each month" },
  day: { back: "#a5ebc6", ink: "#0a3d2a", alt: "A weekly pill box with Wednesday overflowing" },
  hour: { back: "#3b2f93", ink: "#f4edff", alt: "A red flip clock under a full moon" },
  stars: { back: "#f78fae", ink: "#4a0b26", alt: "A glass jar full of gold stars" },
  dotfiles: { back: "#f77a3c", ink: "#2b0f02", alt: "A control panel with too many knobs and switches" },
  simroll: { back: "#2f86d6", ink: "#ffffff", alt: "A roll of film with one photo in six looks" },
  snitchy: { back: "#14825b", ink: "#eafbe9", alt: "A pigeon in a gold coat, built from small blocks" },
  wtfsiw: { back: "#f6c945", ink: "#2e1c00", alt: "An old television showing a question mark, and a bucket of popcorn" },
  storix: { back: "#a98cf0", ink: "#1f0f4a", alt: "A suitcase too full to close" },
  brewsync: { back: "#0f8f84", ink: "#eafffb", alt: "Two identical mugs of beer" },
  you: { back: "#1f1933", ink: "#ffe7b5", table: "#6a3df0", alt: "A gold mirror on a stand" },
  hi: { back: "#a9dcf2", ink: "#3a0c08", alt: "A red telephone, off the hook" },
};

/** Every card with its photo and its words from content/unwrapped.ts, in the order they come out of the pack. */
export const shot = (Object.keys(cards) as CardId[]).map((id, i, all) => ({ id, ...cards[id], ...shots[id], number: `${i + 1} of ${all.length}`, photo: `/images/cards/${id}.webp`, foil: `/images/cards/${id}-foil.webp` }));
export type Shot = (typeof shot)[number];

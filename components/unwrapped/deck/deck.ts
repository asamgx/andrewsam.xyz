import { cards } from "@/content/unwrapped";

export type Finish = "gloss" | "holo" | "ice" | "gold" | "glow";
export type CardId = keyof typeof cards;
export type CardInfo = { id: CardId; title: string; kind: string; text: string; facts: [string, string][]; rarity: "Common" | "Rare" | "One of one"; finish: Finish; back: string; ink: string };

const looks: Record<CardId, Pick<CardInfo, "finish" | "back" | "ink">> = {
  year: { finish: "gloss", back: "#ff5b3a", ink: "#16141f" },
  day: { finish: "gloss", back: "#eafbe9", ink: "#0b4c36" },
  hour: { finish: "glow", back: "#1b1b2e", ink: "#e9dcff" },
  stars: { finish: "ice", back: "#f6a9c0", ink: "#16141f" },
  dotfiles: { finish: "gloss", back: "#12805a", ink: "#eafbe9" },
  simroll: { finish: "gloss", back: "#2a6fb0", ink: "#ffffff" },
  snitchy: { finish: "holo", back: "#1b1b2e", ink: "#c9aaf8" },
  wtfsiw: { finish: "gloss", back: "#f6a9c0", ink: "#16141f" },
  storix: { finish: "ice", back: "#eafbe9", ink: "#0b4c36" },
  brewsync: { finish: "gloss", back: "#ffc936", ink: "#16141f" },
  you: { finish: "gold", back: "#f2b91d", ink: "#16141f" },
  hi: { finish: "gloss", back: "#ff5b3a", ink: "#16141f" },
};

/** Every card, in the order they come out of the pack. The words are in content/unwrapped.ts. */
export const deck: CardInfo[] = (Object.keys(cards) as CardId[]).map((id) => ({ id, ...cards[id], ...looks[id] }));

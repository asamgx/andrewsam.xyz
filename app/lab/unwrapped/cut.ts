import { useSyncExternalStore } from "react";
import type { StoryId } from "./data";

// Which stories are in, kept in this browser only.
const key = "unwrapped-stories";
// The show for now. To be settled once the content is final.
const chosen: string[] = ["start", "year", "day", "hour", "stars", "top", "simroll", "snitchy", "wtfsiw", "tools", "you", "hi"] satisfies StoryId[];
let raw: string | null = null;
let saved = chosen;

function read() {
  const next = localStorage.getItem(key);
  if (next !== raw) {
    raw = next;
    saved = next ? next.split(",") : chosen;
  }
  return saved;
}

function subscribe(update: () => void) {
  addEventListener("storage", update);
  addEventListener(key, update);
  return () => {
    removeEventListener("storage", update);
    removeEventListener(key, update);
  };
}

/** Ids of the chosen stories and ideas. */
export const useCut = () => useSyncExternalStore(subscribe, read, () => chosen);

export function saveCut(ids: string[]) {
  localStorage.setItem(key, ids.join(","));
  dispatchEvent(new Event(key));
}

function watchLook(update: () => void) {
  const observer = new MutationObserver(update);
  observer.observe(document.documentElement, { attributeFilter: ["data-look"] });
  return () => observer.disconnect();
}
export const useLook = () => useSyncExternalStore(watchLook, () => document.documentElement.dataset.look, () => "glow");

export type { StoryId };

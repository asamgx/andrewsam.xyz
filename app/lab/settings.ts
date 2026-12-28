import { useSyncExternalStore } from "react";

// Small settings kept as data attributes on <html>, so CSS can use them too.
const root = () => document.documentElement;
type Key = "palette" | "mode" | "move" | "menu";

export function set(key: Key, value: string) {
  root().dataset[key] = value;
  // Light or dark is remembered. The rest are only being tried, for this tab.
  (key === "mode" ? localStorage : sessionStorage).setItem(key, value);
}

export const flip = () => set("mode", root().dataset.mode === "dark" ? "light" : "dark");

function subscribe(update: () => void) {
  const observer = new MutationObserver(update);
  observer.observe(root(), { attributeFilter: ["data-palette", "data-mode", "data-move", "data-menu"] });
  return () => observer.disconnect();
}

export const useSetting = (key: Key, first: string) => useSyncExternalStore(subscribe, () => root().dataset[key] ?? first, () => first);

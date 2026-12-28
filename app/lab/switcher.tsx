"use client";

import { useEffect, useSyncExternalStore } from "react";
import s from "./switcher.module.css";

const palettes = [
  ["sunflower", "Sunflower", ["#ffc936", "#ff5b3a", "#12805a"]],
  ["pigeon", "Pigeon", ["#c9aaf8", "#ffb27a", "#465ea8"]],
  ["velvia", "Velvia", ["#0b6b49", "#f8b0c5", "#f0583c"]],
  ["desert", "Desert", ["#8cc3f2", "#e2703f", "#7a2611"]],
] as const;

const root = () => document.documentElement;

function set(key: "palette" | "mode", value: string) {
  root().dataset[key] = value;
  localStorage.setItem(`lab-${key}`, value);
}

const flip = () => set("mode", root().dataset.mode === "dark" ? "light" : "dark");

function subscribe(update: () => void) {
  const observer = new MutationObserver(update);
  observer.observe(root(), { attributeFilter: ["data-palette", "data-mode"] });
  return () => observer.disconnect();
}

export function Switcher() {
  const palette = useSyncExternalStore(subscribe, () => root().dataset.palette, () => "sunflower");
  const mode = useSyncExternalStore(subscribe, () => root().dataset.mode, () => "light");

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.repeat) return;
      if (e.key.toLowerCase() === "d") return flip();
      const option = palettes[Number(e.key) - 1];
      if (option) set("palette", option[0]);
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className={s.bar} role="group" aria-label="Color options">
      {palettes.map(([id, name, colors], i) => (
        <button key={id} onClick={() => set("palette", id)} aria-pressed={palette === id} aria-label={name}>
          <i aria-hidden>{colors.map((c) => <b key={c} style={{ background: c }} />)}</i>
          <span>{i + 1} {name}</span>
        </button>
      ))}
      <button className={s.mode} onClick={flip}>{mode === "dark" ? "Light" : "Dark"} (D)</button>
    </div>
  );
}

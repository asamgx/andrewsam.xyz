"use client";

import { usePathname } from "next/navigation";
import { useEffect, useSyncExternalStore } from "react";
import { palettes, theme } from "@/data/theme";
import s from "./switcher.module.css";

const root = () => document.documentElement;

function set(key: "palette" | "mode" | "look", value: string) {
  root().dataset[key] = value;
  (key === "mode" ? localStorage : sessionStorage).setItem(key, value);
}

const flip = () => set("mode", root().dataset.mode === "dark" ? "light" : "dark");
const relook = () => set("look", root().dataset.look === "glow" ? "flat" : "glow");

function subscribe(update: () => void) {
  const observer = new MutationObserver(update);
  observer.observe(root(), { attributeFilter: ["data-palette", "data-mode", "data-look"] });
  return () => observer.disconnect();
}

export function Switcher() {
  const palette = useSyncExternalStore(subscribe, () => root().dataset.palette, () => theme.palette);
  const mode = useSyncExternalStore(subscribe, () => root().dataset.mode, () => "light");

  const look = useSyncExternalStore(subscribe, () => root().dataset.look, () => theme.look);
  const pathname = usePathname();
  // These pages have their own demo bar, which uses the number keys.
  const own = pathname === "/lab/resume" || pathname.startsWith("/lab/blog/");
  const show = pathname === "/lab/unwrapped";

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.repeat) return;
      if (e.key.toLowerCase() === "d") return flip();
      if (e.key.toLowerCase() === "g" && show) return relook();
      const option = !own && palettes[Number(e.key) - 1];
      if (option) set("palette", option.id);
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [show, own]);

  if (pathname === "/lab/unwrapped/pick" || own) return null;

  return (
    <div className={s.bar} role="group" aria-label="Color options">
      {palettes.map(({ id, name, colors }, i) => (
        <button key={id} onClick={() => set("palette", id)} aria-pressed={palette === id} aria-label={name}>
          <i aria-hidden>{colors.map((c) => <b key={c} style={{ background: c }} />)}</i>
          <span>{i + 1} {name}</span>
        </button>
      ))}
      {show && <button className={s.mode} onClick={relook}>{look === "glow" ? "Flat" : "Glow"} (G)</button>}
      {!(show && look === "glow") && <button className={s.mode} onClick={flip}>{mode === "dark" ? "Light" : "Dark"} (D)</button>}
    </div>
  );
}

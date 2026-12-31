import { readFileSync } from "node:fs";
import path from "node:path";
import { settings } from "@/content/settings";

/** The light colors of the chosen palette, read from app/palettes.css. For pictures, which can't use CSS variables. */
export function colors() {
  const css = readFileSync(path.join(process.cwd(), "app/palettes.css"), "utf8");
  const block = css.match(new RegExp(`:root\\[data-palette="${settings.palette}"\\] \\{([^}]*)\\}`))?.[1] ?? "";
  // The colors every palette shares, then its own.
  const shared = [...css.matchAll(/^:root \{([^}]*)\}/gm)].map((m) => m[1]).join("");
  const all = new Map([...(shared + block).matchAll(/--([\w-]+): (#[0-9a-f]{3,8});/g)].map((m) => [m[1], m[2]]));
  return (name: string) => {
    const color = all.get(name);
    if (!color) throw new Error(`app/palettes.css has no --${name} for ${settings.palette}`);
    return color;
  };
}

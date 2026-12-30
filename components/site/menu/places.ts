import { me } from "@/content/me";
import { projects } from "@/content/projects";
import { settings } from "@/content/settings";
import { placeOf } from "@/lib/projects";

export type Place = { name: string; hint: string; words?: string; href?: string };

/** Everywhere the quick menu can take you. The ones without an address do something instead, see menu.tsx. */
const all: Place[] = [
  { name: "Home", hint: "The front page", words: "andrew start", href: "/" },
  { name: "Projects", hint: "Everything I build", words: "work apps tools", href: "/#projects" },
  ...projects.map((p) => ({ name: p.name, hint: p.line, words: "project", href: placeOf(p) })),
  { name: "Resume", hint: "In 10 seconds or all day", words: "cv work jobs experience", href: "/resume" },
  { name: "Writing", hint: "The blog", words: "blog posts", href: "/blog" },
  { name: "Unwrapped", hint: "Play my year", words: "year story stats", href: "/unwrapped" },
  { name: "Lights", hint: "Switch light and dark", words: "dark light mode theme" },
  { name: "Repaint", hint: "Try other colors", words: "palette theme colors" },
  { name: "Copy email", hint: me.email, words: "contact hi mail" },
  { name: "GitHub", hint: "All the code", words: "code source", href: me.github },
  { name: "LinkedIn", hint: "The formal version", words: "contact", href: me.linkedin },
];

// What is switched off in the settings.
const hidden = [settings.unwrapped === "off" && "Unwrapped", !settings.repaint && "Repaint"];
export const places = all.filter((p) => !hidden.includes(p.name));

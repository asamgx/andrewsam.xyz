import { me } from "@/content/me";
import { projects } from "@/content/projects";
import type { Project } from "@/content/types";

export const pageOf = (id: string) => `/projects/${id}`;

/** Where a project's name leads: its own page, then its website, then its code. */
export const linkOf = (p: Project) => (p.page ? pageOf(p.id) : (p.site ?? p.code ?? me.github));

/** Where a project lives on this site: its own page, or its card on the homepage. For links that should not send people away. */
export const placeOf = (p: Project) => (p.page ? pageOf(p.id) : `/#${p.id}`);

/** Where to get it, for the Unwrapped stories. Falls back to GitHub if the project was removed. */
export function outside(id: string) {
  const p = projects.find((x) => x.id === id);
  return p?.site ?? p?.code ?? me.github;
}

/** The next project worth showing at the end of a page: one with its own page, or else the first in the list. */
export function after(id: string) {
  const i = projects.findIndex((p) => p.id === id);
  const rest = [...projects.slice(i + 1), ...projects.slice(0, i)];
  return rest.find((p) => p.page) ?? projects.find((p) => p.id !== id);
}

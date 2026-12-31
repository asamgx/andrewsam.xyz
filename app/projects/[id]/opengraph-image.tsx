import { me } from "@/content/me";
import { projects } from "@/content/projects";
import { card, size } from "@/lib/card";
import { colors } from "@/lib/colors";

export { size };
export const alt = "Project";
export const contentType = "image/png";

// Drawn once, while building.
export const generateStaticParams = () => {
  const ids = projects.filter((p) => p.page).map(({ id }) => ({ id }));
  return ids.length ? ids : [{ id: "none" }];
};

const tones = { yellow: ["hero", "name"], coral: ["pulse", "on-pulse"], pink: ["watch", "on-watch"], green: ["disk", "on-disk"], white: ["sheet", "ink"], mint: ["mint", "on-mint"] } as const;

export default async function Image({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const p = projects.find((x) => x.id === id);
  const c = colors();
  if (!p) return card({ title: me.name, back: c("hero"), ink: c("name") });
  const [back, ink] = p.color === "night" ? ["#1b1b2e", "#c9aaf8"] : tones[p.color].map((n) => c(n));
  return card({ title: p.name, line: p.line, back, ink, pigeon: p.toy === "pigeon" });
}

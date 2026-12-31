import { cover, defineTheme, flagship, type FrameDraw, type PackDesign } from "@asamgx/foilpack";

type Ctx = CanvasRenderingContext2D;

const MONO = "'Martian Mono', ui-monospace, Menlo, monospace";
const NIGHT = "#05030d";
const LOGO = "M20 6H80V28L20 64ZM80 42V94H20V78Z";
const PRINTS: Record<string, { ink: string; ground?: string; lift?: number; base?: string }> = {
  "01": { ink: "#ffffff", ground: "#01040f" },
  "02": { ink: "#ffffff", ground: "#6b0638" },
  "03": { ink: "#1b0f5c", base: "#c9c4ec" },
  "04": { ink: "#ffffff", ground: "#01040f", lift: 0.06 },
};

function shade(ctx: Ctx, w: number, h: number, clear: number, full: number, color: string) {
  const g = ctx.createLinearGradient(0, h * clear, 0, h * full);
  g.addColorStop(0, `${color}00`);
  g.addColorStop(1, color);
  ctx.fillStyle = g;
  ctx.fillRect(0, h * Math.min(clear, full), w, h);
}

function spaced(ctx: Ctx, size: number) {
  ctx.font = `800 ${size}px ${MONO}`;
  ctx.letterSpacing = `${-0.07 * size}px`;
}

function logo(ctx: Ctx, x: number, y: number, scale: number) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.fill(new Path2D(LOGO));
  ctx.restore();
}

const front: FrameDraw = (ctx, f) => {
  const { width: w, height: h, content, layer, art } = f, u = w / 100, color = layer === "color";
  const { ink, ground, lift = 0.1, base = "#000" } = PRINTS[content.number ?? ""] ?? PRINTS["01"];
  ctx.fillStyle = f.surface(base);
  ctx.fillRect(0, 0, w, h);
  if (art) cover(ctx, art, -6 * u, -h * lift, w * 1.12, h * 1.12);
  if (!color) shade(ctx, w, h, 0.66, 0.8, "#000000");
  else if (ground) shade(ctx, w, h, 0.62, 1.02, ground);

  ctx.fillStyle = f.surface(ink, "raised");
  ctx.textBaseline = "alphabetic";
  const lines = (content.title ?? "").split(" ");
  let size = 14.5 * u;
  spaced(ctx, size);
  size *= Math.min(1, (86 * u) / Math.max(...lines.map((t) => ctx.measureText(t).width)));
  spaced(ctx, size);
  lines.forEach((t, i) => ctx.fillText(t, 6.5 * u, h - 15.5 * u - (lines.length - 1 - i) * size * 1.02));
  logo(ctx, 5.3 * u, 5.7 * u, 0.085 * u);
  ctx.letterSpacing = "0px";
  ctx.textAlign = "right";
  ctx.font = `800 ${6.4 * u}px ${MONO}`;
  ctx.fillText(content.number ?? "", w - 7 * u, 12 * u);

  ctx.fillStyle = f.surface(ink);
  ctx.font = `500 ${3.5 * u}px ${MONO}`;
  ctx.fillText((content.rarity ?? "").replace(/^./, (c) => c.toUpperCase()), w - 7 * u, h - 7.5 * u);
  ctx.textAlign = "left";
  const fact = content.facts?.[0];
  if (fact) ctx.fillText(`${fact.label} ${fact.value}`, 7 * u, h - 7.5 * u);
};

const back: FrameDraw = (ctx, f) => {
  const { width: w, height: h } = f, s = w / 180;
  ctx.fillStyle = f.surface("#000");
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = f.surface("#e9ebf5", "raised");
  logo(ctx, w / 2 - 50 * s, h / 2 - 50 * s, s);
};

const draw: PackDesign["draw"] = (ctx, { width: w, height: h, layer, art, design }) => {
  const color = layer === "color", title = design.title ?? "";
  ctx.fillStyle = "#000";
  ctx.fillRect(0, 0, w, h);
  if (art) cover(ctx, art, -w * 0.12, -h * 0.02, w * 1.24, h * 0.98);
  if (color) {
    shade(ctx, w, h, 0.58, 0.98, NIGHT);
    shade(ctx, w, h, 0.2, 0, NIGHT);
  }
  ctx.fillStyle = color ? "#fff" : "#0000ff";
  ctx.textAlign = "center";
  spaced(ctx, w * 0.3);
  spaced(ctx, w * 0.3 * Math.min(1.4, (w * 0.82) / Math.max(1, ctx.measureText(title).width)));
  ctx.fillText(title, w / 2, h * 0.84);
};

export const machines = defineTheme(flagship, {
  name: "machines",
  colors: ["#000000", "#1a5aff", "#ffffff", "#ffffff"],
  ink: "#ffffff",
  foil: "#e9ebf5",
  fontFamily: MONO,
  pack: { draw, finish: "gloss", glow: false },
  frame: front,
  back,
  card: { finish: { metal: 0, holo: 0.03, coat: 0.38, rough: 0.14 }, holoPattern: "lines", texture: "none", corner: 0.05, edge: "#cfd6ea", byRarity: {} },
});

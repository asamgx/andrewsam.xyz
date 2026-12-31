import { cover, defineTheme, flagship, type FrameDraw, type PackDesign } from "@asamgx/foilpack";

type Ctx = CanvasRenderingContext2D;

const SERIF = "'Libre Caslon Condensed', Didot, Georgia, serif";
const GOLD = "#f3c878";
const NIGHT = "#05030d";
// why: outlines of the parts of each picture that lie over the frame, by card number, on a card 100 wide.
const OVER: Record<string, string> = {
  I: "M9.9 46.5 8.1 49.1 6.8 51.1 5.5 53.6 4.4 56.1 3.2 59.4 2.4 62.8 2.4 65.7 2.7 63.4 3.2 61.3 4.4 57.4 5.4 55.1 6.7 52.3 8.2 49.8 10 47.3ZM9.9 55.2 9.2 57.4 8.3 60.9 7.4 61.3 6.9 61.8 6.5 62.4 6.4 62.9 6.5 63.4 6.7 64.1 7.1 64.5 7.7 64.9 7.7 65.1 7.5 69.3 7.5 71.9 7.7 73.9 8.2 77.3 8.9 80.1 9.5 82.1 9.9 83.3 10 83.1 10 79.9 9.2 76.3 8.9 74.1 8.7 72.3 8.6 68.6 8.8 65.3 8.9 65 9.6 64.8 10 64.4 10 61.8 9.5 61.3 9.5 61.1 10 58.6ZM2.4 75 2.4 78.1 3.2 81.6 4.2 84.4 5.4 87.1 6.5 89.4 8.2 92.3 9.9 94.7 10 94.4 9.9 93.8 7.5 90.1 6.2 87.6 4.7 84.3 3.3 79.9 2.9 77.9ZM90.1 50 90 50.3 90 53.8 91.1 56.9 92 60.6 92.5 63.9 92.7 68.4 92.5 72.1 92 75.6 91.3 78.6 90 82.4 90 85.3 90.1 85.4 90.6 84.1 91.5 81.9 92.8 77.4 93.3 75.1 93.7 72.3 93.8 69.1 93.6 63.9 93.2 60.6 92.3 56.9 90.4 51.4 91.9 53.9 93.5 57.1 94.4 59.4 95.6 63.3 96.5 67.9 96.8 71.8 96.7 75.4 96.3 78.8 95.3 83.1 94.3 86.1 92.6 89.9 90.1 94.1 90 94.9 90.1 95 90.3 94.8 92 92.1 92.8 90.6 93.9 88.3 94.1 88.1 94.3 88.1 94.4 87.9 94.2 87.6 95.5 84.3 96.5 80.4 97 77.6 97.3 74.1 97.3 71.1 97 67.8 96.5 64.9 95.8 62.1 94.8 59.1 93.2 55.3 91.8 52.8Z",
  II: "M2.4 39.9 2.3 40.3 2.6 40.5 9.9 45.2 10 44.9 9.9 43.6ZM3.3 55 3.2 55.1 3.3 55.1 9.9 57.2 10 57.1 9.9 56.4 3.9 55.1ZM7.8 61.9 7.9 62.1 9.9 62.5 10 62.3 9.9 62ZM8.4 66.6 2.4 66.9 2.3 67.1 2.4 68.2 4.3 68.2 9.9 68.6 10 68.4 10 66.6 9.9 66.5ZM9.9 72.5 7.8 73 7.6 73.1 7.9 73.1 9.9 73 10 72.9ZM9.8 77.9 3.4 79.9 3 80.1 3.3 80.1 9.9 78.7 10 77.9 9.9 77.8ZM9.9 89.9 2.4 94.8 2.3 94.9 2.4 95.2 9.9 91.4 10 91.3ZM97.6 39.8 90.1 43.6 90 43.9 90.1 45.2 97.6 40.3 97.7 40.1ZM96.1 55.1 90.1 56.4 90 56.6 90.1 57.2 90.6 57.1 96.3 55.3 96.8 55ZM91.9 61.9 90.1 62 90 62.4 90.4 62.5 92.2 62.1 92.4 61.9ZM90.1 66.5 90 66.8 90 68.4 90.1 68.6 97.3 68.2 97.7 68.1 97.6 66.9ZM90.1 77.8 90 78.6 90.3 78.8 95.8 80 96.4 80 96.5 79.9 96.4 79.9ZM90.1 89.9 90 90.1 90.1 91.4 97.6 95.3 97.7 94.9 97.3 94.5Z",
  IV: "M90.1 51 90 51.4 90 55.6 90.1 55.9 90.3 56.1 90 56.9 90 60.3 90.4 60.5 90.8 60.5 91.3 60.1 91.4 59.8 91.6 59.6 91.6 60.1 91.4 60.2 91.4 60.4 91.6 60.9 90.9 60.8 90.3 61 90 61.3 90 64.9 90.1 65 90.4 65 90.8 64.8 91.3 64.3 91.8 63.5 92.1 63.8 92.1 64.1 90.9 66.1 90.4 65.5 90 65.4 90 68.4 90.1 68.6 90.6 67.9 90.8 67.8 90.9 68.1 91.3 68.3 91.9 68.2 92.3 67.8 92.4 67.9 92.3 68.3 92 68.3 92 68.8 91.6 68.6 90.8 68.7 90.3 68.9 90 69.3 90.1 72.4 90.8 72.2 91.4 71.6 91.6 71.8 91.6 71.9 91.4 72.4 90.8 72.9 90.1 73.6 90 74.3 90.1 76 90.3 76 90.6 75.7 90.7 75.9 90.6 76.1 90.4 76 90 76.4 90 80.8 90.1 81 90.8 80.1 91 79.4 90.9 79.2 90.7 79.1 90.8 78.4 91.8 77.3 92.4 76.1 92.7 75.4 92.7 74.9 92.6 74.6 92.3 74.4 93.3 72.9 93.8 71.8 93.7 71.3 93.4 71.1 93.3 70.3 93.9 68.6 94.2 66.9 94.1 66.3 93.9 66.2 93.6 66.1 93.5 65.9 93.9 64.9 94.2 63.4 94.1 62.8 93.9 62.5 93.8 62.5 93.6 62.4 93.3 61.4 93.4 58.9 93.2 58.3 92.9 57.7 92.3 57.6 92.3 55.8 92.1 54.9 91.8 54.3 91.4 54.1 91.1 53.6 90.5 53.1 90.3 51.8Z",
};

function shade(ctx: Ctx, w: number, h: number, clear: number, full: number, color: string) {
  const g = ctx.createLinearGradient(0, h * clear, 0, h * full);
  g.addColorStop(0, `${color}00`);
  g.addColorStop(1, color);
  ctx.fillStyle = g;
  ctx.fillRect(0, h * Math.min(clear, full), w, h);
}

function star(ctx: Ctx, x: number, y: number, r: number) {
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4, q = i % 2 ? r * 0.33 : r;
    ctx.lineTo(x + q * Math.sin(a), y - q * Math.cos(a));
  }
  ctx.fill();
}

function border(ctx: Ctx, w: number, h: number, m: number, r: number) {
  const q = Math.PI / 2;
  ctx.beginPath();
  ctx.arc(w - m, m, r, 2 * q, q, true);
  ctx.arc(w - m, h - m, r, -q, 2 * q, true);
  ctx.arc(m, h - m, r, 0, -q, true);
  ctx.arc(m, m, r, q, 0, true);
  ctx.closePath();
  ctx.stroke();
}

const front: FrameDraw = (ctx, f) => {
  const { width: w, height: h, content, layer, art } = f, u = w / 100, color = layer === "color";
  const over = OVER[content.number ?? ""];
  ctx.fillStyle = f.surface("#0b0722");
  ctx.fillRect(0, 0, w, h);
  if (art) cover(ctx, art, 0, 0, w, h);
  if (color) shade(ctx, w, h, 0.17, 0, NIGHT);
  shade(ctx, w, h, color ? 0.66 : 0.72, color ? 1 : 0.9, color ? NIGHT : "#000000");

  ctx.strokeStyle = ctx.fillStyle = f.surface(GOLD, "foil");
  ctx.lineWidth = 0.9 * u;
  border(ctx, w, h, 5 * u, 7 * u);
  ctx.lineWidth = 0.32 * u;
  border(ctx, w, h, 7 * u, 7 * u);
  for (const x of [6.6 * u, w - 6.6 * u]) for (const y of [6.6 * u, h - 6.6 * u]) star(ctx, x, y, 2.3 * u);

  if (art && over) {
    const shape = new Path2D();
    shape.addPath(new Path2D(over), new DOMMatrix().scale(u));
    ctx.save();
    ctx.clip(shape);
    cover(ctx, art, 0, 0, w, h);
    ctx.restore();
  }

  ctx.textAlign = "center";
  ctx.textBaseline = "alphabetic";
  ctx.fillStyle = f.surface(GOLD, "foil");
  ctx.font = `600 ${7 * u}px ${SERIF}`;
  ctx.fillText(content.number ?? "", w / 2, 14.5 * u);
  for (let i = 0; i <= f.rarity; i++) star(ctx, w / 2 + (i - f.rarity / 2) * 5 * u, h - 11 * u, 1.7 * u);
  ctx.fillStyle = f.surface("#fff6e2", "raised");
  ctx.font = `400 ${16.5 * u}px ${SERIF}`;
  ctx.fillText(content.title ?? "", w / 2, h - 16.5 * u, 78 * u);
};

const back: FrameDraw = (ctx, f) => {
  const { width: w, height: h } = f, u = w / 100;
  ctx.fillStyle = f.surface("#0b0722");
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = ctx.fillStyle = f.surface(GOLD, "raised");
  ctx.lineWidth = 0.7 * u;
  border(ctx, w, h, 5 * u, 7 * u);
  ctx.lineWidth = 0.35 * u;
  ctx.translate(w / 2, h / 2);
  ctx.beginPath();
  for (let i = 0; i < 36; i++) {
    const a = (i * Math.PI) / 18, r = (i % 3 ? 27 : 36) * u;
    ctx.moveTo(17 * u * Math.cos(a), 17 * u * Math.sin(a));
    ctx.lineTo(r * Math.cos(a), r * Math.sin(a));
  }
  for (const r of [15, 17, 38]) {
    ctx.moveTo(r * u, 0);
    ctx.arc(0, 0, r * u, 0, Math.PI * 2);
  }
  ctx.stroke();
  star(ctx, 0, 0, 12 * u);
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
  ctx.fillStyle = color ? GOLD : "#ff00ff";
  ctx.textAlign = "center";
  ctx.font = `400 ${w * 0.3}px ${SERIF}`;
  const size = w * 0.3 * Math.min(1.4, (w * 0.72) / Math.max(1, ctx.measureText(title).width));
  ctx.font = `400 ${size}px ${SERIF}`;
  ctx.fillText(title, w / 2, h * 0.84);
};

export const relics = defineTheme(flagship, {
  name: "relics",
  colors: ["#0b0722", "#2a1a66", GOLD, "#fff6e2"],
  ink: "#fff6e2",
  foil: GOLD,
  fontFamily: SERIF,
  pack: { draw, finish: "gloss", glow: false },
  frame: front,
  back,
  card: { finish: { metal: 0, holo: 0.03, coat: 0.38, rough: 0.14 }, holoPattern: "ice", texture: "none", corner: 0.05, edge: GOLD, byRarity: {} },
});

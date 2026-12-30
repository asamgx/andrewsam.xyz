import type { FrameDraw, Theme } from "@asamgx/foilpack";
import { flagship, defineTheme } from "@asamgx/foilpack";
import { mark } from "@/lib/logo";
import { shot, type Shot } from "./shots";

/**
 * The pack comes in a few looks. `page` is the color of the table it lies on, `chip` its color on the button.
 */
export const looks = {
  sunflower: { name: "Sunflower", page: "#ecebe7", ink: "#16141f", chip: "#ffc936", colors: ["#ffc01a", "#f7a918", "#ff5b3a", "#fff1c2"], print: "#16141f", foil: "#ff5b3a", finish: "gloss", back: "#ffc936", edge: "#e2a50f", line: "#16141f" },
  night: { name: "Night", page: "#17151c", ink: "#f3f0e8", chip: "#2c2542", colors: ["#2c2542", "#1c172c", "#c9a45c", "#f1dfae"], print: "#f3ead7", foil: "#e9c877", finish: "satin", back: "#2c2542", edge: "#e9c877", line: "#e9c877" },
  tomato: { name: "Tomato", page: "#f9c3d2", ink: "#16141f", chip: "#ff5b3a", colors: ["#ff5b3a", "#e23c22", "#ffc936", "#ffe3c2"], print: "#fff4e4", foil: "#ffd668", finish: "gloss", back: "#ff5b3a", edge: "#c93a1d", line: "#ffe08a" },
  green: { name: "Green", page: "#d9efdf", ink: "#0b3325", chip: "#12805a", colors: ["#12805a", "#0a4f38", "#ffc936", "#eafbe9"], print: "#eafbe9", foil: "#f2cf6b", finish: "gloss", back: "#12805a", edge: "#0a5c40", line: "#f2cf6b" },
} as const;
export type Look = keyof typeof looks;

const logo = { path: mark, strokeWidth: 6 };

function lines(ctx: CanvasRenderingContext2D, text: string, room: number) {
  const out = [""];
  for (const word of text.split(" ")) {
    const next = `${out[out.length - 1]} ${word}`.trim();
    if (ctx.measureText(next).width > room) out.push(word);
    else out[out.length - 1] = next;
  }
  // Two even lines look better than one full line and one word.
  if (out.length === 2 && out[1].length < out[0].length * 0.6) return lines(ctx, text, room * 0.82);
  return out;
}

function pyramid(ctx: CanvasRenderingContext2D, x: number, y: number, size: number, style: string, width = 7) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(size / 100, size / 100);
  ctx.strokeStyle = style;
  ctx.lineWidth = width;
  ctx.lineJoin = "round";
  ctx.stroke(new Path2D(mark));
  ctx.restore();
}

/** The card's own face: the photo from edge to edge, its words at the foot. Same layout as PhotoCard. */
const face = (wide: string, sans: string): FrameDraw => (ctx, f) => {
  const { width: w, height: h, surface: S } = f, print = f.layer === "color";
  const card = shot.find((c) => c.title === f.content.title) as Shot, u = w / 100;
  ctx.fillStyle = print ? card.back : "#000";
  ctx.fillRect(0, 0, w, h);
  if (f.art && f.hasArt) {
    // The metal keeps some of the photo's own light, so it still looks round.
    ctx.globalAlpha = print ? 1 : 0.16;
    ctx.drawImage(f.art, 0, 0, w, h);
    ctx.globalAlpha = 1;
  }
  ctx.textBaseline = "alphabetic";
  ctx.fillStyle = S(card.ink, "raised");
  // Long titles get smaller, so nothing comes close to the edge.
  let size = 15.5;
  do ctx.font = `700 semi-expanded ${size * u}px ${wide}`; while (ctx.measureText(card.title).width > 90 * u && (size -= 0.5) > 8);
  ctx.letterSpacing = `${-0.75 * u}px`;
  ctx.fillText(card.title, 6 * u, 111 * u);
  if (!print) return;
  ctx.font = `500 ${4.9 * u}px ${sans}`;
  ctx.letterSpacing = "0px";
  lines(ctx, card.text, 87 * u).forEach((line, i) => ctx.fillText(line, 6.4 * u, (119.4 + i * 6.3) * u));
  pyramid(ctx, 6.4 * u, 129.4 * u, 5 * u, card.ink);
  ctx.font = `500 ${3.7 * u}px ${sans}`;
  const [name, value] = card.fact;
  ctx.fillText(`${name} `, 13.8 * u, 133.3 * u);
  const past = ctx.measureText(`${name} `).width;
  ctx.font = `700 ${3.7 * u}px ${sans}`;
  ctx.fillText(value, 13.8 * u + past, 133.3 * u);
  ctx.font = `500 ${3.7 * u}px ${sans}`;
  ctx.textAlign = "right";
  ctx.fillText(card.number, 93.6 * u, 133.3 * u);
};

const reverse = (look: Look, wide: string): FrameDraw => (ctx, f) => {
  const { width: w, height: h, surface: S } = f, u = w / 100, { back, line } = looks[look];
  ctx.fillStyle = f.layer === "color" ? back : "#000";
  ctx.fillRect(0, 0, w, h);
  // Plain ink: as metal it would light up for a moment in every turn.
  pyramid(ctx, 19 * u, 30 * u, 62 * u, S(line, "raised"), 5);
  ctx.fillStyle = S(line, "raised");
  ctx.textAlign = "center";
  ctx.font = `700 semi-expanded ${11 * u}px ${wide}`;
  ctx.letterSpacing = `${-0.5 * u}px`;
  ctx.fillText("Andrew,", 50 * u, 111 * u);
  ctx.fillText("unwrapped", 50 * u, 121.5 * u);
};

/** Everything foilpack needs for one look. The fonts must have loaded: they are drawn, not styled. */
export function themeOf(look: Look, wide: string, sans: string): Theme {
  const { colors, print, foil, edge, finish } = looks[look];
  return defineTheme(flagship, {
    name: `unwrapped-${look}`, colors: [...colors], ink: print, foil, fontFamily: wide,
    pack: { pattern: "plain", finish },
    // No lacquer: any light that crosses a turning card looks like a flash. The metal still shines.
    card: { finish: { metal: 0, holo: 0, coat: 0, rough: 0.6 }, holoPattern: "lines", texture: "none", corner: 0.05, edge, byRarity: {} },
    frame: face(wide, sans), back: reverse(look, wide),
  });
}
export const packDesign = (year: number, count: number) => ({
  title: "Andrew,\nunwrapped", edition: `${year}`, smallPrint: `${count} cards inside`, logo, stamp: "mark" as const, lot: false as const, creases: { pleats: 0 },
  layout: {
    mark: { x: 0.5, y: 0.36, size: 0.62 }, title: { x: 0.08, y: 0.69, size: 0.158, align: "left" as const },
    smallPrint: { x: 0.08, y: 0.885, size: 0.036 }, edition: { x: 0.92, y: 0.885, size: 0.036, align: "right" as const },
    kicker: false as const, rule: false as const, strip: false as const, lot: false as const,
  },
});

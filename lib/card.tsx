import { readFileSync } from "node:fs";
import path from "node:path";
import { ImageResponse } from "next/og";
import { me } from "@/content/me";
import { mark } from "@/lib/logo";

export const size = { width: 1200, height: 630 };
const font = (weight: 500 | 800) => ({ name: "Rethink", weight, data: readFileSync(path.join(process.cwd(), "assets", `rethink-sans-${weight}.ttf`)) });
const pigeonFile = () => `data:image/png;base64,${readFileSync(path.join(process.cwd(), "public/images/pigeon.png")).toString("base64")}`;

type Card = { title: string; line?: string; back: string; ink: string; soft?: string; pigeon?: boolean };

/** The picture people see when a link is shared. */
export function card({ title, line, back, ink, soft = ink, pigeon }: Card) {
  const big = title.length < 14 ? 190 : title.length < 30 ? 132 : 96;
  const logo = title.length < 24 ? 330 : 190;
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", position: "relative", background: back, color: ink, padding: "56px 64px 60px", fontFamily: "Rethink" }}>
      {pigeon
        // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text -- this draws a picture, it is not a page
        ? <img src={pigeonFile()} width={437} height={380} style={{ position: "absolute", right: 0, bottom: 0, imageRendering: "pixelated" }} />
        : <svg width={logo} height={logo} viewBox="0 0 100 100" style={{ position: "absolute", right: 56, top: 44 }}><path d={mark} fill="none" stroke={ink} strokeWidth={4} strokeLinejoin="round" /></svg>}
      <div style={{ display: "flex", fontSize: 34, fontWeight: 500, color: soft, maxWidth: pigeon ? 660 : 700, lineHeight: 1.3 }}>{line}</div>
      <div style={{ display: "flex", flexDirection: "column", maxWidth: pigeon ? 740 : 1080 }}>
        <div style={{ display: "flex", fontSize: big, fontWeight: 800, letterSpacing: "-0.055em", lineHeight: 0.92, marginLeft: -8 }}>{title}</div>
        {title !== me.name && <div style={{ display: "flex", fontSize: 30, fontWeight: 800, letterSpacing: "-0.03em", marginTop: 34 }}>{me.url.replace(/^https:\/\/(www\.)?/, "")}</div>}
      </div>
    </div>,
    { ...size, fonts: [font(500), font(800)] },
  );
}

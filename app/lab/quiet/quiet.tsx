"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { links, more } from "../content";
import { Pyramid } from "../pyramid";
import s from "./quiet.module.css";

function Sticker({ className, children, turn }: { className: string; children: React.ReactNode; turn: number }) {
  const [at, setAt] = useState({ x: 0, y: 0 });
  const [held, setHeld] = useState(false);
  const start = useRef({ x: 0, y: 0 });
  return (
    <div
      className={`${s.sticker} ${className}`}
      data-held={held}
      style={{ transform: `translate(${at.x}px, ${at.y}px) rotate(${held ? turn * 0.3 : turn}deg) scale(${held ? 1.06 : 1})` }}
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        start.current = { x: e.clientX - at.x, y: e.clientY - at.y };
        setHeld(true);
      }}
      onPointerMove={(e) => held && setAt({ x: e.clientX - start.current.x, y: e.clientY - start.current.y })}
      onPointerUp={() => setHeld(false)}
      onPointerCancel={() => setHeld(false)}
    >
      {children}
    </div>
  );
}

const tools = [
  { name: "Simroll", text: "The Fuji look for any photo, free on your phone.", href: links.simroll, image: "/lab/day-classic-neg.jpg" },
  { name: "Snitchy", text: "Tells you which app is using your network, and why.", href: links.snitchy, image: "/lab/snitchy.png" },
  { name: "wtfsiw", text: "Answers what the f*** you should watch.", href: links.wtfsiw, image: undefined },
  ...more.slice(0, 2).map((p) => ({ ...p, image: undefined })),
];

export function Quiet({ className }: { className: string }) {
  const [preview, setPreview] = useState<{ image: string; x: number; y: number } | null>(null);
  return (
    <main className={`${s.page} ${className}`}>
      <div className={s.stickers} aria-hidden>
        <Sticker className={s.pigeon} turn={-7}><Image src="/lab/pigeon-icon.png" alt="" width={512} height={512} draggable={false} unoptimized loading="eager" /></Sticker>
        <Sticker className={s.tile} turn={6}><Image src="/lab/tile-velvia.png" alt="" width={158} height={220} draggable={false} unoptimized loading="eager" /></Sticker>
        <Sticker className={`${s.print} ${s.night}`} turn={-4}><Image src="/lab/night.jpg" alt="" width={418} height={560} draggable={false} unoptimized loading="eager" /></Sticker>
        <Sticker className={`${s.print} ${s.day}`} turn={5}><Image src="/lab/day-chrome.jpg" alt="" width={580} height={384} draggable={false} unoptimized loading="eager" /></Sticker>
        <Sticker className={s.logo} turn={0}><Pyramid weight={8} /></Sticker>
      </div>

      <article className={s.text}>
        <h1>Andrew Sameh</h1>
        <p><em>Small software, strong opinions.</em> I&apos;m an engineer in Cairo. I build AI and web products at work, and open source tools after hours, usually because something annoyed me.</p>

        <h2>Tools</h2>
        <ul onPointerLeave={() => setPreview(null)}>
          {tools.map((t) => (
            <li
              key={t.name}
              onPointerMove={(e) => setPreview(t.image && e.pointerType === "mouse" ? { image: t.image, x: e.clientX, y: e.clientY } : null)}
            >
              <a href={t.href}>{t.name}</a>
              <span>{t.text}</span>
            </li>
          ))}
        </ul>

        <div className={s.columns}>
          <div>
            <h2>At work</h2>
            <p>Quality AI listens to support calls and scores them. It cut review time by up to 80%.</p>
            <p><a href="#">Resume</a></p>
          </div>
          <div>
            <h2>Now</h2>
            <p>Matching film looks to real cameras, and teaching a pigeon to read network traffic.</p>
          </div>
        </div>

        <h2>Say hi</h2>
        <p><a href={links.email}>Email me</a> or find me on <a href={links.github}>GitHub</a>. <em>I read everything.</em></p>
      </article>

      {preview && (
        <Image
          className={s.preview}
          src={preview.image}
          alt=""
          width={580}
          height={384}
          unoptimized
          style={{ left: preview.x + 28, top: preview.y - 110 }}
        />
      )}
    </main>
  );
}

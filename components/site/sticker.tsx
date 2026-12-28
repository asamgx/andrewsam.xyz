"use client";

import { useRef, useState } from "react";

/** Anything inside can be picked up and moved around. */
export function Sticker({ className, children, turn }: { className: string; children: React.ReactNode; turn: number }) {
  const [at, setAt] = useState({ x: 0, y: 0 });
  const [held, setHeld] = useState(false);
  const start = useRef({ x: 0, y: 0 });
  return (
    <div
      className={className}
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

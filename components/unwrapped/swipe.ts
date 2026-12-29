import { useRef } from "react";

/** Phones and tablets, where Unwrapped moves up and down under the finger. */
export const byFinger = () => typeof matchMedia === "function" && matchMedia("(pointer: coarse)").matches;

/**
 * Swiping up and down with one finger. `move` follows the finger, in pixels, and up is negative.
 * `end` gets 1 for the next one, -1 for the one before, and 0 when it was not far or fast enough.
 */
export function useSwipe({ move, end }: { move: (y: number) => void; end: (step: -1 | 0 | 1) => void }) {
  const from = useRef<{ x: number; y: number; at: number; on: boolean } | null>(null);
  const stop = (step: -1 | 0 | 1) => {
    const was = from.current;
    from.current = null;
    if (was?.on) end(step);
  };
  return {
    onTouchStart: (e: React.TouchEvent) => {
      if (e.touches.length > 1) return stop(0);
      from.current = { x: e.touches[0].clientX, y: e.touches[0].clientY, at: e.timeStamp, on: false };
    },
    onTouchMove: (e: React.TouchEvent) => {
      const f = from.current;
      if (!f) return;
      const x = e.touches[0].clientX - f.x, y = e.touches[0].clientY - f.y;
      // Sideways is something else.
      if (!f.on && Math.abs(y) > 8 && Math.abs(y) > Math.abs(x)) f.on = true;
      if (f.on) move(y);
    },
    onTouchEnd: (e: React.TouchEvent) => {
      const f = from.current;
      if (!f) return;
      const y = e.changedTouches[0].clientY - f.y, speed = Math.abs(y) / Math.max(1, e.timeStamp - f.at);
      const far = Math.abs(y) > innerHeight * 0.16 || (Math.abs(y) > 24 && speed > 0.45);
      stop(far ? (y < 0 ? 1 : -1) : 0);
    },
    onTouchCancel: () => stop(0),
  };
}

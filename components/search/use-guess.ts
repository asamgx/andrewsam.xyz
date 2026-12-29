"use client";

import { useEffect, useState } from "react";
import { settings } from "@/content/settings";
import type { Answer, Guess } from "./guess";

// The server says when guessing is off, for example without credit. Then this page stops asking.
let off = !settings.ai;
const known = new Map<string, Guess | null>();

/**
 * A guess for what someone typed, for when normal search finds nothing.
 * Waits for a pause in the typing, and gives up quietly.
 */
export function useGuess(text: string, { when, postsOnly = false }: { when: boolean; postsOnly?: boolean }) {
  const asked = text.trim().toLowerCase();
  const id = `${postsOnly}:${asked}`;
  const wanted = when && asked.length >= 3 && asked.length <= 160;
  const [answer, setAnswer] = useState<{ id: string; guess: Guess | null } | null>(null);

  useEffect(() => {
    if (!wanted) return;
    const stop = new AbortController();
    const timer = setTimeout(async () => {
      // A second try when there was no answer. Only real answers are remembered.
      for (let left = 2; left > 0 && !known.has(id) && !off; left--) {
        try {
          const response = await fetch("/find", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ text: asked, postsOnly }),
            signal: AbortSignal.any([stop.signal, AbortSignal.timeout(1500)]),
          });
          const said: Answer = await response.json();
          off = said.off === true;
          if (!said.missed) known.set(id, said.guess ?? null);
        } catch {
          if (stop.signal.aborted) return;
        }
      }
      setAnswer({ id, guess: known.get(id) ?? null });
    }, 450);
    return () => {
      clearTimeout(timer);
      stop.abort();
    };
  }, [wanted, id, asked, postsOnly]);

  const current = wanted && answer?.id === id ? answer : null;
  return { guess: current?.guess ?? null, thinking: wanted && !current && !off };
}

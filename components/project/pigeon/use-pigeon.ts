"use client";

import { useRef, useState } from "react";
import type { Reply, Talk, Verdict } from "@/content/types";
import type { Said } from "./reply";

export type Entry = { id: number; said: string; text: string; verdict?: Verdict; lean?: number; install?: boolean };

async function send(text: string): Promise<Said> {
  try {
    const response = await fetch("/pigeon", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ text }), signal: AbortSignal.timeout(2500) });
    return response.ok ? await response.json() : { missed: true };
  } catch {
    return { missed: true };
  }
}

/** The conversation. Questions with a button are answered here, the rest is picked by AI. */
export function usePigeon(questions: Reply[], talk: Talk) {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [waiting, setWaiting] = useState("");
  const [off, setOff] = useState(false);
  const turns = useRef<Record<string, number>>({});
  const id = useRef(0);

  /** The next line of a list, so it doesn't repeat itself. */
  const turn = (name: string, lines: string[]) => lines[(turns.current[name] = (turns.current[name] ?? -1) + 1) % lines.length];
  const add = (entry: Omit<Entry, "id">) => setEntries((all) => [...all, { ...entry, id: ++id.current }]);

  async function ask(typed: string) {
    const said = typed.trim();
    if (said.length < 2 || waiting) return;
    const known = questions.find((r) => r.q === said);
    if (known) return add({ said, text: known.a, install: known.install });
    setWaiting(said);
    let got = await send(said);
    if (got.missed) got = await send(said);
    setWaiting("");
    if (got.off) {
      setOff(true);
      return add({ said, text: talk.off });
    }
    const reply = got.answer === undefined ? undefined : [...questions, ...talk.more][got.answer];
    if (reply) return add({ said, text: reply.a, install: reply.install });
    if (got.verdict) return add({ said, text: turn(got.verdict, talk.verdicts[got.verdict]), verdict: got.verdict, lean: got.lean });
    add({ said, text: got.person ? talk.person : got.missed ? talk.late : turn("lost", talk.lost) });
  }

  return { entries, waiting, off, ask };
}

"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { useGuess } from "@/components/search/use-guess";
import { me } from "@/content/me";
import { places } from "./menu/places";

const never = () => () => {};
/** "/my-cv.html" becomes "my cv". */
function words() {
  try {
    return decodeURIComponent(location.pathname).replace(/\.\w+$/, "").replace(/[^\p{L}\p{N}]+/gu, " ").trim();
  } catch {
    return "";
  }
}

/** On the 404 page: where the visitor probably wanted to go. */
export function Lost({ blog }: { blog: boolean }) {
  const text = useSyncExternalStore(never, words, () => "");
  const real = places
    .map((p) => (p.name === "Copy email" ? { ...p, label: "to email me", href: `mailto:${me.email}` } : { ...p, label: p.name }))
    .filter((p) => p.href && (blog || p.href !== "/blog"));
  // One clear match needs no AI.
  const said = text.toLowerCase().split(" ");
  const clear = real.filter((p) => `${p.name} ${p.words}`.toLowerCase().split(" ").some((w) => said.includes(w)));
  const { guess } = useGuess(text, { when: clear.length !== 1 });
  const place = clear.length === 1 ? clear[0] : guess && "place" in guess ? real.find((p) => p.name === guess.place) : undefined;
  const found = place ? { name: place.label, href: place.href! } : guess && "post" in guess ? { name: "this post", href: `/blog/${guess.post}` } : null;
  return <span aria-live="polite">{found && <>Did you mean <Link href={found.href}>{found.name}</Link>? </>}</span>;
}

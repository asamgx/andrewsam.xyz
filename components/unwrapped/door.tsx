"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { settings } from "@/content/settings";
import { months } from "@/content/numbers";
import { Glow, type View } from "./glow";
import s from "./door.module.css";

const home = "/";
const show = "/unwrapped";
const off = settings.unwrapped === "off";

const pyramid: View = [1, 0.72, 0.5, 1, 1, 0.5];
const year: View = [2, 0.5, 0.5, 1, 1, 0];
const max = Math.max(...months.map((m) => m[1]));
const heights = months.map((m) => m[1] / max);

// Set when someone enters from the homepage, so Close can go back to the same spot.
let cameFromHome = false;
const enter = () => { cameFromHome = true; };

export function UnwrappedLink() {
  if (off) return null;
  return <Link href={show} onNavigate={enter}>Unwrapped</Link>;
}

/** The way in, on the homepage. */
export function PlayMyYear() {
  const [over, setOver] = useState(false);
  if (off) return null;
  return (
    <Link
      href={show}
      onNavigate={enter}
      className={s.door}
      onPointerEnter={() => setOver(true)}
      onPointerLeave={() => setOver(false)}
      onFocus={() => setOver(true)}
      onBlur={() => setOver(false)}
    >
      <Glow className={s.glow} view={over ? year : pyramid} data={heights} />
      <strong>Play my year</strong>
      <span>Andrew, unwrapped. Two minutes.</span>
    </Link>
  );
}

/** Back to the same spot on the homepage, or to its top for people who came by link. */
export function useClose() {
  const router = useRouter();
  return () => {
    if (cameFromHome) {
      cameFromHome = false;
      router.back();
    } else router.push(home, { transitionTypes: ["back"] });
  };
}

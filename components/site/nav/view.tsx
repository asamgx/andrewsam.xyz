"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { UnwrappedLink } from "@/components/unwrapped/door";
import { me } from "@/content/me";
import { Logo } from "../logo";
import { openMenu } from "../menu/open";
import { toTop } from "../move/top";
import s from "./nav.module.css";

/** Leaves while someone reads down the page, and comes back when they scroll up. */
function useScroll() {
  const [state, setState] = useState("top");
  useEffect(() => {
    let last = scrollY;
    const onScroll = () => {
      const y = scrollY;
      if (y < 60) setState("top");
      else if (Math.abs(y - last) > 6) setState(y < last ? "up" : "down");
      last = y;
    };
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);
  return state;
}

export function NavView({ blog }: { blog: boolean }) {
  const path = usePathname();
  const back = ["back"];
  const on = (start: string) => (path.startsWith(start) ? ("page" as const) : undefined);
  return (
    <nav className={`${s.nav} site-nav`} data-scroll={useScroll()} aria-label="Main">
      <Link href="/" onNavigate={() => toTop("/")} transitionTypes={back} aria-current={path === "/" ? "page" : undefined} aria-label={`${me.name}, home`}><Logo /></Link>
      <Link href="/#projects" transitionTypes={back} aria-current={on("/projects")}>Projects</Link>
      <Link href="/resume" onNavigate={() => toTop("/resume")} aria-current={on("/resume")}>Resume</Link>
      {blog && <Link href="/blog" onNavigate={() => toTop("/blog")} aria-current={on("/blog")}>Writing</Link>}
      <UnwrappedLink />
      <Link href="/#hi" transitionTypes={back}>Say hi</Link>
      <button onClick={openMenu} aria-label="Take me to… Open the quick menu" aria-keyshortcuts="Meta+K Control+K" title="⌘K or Ctrl K">Take me to <i aria-hidden /></button>
    </nav>
  );
}

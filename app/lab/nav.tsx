"use client";

import Link from "next/link";
import { me } from "@/content/me";
import { UnwrappedLink } from "./unwrapped/door";
import { openMenu } from "./menu/open";
import s from "./nav.module.css";

/** The site menu, the same on every page. */
export function Nav() {
  const back = ["back"];
  return (
    <nav className={`${s.nav} site-nav`} aria-label="Main">
      <Link href="/lab/full" transitionTypes={back}>{me.first}</Link>
      <Link href="/lab/full#projects" transitionTypes={back}>Projects</Link>
      <Link href="/lab/resume">Resume</Link>
      <UnwrappedLink />
      <Link href="/lab/full#hi" transitionTypes={back}>Say hi</Link>
      <button onClick={openMenu} aria-label="Open the quick menu" aria-keyshortcuts="Meta+K Control+K">⌘K</button>
    </nav>
  );
}

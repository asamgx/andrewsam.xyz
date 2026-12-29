"use client";

import { useEffect } from "react";

/** Drops #projects from the address once someone scrolls away from it. Otherwise Back would jump there, not to where they were. */
export function Address() {
  useEffect(() => {
    let timer = 0;
    const onScroll = () => {
      clearTimeout(timer);
      timer = window.setTimeout(() => {
        const place = location.hash && document.getElementById(location.hash.slice(1));
        if (!place || Math.abs(place.getBoundingClientRect().top) < 80) return;
        if (scrollY + innerHeight > document.documentElement.scrollHeight - 2) return;
        // Null, not the old state: only then does Next.js notice, and does the same link work again.
        history.replaceState(null, "", location.pathname);
      }, 150);
    };
    addEventListener("scroll", onScroll, { passive: true });
    return () => {
      clearTimeout(timer);
      removeEventListener("scroll", onScroll);
    };
  }, []);
  return null;
}

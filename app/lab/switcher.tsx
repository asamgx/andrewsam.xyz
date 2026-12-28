"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import s from "./switcher.module.css";

const options = [
  ["full", "All together"],
  ["strip", "Strip"],
  ["posters", "Posters"],
  ["quiet", "Quiet page"],
] as const;

export function Switcher() {
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.target instanceof HTMLInputElement) return;
      const option = options[Number(e.key) - 1];
      if (option) router.push(`/lab/${option[0]}`);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [router]);

  return (
    <nav className={s.bar} aria-label="Design options">
      {options.map(([id, label], i) => (
        <Link key={id} href={`/lab/${id}`} aria-current={pathname === `/lab/${id}` ? "page" : undefined}>
          {i + 1} {label}
        </Link>
      ))}
    </nav>
  );
}

"use client";

import Image from "next/image";
import { useState } from "react";
import { gossip } from "@/content/projects";

/** Snitchy's pigeon. Click it for more gossip. */
export function Pigeon({ className, line }: { className: string; line: string }) {
  const [i, setI] = useState(0);
  return (
    <>
      <p className={line} aria-live="polite">{gossip[i]}</p>
      <button className={className} onClick={() => setI((i + 1) % gossip.length)} aria-label="Hear more gossip">
        <Image src="/images/pigeon.png" alt="" width={690} height={600} unoptimized loading="eager" />
      </button>
    </>
  );
}

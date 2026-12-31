"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import s from "./foil.module.css";

const FoilStage = dynamic(() => import("./stage"), { ssr: false });

/** foilpack's pack to tear open. Nothing of it is downloaded until someone reaches the section it is in. */
export function Foil() {
  const box = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { setNear(true); observer.disconnect(); } }, { rootMargin: "0px 0px -12%" });
    observer.observe(box.current!.closest("section") ?? box.current!);
    return () => observer.disconnect();
  }, []);
  return <div ref={box} className={s.foil}>{near && <FoilStage />}</div>;
}

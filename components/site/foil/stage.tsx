"use client";

import { fan, flip, rise, stack, Stage, StageCard, type StageHandle } from "@asamgx/foilpack";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { designs, type DesignId } from "./designs";
import s from "./foil.module.css";

/** A hand of overlapping cards, as large as the panel allows. */
function hand(stage: StageHandle) {
  const wide = stage.cards[0]?.room.width ?? 2, scale = Math.min(0.98, (wide * 0.94) / 2.4);
  return fan(stage.cards, { scale, spread: 0.13, radius: 3.3 * scale, y: 0 });
}

export default function FoilStage() {
  const stage = useRef<StageHandle>(null);
  const [id, setId] = useState<DesignId>("relics");
  const [fonts, setFonts] = useState(false);
  const [open, setOpen] = useState(false);
  const [away, setAway] = useState(false);
  const [plain, setPlain] = useState(false);
  const design = designs[id];

  // The titles are drawn onto the foil, so their fonts have to be there first.
  useEffect(() => {
    let here = true;
    Promise.all(Object.values(designs).map((d) => document.fonts.load(d.font))).finally(() => here && setFonts(true));
    return () => { here = false; };
  }, []);
  // Next.js keeps this page alive after someone leaves. They come back to a sealed pack.
  const [round, setRound] = useState(0);
  useLayoutEffect(() => () => { setOpen(false); setAway(false); setRound((n) => n + 1); }, []);

  // The old pack fades out and the new one fades in.
  const change = (then: () => void) => { setAway(true); setTimeout(() => { then(); setOpen(false); setAway(false); }, 260); };
  const pick = (next: DesignId) => { if (next !== id) change(() => setId(next)); };
  const again = () => change(() => { if (stage.current) { stage.current.reset(); stack(stage.current.cards); } });

  // The color of the panel follows data-pack, in app/palettes.css.
  return (
    <div className={s.box} data-away={away} data-pack={id}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {plain && <div className={s.plain}>{design.cards.map((c) => <img key={c.art} src={c.art} alt={c.content.title} />)}</div>}
      {fonts && !plain && (
        <Stage key={`${id}-${round}`} ref={stage} theme={design.theme} design={design.pack} fit={0.68} label="Tear the pack open" className={s.stage} onContext={(ok) => setPlain(!ok)}
          onOpen={async () => {
            if (!stage.current) return;
            setOpen(true);
            await rise(stage.current.cards);
            if (stage.current) await hand(stage.current);
          }}>
          {design.cards.map((c) => <StageCard key={c.art} {...c} interactive onTap={open ? flip : undefined} />)}
        </Stage>
      )}
      <div className={s.bar}>
        {open
          ? <button onClick={again}>Open another</button>
          : (Object.keys(designs) as DesignId[]).map((x) => <button key={x} aria-pressed={x === id} onClick={() => pick(x)}>{designs[x].name}</button>)}
      </div>
    </div>
  );
}

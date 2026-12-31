"use client";

import { rise, stack, Stage, StageCard, type StageHandle } from "@asamgx/foilpack";
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { settings } from "@/content/settings";
import { credit } from "@/content/unwrapped";
import { useClose } from "../door";
import { PhotoCard } from "./photo";
import { shot } from "./shots";
import { byFinger, useSwipe } from "../swipe";
import { looks, packDesign, themeOf, type Look } from "./look";
import s from "./pack.module.css";

type View = { name: "sealed" } | { name: "stack"; at: number } | { name: "all"; held: number | null; turned: boolean };
const FIT = 0.6, PACK = 1.62, CARD = 0.86, TALL = CARD * 1.4, HALF = Math.PI;

/** Loads the cards one by one, first to last, with a breath in between, so nothing stutters and no card is seen without its picture. */
async function loadAll(stage: StageHandle, wanted: () => boolean) {
  for (const card of stage.cards) {
    if (!wanted()) return;
    await card.load();
    await new Promise((r) => setTimeout(r, 60));
  }
}

/** How high the screen is in pack widths, and how far above its middle the cards sit. */
const HIGH = PACK / FIT, REST = HIGH * 0.035;

/** Where every card belongs in a view, for a screen of this size. Distances are in pack widths. */
function arrange(stage: StageHandle, view: View, box: HTMLElement, wanted: () => boolean) {
  if (view.name === "sealed") return;
  // foilpack lets clicks through the back of a card. Here the back turns it over again.
  for (const card of stage.cards) card.overlay.style.backfaceVisibility = "visible";
  const high = HIGH, across = (high * box.clientWidth) / box.clientHeight, cards = stage.cards, n = cards.length;
  const big = Math.min((high * 0.8) / TALL, (across * 0.88) / CARD), y = REST, up = byFinger();
  const middle = { x: 0, y, z: 0, rotX: 0, rotZ: 0, scale: big, inPack: 0 };
  if (view.name === "stack") {
    cards.forEach((card, i) => {
      const left = i - view.at;
      if (left < 0) void card.to({ ...middle, ...(up ? { y: y + high, rotZ: 0.05 } : { x: -across / 2 - CARD * big, y: y + 0.2, rotZ: 0.5 }), rotY: 2 * HALF }, { stiffness: 60, order: 100 + i });
      // The deck waits face down. The card on top moves along with it, and turns over once its picture is there.
      else if (left === 0) {
        void card.to(middle, { stiffness: 120, order: 60 });
        void Promise.all([card.load(), new Promise((r) => setTimeout(r, 140))]).then(() => wanted() && card.to({ rotY: 2 * HALF }, { stiffness: 62, damping: 11 }));
      }
      else void card.to({ ...middle, rotY: HALF, x: Math.min(left, 5) * 0.008, y: y - Math.min(left, 5) * 0.008, rotZ: left % 2 ? -0.012 : 0.014 }, { stiffness: 120, order: 50 - left });
    });
    return;
  }
  let best = { cols: 1, scale: 0 };
  for (let cols = 1; cols <= n; cols++) {
    const scale = Math.min((across * 0.94) / (cols * (CARD + 0.09)), (high * (up ? 0.76 : 0.82)) / (Math.ceil(n / cols) * (TALL + 0.09)));
    if (scale > best.scale) best = { cols, scale };
  }
  const { cols, scale } = best, rows = Math.ceil(n / cols);
  // A card that is put back stays in front of the others until it is there.
  const back = view.held === null && cards.some((card) => card.order === 99);
  cards.forEach((card, i) => {
    if (view.held === i) return void card.to({ ...middle, rotY: (view.turned ? 3 : 2) * HALF }, { stiffness: 90, damping: 14, order: 99 });
    const row = Math.floor(i / cols), inRow = row === rows - 1 ? n - row * cols : cols;
    void card.to({ x: ((i % cols) - (inRow - 1) / 2) * (CARD + 0.09) * scale, y: (up ? 0 : y) + ((rows - 1) / 2 - row) * (TALL + 0.09) * scale, z: 0, rotX: 0, rotY: 2 * HALF, rotZ: 0, scale, inPack: 0 }, { stiffness: 90, delay: view.held !== null || back ? 0 : up ? (n - 1 - i) * 35 : i * 55, order: card.order === 99 ? 98 : i });
  });
}

export function OpenPack({ year, className, wide, sans }: { year: number; className: string; wide: string; sans: string }) {
  const stage = useRef<StageHandle>(null), box = useRef<HTMLElement>(null), next = useRef<HTMLButtonElement>(null);
  const [look, setLook] = useState<Look>(settings.pack);
  const [view, setView] = useState<View>({ name: "sealed" });
  const [ready, setReady] = useState(false);
  const [plain, setPlain] = useState(false);
  const [sharp] = useState(() => (typeof window !== "undefined" && window.innerWidth < 760 ? 600 : 800));
  const theme = useMemo(() => themeOf(look, wide, sans), [look, wide, sans]);
  const design = useMemo(() => packDesign(year, shot.length), [year]);

  // The words are drawn onto the cards, so their fonts have to be there first.
  useEffect(() => {
    let here = true;
    Promise.all([document.fonts.load(`700 40px ${wide}`), document.fonts.load(`500 20px ${sans}`), document.fonts.load(`700 20px ${sans}`)]).finally(() => here && setReady(true));
    return () => { here = false; };
  }, [wide, sans]);

  const pack = useCallback(() => {
    const cards = stage.current?.cards ?? [];
    stack(cards);
    cards.forEach((c) => c.set({ rotY: HALF }));
  }, []);
  // Only the last thing asked for happens, when a picture was still on its way.
  const asked = useRef(0);
  const place = (v: View) => {
    const mine = ++asked.current, wanted = () => mine === asked.current;
    const go = () => { if (wanted() && stage.current && box.current) arrange(stage.current, v, box.current, wanted); };
    if (v.name === "all") void Promise.all(stage.current?.cards.map((c) => c.load()) ?? []).then(go);
    else go();
  };
  const show = (v: View) => { setView(v); place(v); };
  const step = (by: number) => {
    if (view.name === "stack") show(view.at + by >= shot.length ? { name: "all", held: null, turned: false } : { name: "stack", at: Math.max(0, view.at + by) });
    else if (view.name === "all" && view.held !== null) show({ name: "all", held: (view.held + by + shot.length) % shot.length, turned: false });
  };
  const press = (i: number) => {
    if (view.name === "stack") step(1);
    else if (view.name === "all") show(view.held === i ? { ...view, turned: !view.turned } : { name: "all", held: i, turned: false });
  };
  const close = useClose();
  // Next.js keeps this page alive after someone leaves. Put a new pack on the table, so it opens from the start.
  const [round, setRound] = useState(0);
  useLayoutEffect(() => () => { setView({ name: "sealed" }); setRound((n) => n + 1); }, []);
  // On a phone the cards go up and down with the finger, like stories.
  const swipe = useSwipe({
    move: (px) => {
      const cards = stage.current?.cards;
      if (!cards || !box.current || view.name === "sealed") return;
      const by = (-px / box.current.clientHeight) * HIGH, quick = { stiffness: 1400 };
      if (view.name === "all") return void (view.held !== null && cards[view.held].to({ y: REST + by }, quick));
      // Down brings the card before back from the top. There is nothing before the first.
      const before = cards[view.at - 1];
      // It waits right above the edge of the screen, so it shows as soon as the finger moves.
      if (before) void before.to({ y: HIGH / 2 + (TALL * before.pose.scale) / 2 + Math.min(by, 0) }, quick);
      void cards[view.at].to({ y: REST + (by > 0 ? by : before ? 0 : by * 0.2) }, quick);
    },
    end: (by) => {
      if (by && view.name === "all" && view.held === null) { if (by < 0) show({ name: "stack", at: shot.length - 1 }); }
      else if (by && view.name !== "sealed") step(by);
      else show(view);
    },
  });
  // The cards fade out and a new pack fades in.
  const [away, setAway] = useState(false);
  const again = () => {
    setAway(true);
    setTimeout(() => { asked.current++; setView({ name: "sealed" }); stage.current?.reset(); pack(); setAway(false); }, 260);
  };

  useEffect(() => {
    const size = () => place(view);
    const key = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "Escape") { if (view.name === "all" && view.held !== null) show({ name: "all", held: null, turned: false }); else close(); }
    };
    addEventListener("resize", size);
    addEventListener("keydown", key);
    return () => { removeEventListener("resize", size); removeEventListener("keydown", key); };
  });

  // Another look paints the cards again, and another round brings new ones.
  useEffect(() => {
    let here = true;
    const timer = setTimeout(() => { if (ready && stage.current) void loadAll(stage.current, () => here); }, 200);
    return () => { here = false; clearTimeout(timer); };
  }, [ready, look, round]);

  // The pack is gone once it is open, so the keyboard moves on to the next button.
  useEffect(() => { if (view.name === "stack") next.current?.focus({ preventScroll: true }); }, [view.name]);

  const current = view.name === "stack" ? shot[view.at] : view.name === "all" && view.held !== null ? shot[view.held] : null;
  const { page, ink } = looks[look];
  // Under a swiping finger, leaning cards catch the light and flash.
  const finger = byFinger();

  if (plain) return <main className={`${s.plain} ${className}`}><button className={s.close} onClick={close}>Close</button>{shot.map((card) => <div key={card.id}><PhotoCard card={card} /></div>)}</main>;
  return (
    <main ref={box} {...swipe} data-view={view.name} data-away={away} className={`${s.table} ${className}`} style={{ "--table": current ? `color-mix(in oklab, ${current.table ?? current.back} 38%, ${look === "night" ? "#17151c" : "#fff"})` : page, "--on": ink } as React.CSSProperties}
      onClick={(e) => view.name === "all" && view.held !== null && !(e.target as HTMLElement).closest("button") && show({ name: "all", held: null, turned: false })}>
      <h1 className={s.hidden}>Andrew, unwrapped {year}</h1>
      {ready && (
        <Stage key={round} ref={stage} theme={theme} design={design} fit={FIT} aspect={PACK} cardWidth={CARD} cardResolution={sharp} label="Tear the pack open" className={s.stage}
          motion={{ tilt: finger && view.name !== "sealed" ? 0 : 1 }}
          onContext={(ok) => setPlain(!ok)}
          onTearStart={() => view.name === "sealed" && pack()}
          onOpen={async () => {
            if (!stage.current) return;
            await rise(stage.current.cards, { height: 0.5, stagger: 20 });
            show({ name: "stack", at: 0 });
          }}>
          {shot.map((card, i) => (
            <StageCard key={card.id} content={{ title: card.title }} art={card.photo} artMask={card.foil} interactive={!finger} lazy bend={2.5}>
              <button className={s.touch} onClick={() => press(i)} tabIndex={view.name === "all" ? 0 : -1} aria-label={`${card.title}. ${card.text}`} />
            </StageCard>
          ))}
        </Stage>
      )}
      {view.name === "stack" && <div className={s.progress} aria-hidden>{shot.map((card, i) => <i key={card.id} data-on={i <= view.at} />)}</div>}
      <p className={s.hidden} aria-live="polite">{current ? `${current.title}. ${current.text}` : ""}</p>
      <button className={s.close} onClick={close}>Close</button>
      <nav className={s.bar}>
        {view.name === "sealed" && (Object.keys(looks) as Look[]).map((x) => <button key={x} aria-pressed={x === look} onClick={() => setLook(x)}><i style={{ background: looks[x].chip }} /><span>{looks[x].name}</span></button>)}
        {view.name === "stack" && <button ref={next} data-main onClick={() => step(1)}>{view.at + 1 < shot.length ? <><span className={s.mouse}>Next card</span><span className={s.finger}>Swipe up</span></> : "See them all"}</button>}
        {view.name === "all" && (view.held === null ? <><button onClick={again}>Open another pack</button><a href={credit.href}>{credit.text}</a></> : <button onClick={() => show({ name: "all", held: null, turned: false })}>Put it back</button>)}
      </nav>
    </main>
  );
}

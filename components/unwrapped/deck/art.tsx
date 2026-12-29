import { hours, months, stars, weekdays } from "@/content/numbers";
import { mark } from "@/lib/logo";
import type { CardId } from "./deck";
import s from "./art.module.css";

// Every picture is 250 by 350. What matters sits in the middle, so each card style can crop it.
const ink = "#16141f", night = "#1b1b2e", yellow = "#ffc936", coral = "#ff5b3a", pink = "#f6a9c0", green = "#12805a", mint = "#eafbe9", lilac = "#c9aaf8";
const Frame = ({ children }: { children: React.ReactNode }) => <svg className={s.art} viewBox="0 0 250 350" preserveAspectRatio="xMidYMid slice" aria-hidden>{children}</svg>;
/** Same number every time, so the server and the browser draw the same picture. */
const random = (i: number) => { const x = Math.sin(i * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };
const n = (x: number) => +x.toFixed(2);
const star = (r: number) => `M${Array.from({ length: 10 }, (_, i) => { const a = (i / 10) * Math.PI * 2 - Math.PI / 2, R = i % 2 ? r * 0.48 : r; return `${n(Math.cos(a) * R)} ${n(Math.sin(a) * R)}`; }).join("L")}Z`;
const wave = (i: number) => ({ "--i": i }) as React.CSSProperties;

function Year() {
  // A skyline, one tower for each month, with the lights on.
  const most = Math.max(...months.map((m) => m[1])), w = 232 / months.length, ground = 268;
  const towers = months.map(([, v], i) => ({ x: 9 + i * w, h: 7 + (v / most) * 168, i }));
  const city = (mirror: boolean) => towers.map(({ x, h, i }) => (
    <g key={i}>
      <rect x={n(x)} y={n(ground - h)} width={n(w + 0.4)} height={n(h)} fill={mirror ? "#5b1c14" : i % 2 ? ink : "#2b2536"} />
      {!mirror && Array.from({ length: Math.floor(h / 8) }, (_, r) => [0, 1, 2].map((c) => random(i * 91 + r * 7 + c) > 0.32 && <rect key={`${r}${c}`} className={s.light} style={wave((i * 5 + r * 3 + c) % 17)} x={n(x + 3.4 + c * 5)} y={n(ground - h + 5 + r * 8)} width={3} height={4} fill={yellow} />))}
    </g>
  ));
  return (
    <Frame>
      <rect width="250" height="350" fill={coral} />
      <circle cx="98" cy="188" r="74" fill={yellow} /><circle cx="98" cy="188" r="96" fill="none" stroke={yellow} strokeWidth="5" opacity=".5" /><circle cx="98" cy="188" r="118" fill="none" stroke={yellow} strokeWidth="3" opacity=".3" />
      {city(false)}
      <rect y={ground} width="250" height="90" fill="#e2452a" />
      <g transform={`translate(0 ${ground * 1.42}) scale(1 -.42)`} opacity=".75">{city(true)}</g>
      {[0, 1, 2, 3, 4].map((i) => <rect key={i} className={s.ripple} style={wave(i)} x={62 - i * 5 + random(i) * 22} y={ground + 8 + i * 14} width={70 - i * 6} height="4" rx="2" fill={yellow} />)}
    </Frame>
  );
}

function Day() {
  const most = Math.max(...weekdays.map((d) => d[1])), colors = [green, pink, yellow, coral, lilac, ink, "#6fc7a4"];
  return (
    <Frame>
      <rect width="250" height="350" fill={mint} />
      <g transform="translate(125 182)" fill="none" strokeWidth="12.500">
        {weekdays.map(([name, v], i) => {
          const r = 104 - i * 14;
          return <g key={name}><circle r={r} stroke={green} opacity=".1" /><circle className={s.ring} style={wave(i)} r={r} stroke={v === most ? yellow : colors[i === 2 ? 0 : i]} pathLength={100} strokeDasharray={`${n((v / most) * 96)} 100`} strokeLinecap="round" transform="rotate(-90)" /></g>;
        })}
        <circle r="8" fill={coral} />
      </g>
    </Frame>
  );
}

function Hour() {
  const most = Math.max(...hours);
  return (
    <Frame>
      <defs><radialGradient id="moonlight"><stop offset=".3" stopColor="#a77bff" stopOpacity=".85" /><stop offset="1" stopColor="#a77bff" stopOpacity="0" /></radialGradient></defs>
      <rect width="250" height="350" fill={night} />
      {Array.from({ length: 46 }, (_, i) => <circle key={i} className={s.light} style={wave(i % 17)} cx={n(random(i) * 250)} cy={n(random(i + 99) * 350)} r={n(0.6 + random(i + 7) * 1.5)} fill="#fff" />)}
      <circle className={s.halo} cx="125" cy="180" r="132" fill="url(#moonlight)" />
      <g transform="translate(125 180)" strokeLinecap="round" strokeWidth="6.500">
        {hours.map((v, h) => <path key={h} d={`M0 -58V${n(-60 - (v / most) * 46)}`} transform={`rotate(${h * 15})`} stroke={v === most ? yellow : lilac} />)}
        <circle r="46" fill={mint} /><circle cx="-14" cy="-12" r="9" fill="#cfe3d4" /><circle cx="15" cy="10" r="13" fill="#cfe3d4" /><circle cx="-10" cy="20" r="6" fill="#cfe3d4" /><circle cx="17" cy="-19" r="5" fill="#cfe3d4" />
        <g stroke={night} strokeWidth="5"><path d="M0 0V-34" /><path d="M0 0V-23" transform="rotate(300)" /></g><circle r="5" fill={coral} />
      </g>
    </Frame>
  );
}

function Stars() {
  // As many as there are.
  return (
    <Frame>
      <rect width="250" height="350" fill={pink} />
      <g transform="translate(125 180)"><g className={s.turn}>
        {Array.from({ length: stars }, (_, i) => {
          const a = i * 2.39996, r = 15.2 * Math.sqrt(i);
          return <g key={i} transform={`translate(${n(Math.cos(a) * r)} ${n(Math.sin(a) * r)}) rotate(${n((a * 180) / Math.PI)})`}><path className={s.twinkle} style={wave(i % 17)} d={star(6 + r * 0.085)} fill={[coral, yellow, ink, "#fff", green][i % 5]} /></g>;
        })}
      </g></g>
    </Frame>
  );
}

function Dotfiles() {
  return (
    <Frame>
      <rect width="250" height="350" fill={green} />
      {Array.from({ length: 13 * 18 }, (_, i) => {
        const x = i % 13, y = Math.floor(i / 13), far = Math.hypot(x - 6, y - 8.6);
        return <circle key={i} className={s.pulse} style={wave(far)} cx={5 + x * 20} cy={5 + y * 20} r={n(Math.max(1.6, 9.6 - far * 1.02))} fill={far < 1 ? yellow : far < 4.3 ? mint : far < 7 ? pink : "#3fa57e"} />;
      })}
    </Frame>
  );
}

const films = ["original", "velvia", "chrome", "nostalgic", "classic-neg", "acros"];
function Simroll() {
  // Tilting the card moves through the six films.
  // eslint-disable-next-line @next/next/no-img-element -- stacked and cropped by hand
  return <div className={`${s.art} ${s.films}`} aria-hidden>{films.map((f, i) => <img key={f} src={`/images/day-${f}.jpg`} alt="" style={wave(i)} />)}</div>;
}

function Snitchy() {
  return (
      <Frame>
        <rect width="250" height="350" fill={night} />
        {[0, 1, 2, 3, 4, 5].map((i) => <circle key={i} className={s.sonar} style={wave(i)} cx="196" cy="156" r={24 + i * 34} fill="none" stroke={[lilac, coral, yellow][i % 3]} strokeWidth="7" opacity={n(0.75 - i * 0.1)} />)}
      </Frame>
  );
}

function Watch() {
  const pops = Array.from({ length: 25 }, (_, i) => ({ x: 62 + random(i + 3) * 126, y: 158 - random(i + 40) * 34 - (1 - Math.abs(random(i + 3) - 0.5) * 2) * 26, r: 10 + random(i + 70) * 5 }));
  const pop = (x: number, y: number, r: number, i: number, fly = false) => (
    <g key={`${fly}${i}`} transform={`translate(${n(x)} ${n(y)})`}><g className={fly ? s.fly : undefined} style={wave(i)}><circle r={n(r)} fill="#fff7dc" /><circle cx={n(r * 0.62)} cy={n(-r * 0.42)} r={n(r * 0.72)} fill="#fff" /><circle cx={n(-r * 0.6)} cy={n(-r * 0.3)} r={n(r * 0.66)} fill="#ffe9a6" /><circle cx="0" cy={n(r * 0.3)} r={n(r * 0.26)} fill={yellow} /></g></g>
  );
  return (
    <Frame>
      <rect width="250" height="350" fill={pink} />
      <path d="M125 210 -60 -40H310Z" fill="#fbd3df" />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => pop(24 + i * 34, 66 + random(i + 11) * 46, 8, i, true))}
      {pops.map((p, i) => pop(p.x, p.y, p.r, i))}
      {[0, 1, 2, 3, 4, 5].map((i) => { const a = 54 + i * 23.7, b = 72 + i * 17.7; return <path key={i} d={`M${n(a)} 158H${n(a + 23.7)}L${n(b + 17.7)} 292H${n(b)}Z`} fill={i % 2 ? "#fff" : coral} />; })}
      <ellipse cx="125" cy="222" rx="33" ry="24" fill={ink} /><path d="M116 210 139 222 116 234Z" fill={yellow} />
    </Frame>
  );
}

function Storix() {
  // A disk as a small city of blocks.
  const size = 23, cube = (x: number, y: number, h: number, c: [string, string, string], key: string) => {
    const X = 125 + (x - y) * size, Y = 178 + (x + y) * size * 0.5, w = size, d = size * 0.5;
    return (
      <g key={key} className={s.lift} style={wave((x * 2 + y * 3) % 9)}>
        <path d={`M${X - w} ${n(Y - h)}L${X} ${n(Y - h + d)}V${n(Y + d)}L${X - w} ${n(Y)}Z`} fill={c[1]} /><path d={`M${X + w} ${n(Y - h)}L${X} ${n(Y - h + d)}V${n(Y + d)}L${X + w} ${n(Y)}Z`} fill={c[2]} /><path d={`M${X} ${n(Y - h - d)}L${X + w} ${n(Y - h)}L${X} ${n(Y - h + d)}L${X - w} ${n(Y - h)}Z`} fill={c[0]} />
      </g>
    );
  };
  const paints: [string, string, string][] = [["#ffd866", yellow, "#d99f0c"], ["#ff8266", coral, "#c93d20"], ["#43ad84", green, "#0b5c40"], ["#fbd0dc", pink, "#d97f9a"], ["#4a4560", "#2b2536", ink]];
  return (
    <Frame>
      <rect width="250" height="350" fill={mint} />
      {[-2, -1, 0, 1, 2].flatMap((x) => [-2, -1, 0, 1, 2].map((y) => ({ x, y }))).sort((a, b) => a.x + a.y - b.x - b.y).map(({ x, y }) => cube(x, y, 12 + random(x * 5 + y + 31) ** 1.6 * 82, paints[Math.floor(random(x * 7 + y * 3 + 50) * 5)], `${x}${y}`))}
    </Frame>
  );
}

function Brew() {
  const mug = (side: number) => (
    <g className={side < 0 ? s.clinkLeft : s.clinkRight}>
      <g transform={`translate(${125 + side * 49} 206) rotate(${side * -13})`}>
        <path d={`M${side * 32} -28H${side * 50}Q${side * 62} -28 ${side * 62} -14V14Q${side * 62} 28 ${side * 50} 28H${side * 32}`} fill="none" stroke={ink} strokeWidth="11" />
        <rect x="-36" y="-56" width="72" height="116" rx="11" fill={ink} /><rect x="-27" y="-46" width="54" height="97" rx="5" fill={side < 0 ? coral : green} />
        {[0, 1, 2, 3].map((i) => <circle key={i} className={s.bubble} style={wave(i + (side > 0 ? 2 : 0))} cx={-16 + i * 11} cy={38 - (i % 2) * 14} r={3 + (i % 2) * 2} fill="#fff" opacity=".6" />)}
        <path d="M-44 -46a17 17 0 0 1 17 -24 20 20 0 0 1 33 -5 17 17 0 0 1 25 9 15 15 0 0 1 10 24 12 12 0 0 1 -14 8 12 12 0 0 1 -18 4v14a7 7 0 0 1 -14 0V-31a13 13 0 0 1 -21 -3 12 12 0 0 1 -18 -12Z" fill="#fff" />
      </g>
    </g>
  );
  return (
    <Frame>
      <rect width="250" height="350" fill={yellow} />
      <g transform="translate(125 128)">{Array.from({ length: 16 }, (_, i) => <path key={i} className={s.spark} style={wave(i % 2)} d={`M0 ${i % 2 ? -30 : -36}V${i % 2 ? -52 : -78}`} transform={`rotate(${i * 22.5})`} stroke={i % 2 ? coral : "#fff"} strokeWidth="7" strokeLinecap="round" />)}</g>
      <g transform="translate(17.500 28) scale(.86)">{mug(-1)}{mug(1)}</g>
    </Frame>
  );
}

function You() {
  return (
    <Frame>
      <rect width="250" height="350" fill="#f2b91d" />
      <g transform="translate(125 180)"><g className={s.turn}>{Array.from({ length: 24 }, (_, i) => <path key={i} d="M0 0 -17 -260H17Z" transform={`rotate(${i * 15})`} fill={i % 2 ? "#ffd95e" : "#e3a50c"} />)}</g><circle r="82" fill="#ffe27f" /></g>
    </Frame>
  );
}

function Hi() {
  return (
    <Frame>
      <rect width="250" height="350" fill={coral} />
      <circle cx="125" cy="182" r="104" fill={pink} />
      <g className={s.wave}><g fill={yellow} stroke={ink} strokeWidth="6" strokeLinejoin="round">
        <path d="M84 196V128a11 11 0 0 1 22 0V108a11 11 0 0 1 22 0V104a11 11 0 0 1 22 0V120a11 11 0 0 1 22 0V206c0 34 -18 54 -45 54 -24 0 -37 -11 -50 -32L55 192c-8 -13 8 -24 18 -13Z" />
        <path d="M106 128V172M128 108V170M150 120V172" fill="none" strokeLinecap="round" />
      </g></g>
      <g fill="none" stroke={ink} strokeWidth="6" strokeLinecap="round"><path className={s.swish} d="M190 96Q208 108 210 130" /><path className={s.swish} style={wave(1)} d="M204 76Q230 94 232 126" /><path className={s.swish} d="M52 250Q36 240 32 222" /></g>
    </Frame>
  );
}

/** What stands in front of the foil, so it keeps its own colors. */
export function Front({ id }: { id: CardId }) {
  // eslint-disable-next-line @next/next/no-img-element -- pixel art, kept sharp
  if (id === "snitchy") return <div className={`${s.art} ${s.front}`} aria-hidden><img className={s.pigeon} src="/images/pigeon.png" alt="" /></div>;
  if (id !== "you") return null;
  return (
    <div className={`${s.art} ${s.front}`}><Frame>
      <g transform="translate(125 180)" fill="none" stroke={ink}><circle r="82" strokeWidth="4" /><circle r="73" strokeWidth="1.500" strokeDasharray="2 5" /></g>
      <path d={mark} transform="translate(75 126)" fill="none" stroke={ink} strokeWidth="7" strokeLinejoin="round" />
    </Frame></div>
  );
}

const arts: Record<CardId, () => React.ReactNode> = { year: Year, day: Day, hour: Hour, stars: Stars, dotfiles: Dotfiles, simroll: Simroll, snitchy: Snitchy, wtfsiw: Watch, storix: Storix, brewsync: Brew, you: You, hi: Hi };
export function Art({ id }: { id: CardId }) {
  const Picture = arts[id];
  return <Picture />;
}

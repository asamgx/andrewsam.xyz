import Link from "next/link";
import { Newsreader, Rethink_Sans } from "next/font/google";
import Image from "next/image";
import { me } from "@/content/me";
import { settings } from "@/content/settings";
import { homeFacts } from "@/lib/facts";
import { meta } from "@/lib/meta";
import { summary } from "@/lib/work";
import { Page as Move } from "@/components/site/move/move";
import { Facts } from "@/components/site/facts";
import { Nav } from "@/components/site/nav";
import { Pyramid } from "@/components/site/pyramid";
import { Sticker } from "@/components/site/sticker";
import { Activity } from "@/components/home/activity";
import { Address } from "@/components/home/address";
import { Projects } from "@/components/home/projects";
import { Writing } from "@/components/home/writing";
import s from "@/components/home/home.module.css";

const sans = Rethink_Sans({ subsets: ["latin"] });
const serif = Newsreader({ subsets: ["latin"], style: ["normal", "italic"], variable: "--serif" });

const img = { draggable: false, unoptimized: true, loading: "eager" } as const;

export const metadata = meta({ description: me.description, path: "/" });

export default function Page() {
  return (
    <Move><main className={`${s.page} ${sans.className} ${serif.variable}`}>
      <Nav />
      <Address />
      <Facts about={homeFacts} />

      <section id="top" className={s.opening}>
        <Pyramid className={s.pyramid} weight={6} />
        <div aria-hidden>
          <Sticker className={`${s.sticker} ${s.print} ${s.night}`} turn={-7}><Image src="/images/night.jpg" alt="" width={418} height={560} {...img} /></Sticker>
          <Sticker className={`${s.sticker} ${s.print} ${s.day}`} turn={5}><Image src="/images/day-classic-neg.jpg" alt="" width={580} height={384} {...img} /></Sticker>
          <Sticker className={`${s.sticker} ${s.tile}`} turn={9}><Image src="/images/tile-velvia.png" alt="" width={158} height={220} {...img} /></Sticker>
          <Sticker className={`${s.sticker} ${s.badge}`} turn={-6}><Image src="/images/pigeon-icon.png" alt="" width={512} height={512} {...img} /></Sticker>
        </div>
        <p>{me.intro}</p>
        <h1>{me.name}</h1>
      </section>

      <Projects />

      <section id="work" className={s.work}>
        <h2>Work</h2>
        <div>
          {summary.map((w, i) => (
            <details key={w.place} name="work" open={i === 0}>
              <summary>
                <strong>{w.place}</strong>
                <span>{w.role}</span>
                <span>{w.years}</span>
              </summary>
              <p>{w.text}</p>
            </details>
          ))}
          <Link className={s.resume} href="/resume">Read the full resume</Link>
        </div>
      </section>

      {settings.activity && <Activity />}

      <Writing />

      <section id="now" className={s.now}>
        <p>{me.now.line}</p>
        <div>
          {me.now.boxes.map((b) => <div key={b.title}><h3>{b.title}</h3><p>{b.text} {b.link && <a href={b.link.href}>{b.link.text}</a>}</p></div>)}
        </div>
      </section>

      <section id="hi" className={s.end}>
        <div>
          <a href={me.github}>GitHub</a>
          <a href={me.linkedin}>LinkedIn</a>
          <Link href="/resume">Resume</Link>
        </div>
        <Pyramid className={s.pyramid} weight={6} />
        <a className={s.hi} href={`mailto:${me.email}`}>Say hi</a>
      </section>
    </main></Move>
  );
}

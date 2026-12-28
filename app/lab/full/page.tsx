import Link from "next/link";
import { Newsreader, Rethink_Sans } from "next/font/google";
import Image from "next/image";
import { links } from "../content";
import { Pyramid } from "../pyramid";
import { Sticker } from "../sticker";
import { UnwrappedLink } from "../unwrapped/door";
import { Activity } from "./activity";
import { Projects } from "./projects";
import s from "./full.module.css";

const sans = Rethink_Sans({ subsets: ["latin"] });
const serif = Newsreader({ subsets: ["latin"], style: "italic", variable: "--serif" });

// From the January 2025 resume. To be rewritten with current details.
const work = [
  { place: "Valsoft, Aspire Software", role: "Software developer", years: "2022 to now", text: "Django product work and AI prototypes on DockMaster. Before that, a documentation chat, automatic first replies for support tickets and an AI analyst for the hospitality teams." },
  { place: "FlairsTech", role: "AI full-stack developer", years: "2023 to 2024", text: "Built Quality AI from the first commit to the servers it ran on. It transcribes support calls, scores them, and cut review time by up to 80%." },
  { place: "Vodafone UK", role: "Resolution manager", years: "2019 to 2022", text: "Looked after a team of 17 agents. Good training for writing software that support teams actually want to use." },
];

const img = { draggable: false, unoptimized: true, loading: "eager" } as const;

export default function Page() {
  return (
    <main className={`${s.page} ${sans.className} ${serif.variable}`}>
      <nav className={s.nav} aria-label="Main">
        <a href="#top">Andrew</a>
        <a href="#projects">Projects</a>
        <a href="#work">Work</a>
        <a href="#now">Now</a>
        <UnwrappedLink />
        <a href="#hi">Say hi</a>
      </nav>

      <section id="top" className={s.opening}>
        <Pyramid className={s.pyramid} weight={6} />
        <div aria-hidden>
          <Sticker className={`${s.sticker} ${s.print} ${s.night}`} turn={-7}><Image src="/lab/night.jpg" alt="" width={418} height={560} {...img} /></Sticker>
          <Sticker className={`${s.sticker} ${s.print} ${s.day}`} turn={5}><Image src="/lab/day-classic-neg.jpg" alt="" width={580} height={384} {...img} /></Sticker>
          <Sticker className={`${s.sticker} ${s.tile}`} turn={9}><Image src="/lab/tile-velvia.png" alt="" width={158} height={220} {...img} /></Sticker>
          <Sticker className={`${s.sticker} ${s.badge}`} turn={-6}><Image src="/lab/pigeon-icon.png" alt="" width={512} height={512} {...img} /></Sticker>
        </div>
        <p>I&apos;m an engineer in Cairo. I build AI and web products at work, and small open source tools after hours.</p>
        <h1>Andrew Sameh</h1>
      </section>

      <Projects />

      <section id="work" className={s.work}>
        <h2>Work</h2>
        <div>
          {work.map((w, i) => (
            <details key={w.place} name="work" open={i === 0}>
              <summary>
                <strong>{w.place}</strong>
                <span>{w.role}</span>
                <span>{w.years}</span>
              </summary>
              <p>{w.text}</p>
            </details>
          ))}
          <Link className={s.resume} href="/lab/resume">Read the full resume</Link>
        </div>
      </section>

      <Activity />

      <section id="now" className={s.now}>
        <p>Right now I&apos;m matching film looks to real cameras, and teaching a pigeon to read network traffic.</p>
        <div>
          <div><h3>Building</h3><p>Simroll and Snitchy, mostly at night.</p></div>
          <div><h3>Writing</h3><p>First post soon. Probably about the pigeon.</p></div>
          <div><h3>This site</h3><p>Rebuilt from an empty folder. <a href="https://github.com/asamgx/andrewsam.xyz">See the code</a></p></div>
        </div>
      </section>

      <section id="hi" className={s.end}>
        <div>
          <a href={links.github}>GitHub</a>
          <a href="https://www.linkedin.com/in/andrewsameh/">LinkedIn</a>
          <Link href="/lab/resume">Resume</Link>
        </div>
        <Pyramid className={s.pyramid} weight={6} />
        <a className={s.hi} href={links.email}>Say hi</a>
      </section>
    </main>
  );
}

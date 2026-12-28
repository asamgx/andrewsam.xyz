import { Rethink_Sans } from "next/font/google";
import { links, more } from "../content";
import { Looks } from "../looks";
import { Pigeon } from "../pigeon";
import { Pyramid } from "../pyramid";
import { Watch } from "../watch";
import s from "./posters.module.css";

const font = Rethink_Sans({ subsets: ["latin"] });

export default function Page() {
  return (
    <main className={`${s.page} ${font.className}`}>
      <section className={s.intro}>
        <header>
          <a href={links.github}>GitHub</a>
          <a href="#">Resume</a>
          <a href={links.email}>Say hi</a>
        </header>
        <Pyramid className={s.pyramid} weight={6} />
        <p>I&apos;m an engineer in Cairo. I build AI and web products at work, and open source tools after hours. These are the tools.</p>
        <h1>Andrew Sameh</h1>
      </section>
      <section className={s.simroll}>
        <Looks />
        <div className={s.over}>
          <p>Fujifilm&apos;s film looks for any photo. Free, in your browser, and your photos never leave your device.</p>
          <h2><a href={links.simroll}>Simroll</a></h2>
        </div>
      </section>
      <section className={s.snitchy}>
        <h2><a href={links.snitchy}>Snitchy</a></h2>
        <Pigeon className={s.pigeon} line={s.line} />
        <p className={s.about}>Tells you which app is using your Mac&apos;s network, and why.</p>
      </section>
      <section className={s.wtfsiw}>
        <p>Ask in plain words. <a href={links.wtfsiw}>wtfsiw</a> picks something and tells you where it&apos;s streaming.</p>
        <Watch />
      </section>
      <section className={s.more}>
        <ul>
          {more.map((p) => (
            <li key={p.name}>
              <h2>{p.href ? <a href={p.href}>{p.name}</a> : p.name}</h2>
              <p>{p.text}</p>
            </li>
          ))}
        </ul>
      </section>
      <section className={s.end}>
        <Pyramid className={s.pyramid} weight={6} />
        <a href={links.email}>Say hi</a>
      </section>
    </main>
  );
}

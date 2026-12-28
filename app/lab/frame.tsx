import { Newsreader, Rethink_Sans } from "next/font/google";
import Link from "next/link";
import { UnwrappedLink } from "./unwrapped/door";
import s from "./frame.module.css";

const sans = Rethink_Sans({ subsets: ["latin"] });
const serif = Newsreader({ subsets: ["latin"], style: ["normal", "italic"], variable: "--serif" });

/** Menu and fonts shared by every inside page. */
export function Frame({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${s.page} ${sans.className} ${serif.variable}`}>
      <nav className={s.nav} aria-label="Main">
        <Link href="/lab/full">Andrew</Link>
        <Link href="/lab/full#projects">Projects</Link>
        <Link href="/lab/resume">Resume</Link>
        <UnwrappedLink />
        <Link href="/lab/full#hi">Say hi</Link>
      </nav>
      <main>{children}</main>
    </div>
  );
}

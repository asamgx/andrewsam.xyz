import { Newsreader, Rethink_Sans } from "next/font/google";
import { Page } from "./move/move";
import { Nav } from "./nav";
import s from "./frame.module.css";

const sans = Rethink_Sans({ subsets: ["latin"] });
const serif = Newsreader({ subsets: ["latin"], style: ["normal", "italic"], variable: "--serif" });

/** Menu and fonts shared by every inside page. */
export function Frame({ children }: { children: React.ReactNode }) {
  return (
    <Page><div className={`${s.page} ${sans.className} ${serif.variable}`}>
      <Nav />
      <main>{children}</main>
    </div></Page>
  );
}

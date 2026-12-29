import { me } from "@/content/me";
import { say } from "@/content/unwrapped";
import { Archivo, Rethink_Sans } from "next/font/google";
import { meta } from "@/lib/meta";
import { Page as Move } from "@/components/site/move/move";
import { Player } from "@/components/unwrapped/player";

const sans = Rethink_Sans({ subsets: ["latin"] });
const wide = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--wide" });

export const metadata = meta({ title: `${me.first}, unwrapped`, description: say.start.line, path: "/unwrapped" });

export default function Page() {
  return <Move><div className="fixed inset-0"><Player className={`${sans.className} ${wide.variable}`} /></div></Move>;
}

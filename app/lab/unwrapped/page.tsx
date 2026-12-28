import { Archivo, Rethink_Sans } from "next/font/google";
import { Player } from "./player";

const sans = Rethink_Sans({ subsets: ["latin"] });
const wide = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--wide" });

export default function Page() {
  return <Player className={`${sans.className} ${wide.variable}`} />;
}

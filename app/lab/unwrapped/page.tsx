import { Archivo, Rethink_Sans } from "next/font/google";
import { Carry, Page as Move } from "../move/move";
import { Player } from "./player";

const sans = Rethink_Sans({ subsets: ["latin"] });
const wide = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--wide" });

export default function Page() {
  return <Move><div className="fixed inset-0"><Carry name="unwrapped"><Player className={`${sans.className} ${wide.variable}`} /></Carry></div></Move>;
}

import { Archivo, Rethink_Sans } from "next/font/google";
import { notFound } from "next/navigation";
import { OpenPack } from "@/components/unwrapped/pack/open";
import { year } from "@/content/numbers";

const sans = Rethink_Sans({ subsets: ["latin"] });
const wide = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--wide" });

/** The card pack, with the cards that are finished. It does not exist on the live site yet. */
export default function Page() {
  if (process.env.NODE_ENV !== "development") notFound();
  return <OpenPack year={year} className={`${sans.className} ${wide.variable}`} wide={wide.style.fontFamily} sans={sans.style.fontFamily} />;
}

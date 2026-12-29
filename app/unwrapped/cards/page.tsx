import { Archivo, Newsreader, Rethink_Sans } from "next/font/google";
import { notFound } from "next/navigation";
import { Gallery } from "@/components/unwrapped/deck/gallery";

const sans = Rethink_Sans({ subsets: ["latin"] });
const wide = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--wide" });
const serif = Newsreader({ subsets: ["latin"], style: ["italic"], variable: "--serif" });

/** For choosing the card designs. It does not exist on the live site. */
export default function Page() {
  if (process.env.NODE_ENV !== "development") notFound();
  return <Gallery className={`${sans.className} ${wide.variable} ${serif.variable}`} />;
}

import { Archivo, Rethink_Sans } from "next/font/google";
import { notFound } from "next/navigation";
import { Page as Move } from "@/components/site/move/move";
import { OpenPack } from "@/components/unwrapped/pack/open";
import { me } from "@/content/me";
import { year } from "@/content/numbers";
import { settings } from "@/content/settings";
import { intro } from "@/content/unwrapped";
import { meta } from "@/lib/meta";

const sans = Rethink_Sans({ subsets: ["latin"] });
const wide = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--wide" });

export const metadata = meta({ title: `${me.first}, unwrapped`, description: intro, path: "/unwrapped" });

export default function Page() {
  if (!settings.unwrapped) notFound();
  return <Move><OpenPack year={year} className={`${sans.className} ${wide.variable}`} wide={wide.style.fontFamily} sans={sans.style.fontFamily} /></Move>;
}

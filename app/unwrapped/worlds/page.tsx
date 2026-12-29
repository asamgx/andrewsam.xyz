import { Archivo, Rethink_Sans } from "next/font/google";
import { notFound } from "next/navigation";
import { Worlds } from "@/components/unwrapped/worlds/worlds";

const sans = Rethink_Sans({ subsets: ["latin"] });
const wide = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--wide" });

/** For choosing how Unwrapped looks. It does not exist on the live site. */
export default function Page() {
  if (process.env.NODE_ENV !== "development") notFound();
  return <Worlds className={`${sans.className} ${wide.variable}`} />;
}

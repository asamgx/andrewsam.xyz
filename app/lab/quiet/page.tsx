import { Newsreader, Schibsted_Grotesk } from "next/font/google";
import { Quiet } from "./quiet";

const sans = Schibsted_Grotesk({ subsets: ["latin"] });
const serif = Newsreader({ subsets: ["latin"], style: "italic", variable: "--serif" });

export default function Page() {
  return <Quiet className={`${sans.className} ${serif.variable}`} />;
}

import { Newsreader, Rethink_Sans } from "next/font/google";
import { Pages } from "./pages";

const sans = Rethink_Sans({ subsets: ["latin"] });
const serif = Newsreader({ subsets: ["latin"], style: ["normal", "italic"], variable: "--serif" });

export default function Page() {
  return <Pages className={`${sans.className} ${serif.variable}`} />;
}

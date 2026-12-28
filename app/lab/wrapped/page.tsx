import { Rethink_Sans } from "next/font/google";
import { Player } from "./player";

const sans = Rethink_Sans({ subsets: ["latin"] });

export default function Page() {
  return <Player className={sans.className} />;
}

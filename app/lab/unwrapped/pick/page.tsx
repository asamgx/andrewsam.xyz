import { Rethink_Sans } from "next/font/google";
import { Picker } from "./picker";

const sans = Rethink_Sans({ subsets: ["latin"] });

export default function Page() {
  return <Picker className={sans.className} />;
}

import { Onest } from "next/font/google";
import { Ask } from "./ask";

const font = Onest({ subsets: ["latin"] });

export default function Page() {
  return <Ask className={font.className} />;
}

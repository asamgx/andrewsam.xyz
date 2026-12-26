import { Sora } from "next/font/google";
import { Prism } from "./prism";

const font = Sora({ subsets: ["latin"] });

export default function Page() {
  return <Prism className={font.className} />;
}

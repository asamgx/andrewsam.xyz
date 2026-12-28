import { Hanken_Grotesk } from "next/font/google";
import { Strip } from "./strip";

const font = Hanken_Grotesk({ subsets: ["latin"] });

export default function Page() {
  return <Strip className={font.className} />;
}

import { Familjen_Grotesk } from "next/font/google";
import { Board } from "./board";

const font = Familjen_Grotesk({ subsets: ["latin"] });

export default function Page() {
  return <Board className={font.className} />;
}

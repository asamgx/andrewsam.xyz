import { Anybody } from "next/font/google";
import { BigType } from "./big-type";

const font = Anybody({ subsets: ["latin"], axes: ["wdth"] });

export default function Page() {
  return <BigType className={font.className} />;
}

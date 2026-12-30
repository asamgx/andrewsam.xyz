import { Rethink_Sans } from "next/font/google";
import { notFound } from "next/navigation";
import { Picker } from "@/components/unwrapped/picker";

const sans = Rethink_Sans({ subsets: ["latin"] });

/** For Andrew only: it does not exist on the live site. */
export default function Page() {
  if (process.env.NODE_ENV !== "development") notFound();
  return <Picker className={sans.className} />;
}

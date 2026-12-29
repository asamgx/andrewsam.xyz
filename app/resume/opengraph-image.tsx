import { me } from "@/content/me";
import { resume } from "@/content/work";
import { card, size } from "@/lib/card";
import { colors } from "@/lib/colors";

export { size };
export const alt = `Resume of ${me.name}`;
export const contentType = "image/png";

export default function Image() {
  const c = colors();
  return card({ title: "Resume", line: resume.intro, back: c("disk"), ink: c("on-disk") });
}

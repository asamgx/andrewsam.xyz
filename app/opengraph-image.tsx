import { me } from "@/content/me";
import { card, size } from "@/lib/card";
import { colors } from "@/lib/colors";

export { size };
export const alt = me.headline;
export const contentType = "image/png";

export default function Image() {
  const c = colors();
  return card({ title: me.name, line: me.intro, back: c("hero"), ink: c("name"), soft: c("text") });
}

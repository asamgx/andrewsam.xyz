import { me } from "@/content/me";
import { settings } from "@/content/settings";
import { intro, say } from "@/content/unwrapped";
import { card, size } from "@/lib/card";
import { colors } from "@/lib/colors";

export { size };
export const alt = `${me.first}, unwrapped`;
export const contentType = "image/png";

export default function Image() {
  const c = colors();
  return card({ title: `${me.first}, unwrapped`, line: settings.unwrapped === "pack" ? intro : say.start.line, back: c("pulse"), ink: c("on-pulse") });
}

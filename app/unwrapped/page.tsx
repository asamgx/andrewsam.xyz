import { notFound } from "next/navigation";
import { me } from "@/content/me";
import { settings } from "@/content/settings";
import { intro, say } from "@/content/unwrapped";
import { meta } from "@/lib/meta";
import { Unwrapped } from "@/components/unwrapped/version";

export const metadata = meta({ title: `${me.first}, unwrapped`, description: settings.unwrapped === "pack" ? intro : say.start.line, path: "/unwrapped" });

export default function Page() {
  if (settings.unwrapped === "off") notFound();
  return <Unwrapped version={settings.unwrapped} />;
}

import { me } from "@/content/me";
import { say, version } from "@/content/unwrapped";
import { meta } from "@/lib/meta";
import { Unwrapped } from "@/components/unwrapped/version";

export const metadata = meta({ title: `${me.first}, unwrapped`, description: say.start.line, path: "/unwrapped" });

export default function Page() {
  return <Unwrapped version={version} />;
}

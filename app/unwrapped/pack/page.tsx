import { TestVersion } from "@/components/unwrapped/version";

export const metadata = { robots: { index: false } };

/** The card pack, whatever the flag says. It does not exist on the live site. */
export default function Page() {
  return <TestVersion version="pack" />;
}

import { resume } from "@/content/work";
import { Frame } from "@/components/site/frame";
import { Facts } from "@/components/site/facts";
import { resumeFacts } from "@/lib/facts";
import { meta } from "@/lib/meta";
import { Resume } from "@/components/resume/resume";

export const metadata = meta({ title: "Resume", description: resume.intro, path: "/resume" });

export default function Page() {
  return <Frame><Facts about={resumeFacts} /><Resume /></Frame>;
}

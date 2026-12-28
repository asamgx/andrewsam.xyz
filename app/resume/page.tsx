import type { Metadata } from "next";
import { resume } from "@/content/work";
import { Frame } from "@/components/site/frame";
import { Resume } from "@/components/resume/resume";

export const metadata: Metadata = { title: "Resume", description: resume.intro };

export default function Page() {
  return <Frame><Resume /></Frame>;
}

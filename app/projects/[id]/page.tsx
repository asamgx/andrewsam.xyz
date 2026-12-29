import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projects } from "@/content/projects";
import { Facts } from "@/components/site/facts";
import { Frame } from "@/components/site/frame";
import { Poster } from "@/components/project/project";
import { projectFacts } from "@/lib/facts";
import { meta } from "@/lib/meta";
import { pageOf } from "@/lib/projects";

type Props = { params: Promise<{ id: string }> };

const find = async (params: Props["params"]) => {
  const { id } = await params;
  return projects.find((p) => p.id === id && p.page);
};

export const instant = false;
// Next.js needs at least one address here, even when no project has a page.
export const generateStaticParams = () => {
  const ids = projects.filter((p) => p.page).map(({ id }) => ({ id }));
  return ids.length ? ids : [{ id: "none" }];
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = await find(params);
  return project ? meta({ title: project.name, description: project.page?.about ?? project.line, path: pageOf(project.id) }) : {};
}

export default async function Page({ params }: Props) {
  const project = await find(params);
  if (!project?.page) notFound();
  return <Frame><Facts about={projectFacts(project)} /><Poster project={project} page={project.page} /></Frame>;
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Article } from "@/components/blog/article";
import { getPost, slugs } from "@/components/blog/posts";
import { Frame } from "../../frame";

type Props = { params: Promise<{ slug: string }> };

// Every post is built ahead of time, so there is nothing to show a loading state for.
export const instant = false;
export const generateStaticParams = () => slugs().map((slug) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  if (!slugs().includes(slug)) return {};
  const { post } = await getPost(slug);
  return { title: post.title, description: post.summary };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  if (!slugs().includes(slug)) notFound();
  const { Body, post, headings } = await getPost(slug);
  return <Frame><Article slug={slug} post={post} headings={headings}><Body /></Article></Frame>;
}

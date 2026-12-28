import "katex/dist/katex.min.css";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Article } from "@/components/blog/article";
import { getPost } from "@/components/blog/posts";
import { slugs } from "@/components/blog/slugs";
import { Frame } from "@/components/site/frame";

type Props = { params: Promise<{ slug: string }> };

// Every post is built ahead of time, so there is nothing to show a loading state for.
export const instant = false;
// Next.js needs at least one address here, even while the blog is empty.
export const generateStaticParams = () => (slugs().length ? slugs() : ["none"]).map((slug) => ({ slug }));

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
  return <Frame><Article post={post} headings={headings}><Body /></Article></Frame>;
}

import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { PostBox } from "@/components/blog/box";
import { getPost } from "@/components/blog/posts";
import { slugs } from "@/components/blog/slugs";
import { Frame } from "@/components/site/frame";
import s from "./blog.module.css";

export const metadata: Metadata = { title: "Writing" };

export default async function Page() {
  const posts = await Promise.all(slugs().map(getPost));
  if (!posts.length) redirect("/");
  return (
    <Frame>
      <div className={s.blog}>
        <h1>Writing</h1>
        <div>{posts.map(({ slug, post }) => <PostBox key={slug} post={post} href={`/blog/${slug}`} />)}</div>
      </div>
    </Frame>
  );
}

import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { Finder, Posts } from "@/components/blog/finder";
import { listPosts } from "@/components/blog/posts";
import { Frame } from "@/components/site/frame";
import s from "./blog.module.css";

export const metadata: Metadata = { title: "Writing" };

export default async function Page() {
  const posts = await listPosts();
  if (!posts.length) redirect("/");
  return (
    <Frame>
      <div className={s.blog}>
        <h1>Writing</h1>
        <Suspense fallback={<Posts posts={posts} />}><Finder posts={posts} /></Suspense>
        <p><a href="/feed.xml">Follow by RSS</a></p>
      </div>
    </Frame>
  );
}

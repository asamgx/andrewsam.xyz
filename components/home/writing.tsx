import Link from "next/link";
import { PostBox } from "@/components/blog/box";
import { listPosts } from "@/components/blog/posts";
import s from "./home.module.css";

/** The three newest posts. Not there at all until one is published. */
export async function Writing() {
  const posts = await listPosts();
  if (!posts.length) return null;
  return (
    <section id="writing" className={s.writing}>
      <h2>Writing</h2>
      <div>{posts.slice(0, 3).map(({ slug, post }) => <PostBox key={slug} post={post} href={`/blog/${slug}`} />)}</div>
      <Link href="/blog">{posts.length > 3 ? `All ${posts.length} posts` : "Go to the blog"}</Link>
    </section>
  );
}

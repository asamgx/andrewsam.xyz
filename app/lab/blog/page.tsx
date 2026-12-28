import { PostBox } from "@/components/blog/box";
import { getPost, slugs } from "@/components/blog/posts";
import { Frame } from "../frame";
import s from "./blog.module.css";

export default async function Page() {
  const posts = await Promise.all(slugs().map(getPost));
  return (
    <Frame>
      <div className={s.blog}>
        <h1>Writing</h1>
        <div>{posts.map(({ slug, post }) => <PostBox key={slug} slug={slug} post={post} href={`/lab/blog/${slug}`} />)}</div>
      </div>
    </Frame>
  );
}

import Image from "next/image";
import Link from "next/link";
import type { Post } from "./styles";
import s from "./box.module.css";

/** A post on the blog page. The box already looks like the post inside. */
export function PostBox({ post, href }: { post: Post; href: string }) {
  return (
    <Link href={href} className={s.box} data-style={post.style}>
      <h2>{post.title}</h2>
      <p>{post.summary}</p>
      {post.style === "loud" && post.cover && <Image src={post.cover} alt="" width={690} height={600} unoptimized loading="eager" />}
    </Link>
  );
}

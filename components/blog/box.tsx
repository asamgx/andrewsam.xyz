import Image from "next/image";
import Link from "next/link";
import { Carry } from "@/app/lab/move/move";
import type { Post } from "./styles";
import s from "./box.module.css";

/** A post on the blog page. The box already looks like the post inside. */
export function PostBox({ slug, post, href }: { slug: string; post: Post; href: string }) {
  return (
    <Carry name={`post-${slug}`}><Link href={href} className={s.box} data-style={post.style}>
      <Carry name={`post-${slug}-title`} text><h2>{post.title}</h2></Carry>
      <p>{post.summary}</p>
      {post.style === "loud" && post.cover && <Image src={post.cover} alt="" width={690} height={600} unoptimized loading="eager" />}
    </Link></Carry>
  );
}

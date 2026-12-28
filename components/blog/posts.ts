import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import GithubSlugger from "github-slugger";
import { styles, type Post } from "./styles";

const folder = path.join(process.cwd(), "content/posts");

/** Every post is one .mdx file in content/posts. The file name is its address. */
export const slugs = () => readdirSync(folder).filter((f) => f.endsWith(".mdx")).map((f) => f.slice(0, -4));

export async function getPost(slug: string) {
  const { default: Body, post } = (await import(`@/content/posts/${slug}.mdx`)) as { default: React.ComponentType; post?: Post };
  if (!post?.title || !Object.hasOwn(styles, post.style)) {
    throw new Error(`content/posts/${slug}.mdx needs a title and a style: ${Object.keys(styles).join(", ")}`);
  }
  const slugger = new GithubSlugger();
  const text = readFileSync(path.join(folder, `${slug}.mdx`), "utf8").replace(/```[\s\S]*?```/g, "");
  const headings = [...text.matchAll(/^## (.+)$/gm)].map(([, title]) => ({ title, id: slugger.slug(title) }));
  return { slug, Body, post, headings };
}

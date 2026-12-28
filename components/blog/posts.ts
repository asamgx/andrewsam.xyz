import { readFileSync } from "node:fs";
import path from "node:path";
import GithubSlugger from "github-slugger";
import { folder } from "./slugs";
import { styles, type Post } from "./styles";

export async function getPost(slug: string) {
  const { default: Body, post } = (await import(`@/content/posts/${slug}.mdx`)) as { default: React.ComponentType; post?: Post };
  if (!post?.title || !Object.hasOwn(styles, post.style)) {
    throw new Error(`content/posts/${slug}.mdx needs a title and a style: ${Object.keys(styles).join(", ")}`);
  }
  const slugger = new GithubSlugger();
  const text = readFileSync(path.join(folder, `${slug}.mdx`), "utf8").replace(/^(`{3,})[^`\n]*\n[\s\S]*?^\1$/gm, "");
  const headings = [...text.matchAll(/^## (.+)$/gm)].map(([, title]) => ({ title, id: slugger.slug(title) }));
  return { slug, Body, post, headings };
}

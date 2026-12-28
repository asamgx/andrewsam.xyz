import { readFileSync } from "node:fs";
import path from "node:path";
import GithubSlugger from "github-slugger";
import { folder, slugs } from "./slugs";
import { styles, type Listed, type Post } from "./styles";

/** The date of a post as a number. NaN if it has none. */
export const dayOf = (post: Post) => Date.parse(`${post.date} UTC`);

export async function getPost(slug: string) {
  const { default: Body, post } = (await import(`@/content/posts/${slug}.mdx`)) as { default: React.ComponentType; post?: Post };
  if (!post?.title || !Object.hasOwn(styles, post.style)) {
    throw new Error(`content/posts/${slug}.mdx needs a title and a style: ${Object.keys(styles).join(", ")}`);
  }
  if (!post.draft && Number.isNaN(dayOf(post))) {
    throw new Error(`content/posts/${slug}.mdx needs a date, like date: "3 January 2027"`);
  }
  const slugger = new GithubSlugger();
  const text = readFileSync(path.join(folder, `${slug}.mdx`), "utf8").replace(/^(`{3,})[^`\n]*\n[\s\S]*?^\1$/gm, "");
  const headings = [...text.matchAll(/^## (.+)$/gm)].map(([, title]) => ({ title, id: slugger.slug(title) }));
  return { slug, Body, post, headings };
}

/** Only the words of a post, for searching. */
const wordsOf = (slug: string) =>
  readFileSync(path.join(folder, `${slug}.mdx`), "utf8")
    .replace(/^export const post = \{[\s\S]*?^\};$/m, "")
    .replace(/^(import|export) .*$/gm, "")
    .replace(/<\/?[A-Za-z][^>]*>/g, " ")
    .replace(/[`*_#>|[\]{}()]+/g, " ")
    .replace(/’/g, "'")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();

/** Every post, newest first. Drafts come before the rest. */
export async function listPosts(): Promise<Listed[]> {
  const posts = await Promise.all(slugs().map(async (slug) => ({ slug, post: (await getPost(slug)).post, text: wordsOf(slug) })));
  const order = ({ post }: Listed) => dayOf(post) || Infinity;
  return posts.sort((a, b) => (order(a) === order(b) ? a.slug.localeCompare(b.slug) : order(b) - order(a)));
}

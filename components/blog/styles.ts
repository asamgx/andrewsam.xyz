/** The three looks a post can have. A post picks one with `style` at the top of its file. */
export const styles = { quiet: "Quiet", margins: "Margin notes", loud: "Loud" } as const;

export type PostStyle = keyof typeof styles;

export type Post = {
  title: string;
  summary: string;
  style: PostStyle;
  /** Shown as written, like "3 January 2027". A post needs one once it is no longer a draft. */
  date?: string;
  /** What it is about, like ["mac", "networks"]. Readers can filter by these. */
  tags?: string[];
  /** Picture for the Loud opening, from /public. */
  cover?: string;
  draft?: boolean;
};

/** What the blog page, the quick menu and the homepage know about a post. */
export type Listed = { slug: string; post: Post; text: string };

const plain = (s: string) => s.replaceAll("’", "'").toLowerCase();

/** Lower is better, null means no match. Every word has to appear somewhere. */
export function match({ post, text }: Listed, search: string) {
  const words = plain(search).split(/\s+/).filter(Boolean);
  const title = plain(post.title);
  const about = plain(`${title} ${post.summary} ${post.tags?.join(" ") ?? ""}`);
  if (words.every((w) => title.includes(w))) return 1;
  if (words.every((w) => about.includes(w))) return 2;
  return words.every((w) => about.includes(w) || text.includes(w)) ? 3 : null;
}

import { dayOf, listPosts } from "@/components/blog/posts";
import { me } from "@/content/me";

const safe = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

/** The RSS feed, at the same address as on the previous site. */
export async function GET() {
  const items = (await listPosts()).map(({ slug, post }) => {
    const url = `${me.url}/blog/${slug}`;
    return `<item>
<title>${safe(post.title)}</title>
<link>${url}</link>
<guid>${url}</guid>
<description>${safe(post.summary)}</description>
${post.date ? `<pubDate>${new Date(dayOf(post)).toUTCString()}</pubDate>\n` : ""}${(post.tags ?? []).map((t) => `<category>${safe(t)}</category>\n`).join("")}</item>`;
  });
  const feed = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
<title>${safe(me.name)}</title>
<link>${me.url}/blog</link>
<description>${safe(me.description)}</description>
<language>en</language>
<atom:link href="${me.url}/feed.xml" rel="self" type="application/rss+xml"/>
${items.join("\n")}
</channel>
</rss>
`;
  return new Response(feed, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}

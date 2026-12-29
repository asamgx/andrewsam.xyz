import type { MetadataRoute } from "next";
import { dayOf, listPosts } from "@/components/blog/posts";
import { me } from "@/content/me";
import { projects } from "@/content/projects";
import { settings } from "@/content/settings";
import { pageOf } from "@/lib/projects";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await listPosts();
  const pages = ["/", "/resume", ...(settings.unwrapped === "off" ? [] : ["/unwrapped"]), ...projects.filter((p) => p.page).map((p) => pageOf(p.id)), ...(posts.length ? ["/blog"] : [])];
  return [
    ...pages.map((page) => ({ url: new URL(page, me.url).href })),
    ...posts.map(({ slug, post }) => ({ url: `${me.url}/blog/${slug}`, ...(post.date && { lastModified: new Date(dayOf(post)) }) })),
  ];
}

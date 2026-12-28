import type { MetadataRoute } from "next";
import { slugs } from "@/components/blog/slugs";
import { me } from "@/content/me";
import { projects } from "@/content/projects";
import { pageOf } from "@/lib/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = slugs();
  const pages = ["/", "/resume", "/unwrapped", ...projects.filter((p) => p.page).map((p) => pageOf(p.id)), ...(posts.length ? ["/blog"] : []), ...posts.map((p) => `/blog/${p}`)];
  return pages.map((page) => ({ url: new URL(page, me.url).href }));
}

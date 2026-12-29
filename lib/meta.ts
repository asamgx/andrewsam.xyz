import type { Metadata } from "next";
import { slugs } from "@/components/blog/slugs";
import { me } from "@/content/me";

type About = { title?: string; description: string; path: string; article?: { date?: string; tags?: string[] } };

/** What search engines and link previews read. The preview picture comes from the opengraph-image file next to each page. */
export function meta({ title, description, path, article }: About): Metadata {
  const full = title ?? me.headline;
  return {
    title: title ?? { absolute: me.headline },
    description,
    alternates: { canonical: path, ...(slugs().length > 0 && { types: { "application/rss+xml": "/feed.xml" } }) },
    openGraph: {
      title: full, description, url: path, siteName: me.name, locale: "en_US",
      ...(article ? { type: "article", publishedTime: article.date, authors: [me.url], tags: article.tags } : { type: "website" }),
    },
    twitter: { card: "summary_large_image", title: full, description },
  };
}

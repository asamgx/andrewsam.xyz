import createMDX from "@next/mdx";
import type { NextConfig } from "next";
import { createCssVariablesTheme } from "shiki";
import { slugs } from "./components/blog/slugs";
import { projects } from "./content/projects";

// Addresses that do not exist get a real 404, instead of a page that says so with a 200.
const missing = (folder: string, ids: string[]) => ({
  source: `/${folder}/:id(${ids.length ? `(?!(?:${ids.join("|")})$)` : ""}[^/]+)`,
  destination: "/not-here",
});

const nextConfig: NextConfig = {
  pageExtensions: ["ts", "tsx", "mdx"],
  devIndicators: false,
  // Used for "now" on the resume timeline.
  env: { BUILD_MONTH: new Date().toISOString().slice(0, 7) },
  cacheComponents: true,
  partialPrefetching: true,
  // Addresses of the previous site.
  async redirects() {
    return [
      { source: "/about", destination: "/", permanent: true },
      { source: "/bits", destination: "/", permanent: true },
      { source: "/auth/:path*", destination: "/", permanent: true },
      { source: "/x/:path*", destination: "/", permanent: true },
      { source: "/projects", destination: "/#projects", permanent: false },
      { source: "/tags/:tag", destination: "/blog?tag=:tag", permanent: false },
      { source: "/tags", destination: "/blog", permanent: false },
      { source: "/blog/page/:page", destination: "/blog", permanent: false },
    ];
  },
  async rewrites() {
    if (process.env.NODE_ENV !== "production") return [];
    return {
      beforeFiles: [missing("blog", slugs()), missing("projects", projects.filter((p) => p.page).map((p) => p.id))],
      afterFiles: [],
      fallback: [],
    };
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

// Turbopack needs plugins as strings, not imported functions.
const withMDX = createMDX({
  options: {
    // Math needs two dollar signs, so a price like $5 stays a price.
    remarkPlugins: ["remark-gfm", ["remark-math", { singleDollarTextMath: false }]],
    rehypePlugins: [
      "rehype-slug",
      "rehype-katex",
      // Code colors are the --code- variables in app/palettes.css.
      ["rehype-pretty-code", { theme: createCssVariablesTheme({ name: "site", variablePrefix: "--code-" }), keepBackground: false, defaultLang: { block: "plaintext" } }],
    ],
  },
});

export default withMDX(nextConfig);

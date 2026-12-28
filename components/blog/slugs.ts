import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

export const folder = path.join(process.cwd(), "content/posts");

/** Every post is one .mdx file in content/posts, and the file name is its address. Drafts only show while developing. */
export const slugs = () =>
  readdirSync(folder)
    .filter((f) => f.endsWith(".mdx"))
    .filter((f) => process.env.NODE_ENV !== "production" || !/^\s*draft:\s*true/m.test(readFileSync(path.join(folder, f), "utf8")))
    .map((f) => f.slice(0, -4));

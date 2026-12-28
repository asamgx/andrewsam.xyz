import type { MDXComponents } from "mdx/types";
import { Note } from "@/components/blog/note";
import { Suspects } from "@/components/blog/suspects";

// Components available in every MDX file without importing them.
const components: MDXComponents = { Note, Suspects };

export function useMDXComponents(): MDXComponents {
  return components;
}

import type { MDXComponents } from "mdx/types";

// Components available in every MDX file without importing them.
const components: MDXComponents = {};

export function useMDXComponents(): MDXComponents {
  return components;
}

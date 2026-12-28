import { slugs } from "@/components/blog/slugs";
import { NavView } from "./view";

/** The site menu, the same on every page. The blog joins it once it has a post. */
export function Nav() {
  return <NavView blog={slugs().length > 0} />;
}

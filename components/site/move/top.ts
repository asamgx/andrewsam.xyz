/** A link to the page you are already on goes back to its top. Next.js leaves you where you are. */
export function toTop(href: string) {
  if (location.pathname === href) scrollTo(0, 0);
}

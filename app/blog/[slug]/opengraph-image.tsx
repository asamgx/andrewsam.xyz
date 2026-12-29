import { getPost } from "@/components/blog/posts";
import { slugs } from "@/components/blog/slugs";
import { me } from "@/content/me";
import { card, size } from "@/lib/card";
import { colors } from "@/lib/colors";

export { size };
export const alt = "Blog post";
export const contentType = "image/png";

// Drawn once, while building.
export const generateStaticParams = () => (slugs().length ? slugs() : ["none"]).map((slug) => ({ slug }));

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = colors();
  if (!slugs().includes(slug)) return card({ title: me.name, back: c("hero"), ink: c("name") });
  const { post } = await getPost(slug);
  const [back, ink] = { quiet: [c("sheet"), c("ink")], margins: [c("block"), c("on-block")], loud: [c("hero"), c("name")] }[post.style];
  return card({ title: post.title, line: post.summary, back, ink, pigeon: post.cover?.endsWith("/pigeon.png") });
}

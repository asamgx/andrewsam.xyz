import { listPosts } from "@/components/blog/posts";
import { me } from "@/content/me";
import { projects } from "@/content/projects";
import { settings } from "@/content/settings";
import { resume } from "@/content/work";
import { linkOf } from "@/lib/projects";
import { education, jobs } from "@/lib/work";

const full = (href: string) => new URL(href, me.url).href;

/** The whole site as plain text, for AI assistants. See llmstxt.org. Everything comes from content/. */
export async function GET() {
  const posts = await listPosts();
  const text = `# ${me.name}

> ${me.description}

${me.intro}

- Website: ${me.url}
- Email: ${me.email}
- GitHub: ${me.github}
- LinkedIn: ${me.linkedin}
- Languages: ${resume.spoken}

## Pages

- [Home](${me.url}): projects, work and activity
- [Resume](${me.url}/resume): work experience, education and skills${settings.unwrapped === "off" ? "" : `
- [Unwrapped](${me.url}/unwrapped): a year of coding, as ${settings.unwrapped === "pack" ? "a pack of cards" : "a story"}`}

## Projects

${projects.map((p) => `- [${p.name}](${full(linkOf(p))}): ${(p.page?.about ?? p.line).replace(/[^.?!]$/, "$&.")}${p.code ? ` Source code: ${p.code}` : ""}`).join("\n")}

## Work experience

${jobs.map((j) => `### ${j.role}, ${j.place} (${j.years})\n\n${j.points.map((x) => `- ${x}`).join("\n")}\n- Tools: ${j.tools}`).join("\n\n")}

## Education

${education.role}, ${education.place} (${education.years})

## Skills

${resume.skills.map((s) => `- ${s.name}: ${s.list}`).join("\n")}
${posts.length ? `\n## Writing\n\n${posts.map(({ slug, post }) => `- [${post.title}](${me.url}/blog/${slug}): ${post.summary}`).join("\n")}\n` : ""}`;
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}

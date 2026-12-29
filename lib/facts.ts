import { dayOf } from "@/components/blog/posts";
import type { Post } from "@/components/blog/styles";
import { me } from "@/content/me";
import type { Project } from "@/content/types";
import { companies, resume, school } from "@/content/work";
import { pageOf } from "@/lib/projects";

// The same facts as on the pages, in the schema.org words that search engines and AI assistants understand.
const person = `${me.url}/#andrew`;
const site = `${me.url}/#site`;
const job = companies.flatMap((c) => c.jobs.map((j) => ({ ...j, company: c.name }))).find((j) => !j.to);

const Person = {
  "@type": "Person", "@id": person, name: me.name, url: me.url, description: me.description, email: `mailto:${me.email}`,
  ...(job && { jobTitle: job.role, worksFor: { "@type": "Organization", name: job.company } }),
  alumniOf: { "@type": "CollegeOrUniversity", name: school.place },
  knowsAbout: resume.skills.flatMap((s) => s.list.split(", ")),
  sameAs: [me.github, me.linkedin],
};
const WebSite = { "@type": "WebSite", "@id": site, name: me.name, url: me.url, description: me.description, inLanguage: "en", publisher: { "@id": person } };

const crumbs = (...path: [name: string, url: string][]) => ({
  "@type": "BreadcrumbList",
  itemListElement: [[me.name, "/"] as const, ...path].map(([name, url], i) => ({ "@type": "ListItem", position: i + 1, name, item: new URL(url, me.url).href })),
});

export const homeFacts = [WebSite, { "@type": "ProfilePage", url: me.url, name: me.headline, isPartOf: { "@id": site }, mainEntity: Person }];
export const resumeFacts = [{ "@type": "ProfilePage", url: `${me.url}/resume`, name: `Resume of ${me.name}`, isPartOf: { "@id": site }, mainEntity: Person }, crumbs(["Resume", "/resume"])];

export function projectFacts(p: Project) {
  const url = me.url + pageOf(p.id);
  const app = p.page?.app;
  return [
    {
      "@type": app ? "SoftwareApplication" : "CreativeWork", name: p.name, url, description: p.page?.about ?? p.line, author: Person,
      ...(p.code && { sameAs: p.code }), ...(p.page?.screen && { image: me.url + p.page.screen.image.src }),
      ...(app && { applicationCategory: app.category, operatingSystem: app.system, ...(app.free && { offers: { "@type": "Offer", price: 0, priceCurrency: "USD" } }) }),
    },
    crumbs(["Projects", "/#projects"], [p.name, pageOf(p.id)]),
  ];
}

export function postFacts(slug: string, post: Post) {
  const url = `${me.url}/blog/${slug}`;
  const date = post.date && new Date(dayOf(post)).toISOString().slice(0, 10);
  return [
    { "@type": "BlogPosting", headline: post.title, description: post.summary, url, mainEntityOfPage: url, image: `${url}/opengraph-image`, author: Person, publisher: { "@id": person }, inLanguage: "en", ...(date && { datePublished: date }), ...(post.tags && { keywords: post.tags.join(", ") }) },
    crumbs(["Writing", "/blog"], [post.title, `/blog/${slug}`]),
  ];
}

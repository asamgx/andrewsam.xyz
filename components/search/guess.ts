import { listPosts } from "@/components/blog/posts";
import { places } from "@/components/site/menu/places";
import { projects } from "@/content/projects";
import { decide, type Trouble } from "@/lib/decide";

/** Below this it is not sure enough to show. In a test of 44 phrases, half got 37 of 38 real ones right and showed nothing wrong. */
const sure = 0.5;
export type Guess = { place: string } | { post: string };
export type Answer = Trouble & { guess?: Guess | null };

/** Everything it can choose from. The descriptions say more than the menu does, because that is all it knows. */
async function options(postsOnly: boolean) {
  const more: Record<string, string> = {
    Home: "The front page of the site.",
    Projects: "The list of all of Andrew's projects, apps and open source tools.",
    Resume: "Andrew's work experience, jobs, education, skills and CV as a PDF.",
    Writing: "The blog, with every post.",
    Unwrapped: "Andrew's year in coding statistics, played as a story.",
    Lights: "Switch the site between light and dark mode.",
    Repaint: "Change the colors of the site.",
    "Copy email": "Contact Andrew: copy the email address, to hire, say hi or ask a question.",
    GitHub: "Andrew's GitHub profile and source code.",
    LinkedIn: "Andrew's LinkedIn profile.",
  };
  const posts = await listPosts();
  const all: { guess: Guess; text: string }[] = [
    ...(postsOnly ? [] : places.filter((p) => p.name !== "Writing" || posts.length).map((p) => {
      const points = projects.find((x) => x.name === p.name)?.page?.points.map((x) => x.text).join(" ") ?? "";
      return { guess: { place: p.name }, text: more[p.name] ?? `Project: ${p.name}. ${p.hint}. ${points}` };
    })),
    ...posts.map(({ slug, post }) => ({ guess: { post: slug }, text: `Blog post: ${post.title}. ${post.summary} ${post.tags?.length ? `About ${post.tags.join(", ")}.` : ""}` })),
  ];
  return new Map(all.map((o, i) => [`o${i}`, o]));
}

/** No guess means no good guess, for whatever reason. Normal search never depends on this. */
export async function guess(text: string, postsOnly: boolean): Promise<Answer> {
  const list = await options(postsOnly);
  const { picks, ...trouble } = await decide(`A visitor to Andrew's personal website typed: ${JSON.stringify(text)}`, {
    where: {
      type: "choice",
      instructions: "Where on the website does the visitor want to go? Choose none if nothing on the list is clearly about what they typed.",
      criteria: { none: "Nothing on this website is about that.", ...Object.fromEntries([...list].map(([id, o]) => [id, o.text])) },
    },
  });
  const where = picks?.where;
  return { ...trouble, guess: (where && where.sure >= sure && list.get(where.choice)?.guess) || null };
}

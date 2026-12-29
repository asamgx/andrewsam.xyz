import { listPosts } from "@/components/blog/posts";
import { places } from "@/components/site/menu/places";
import { projects } from "@/content/projects";

/** The model that guesses, on OpenRouter. It only picks from a list, it never writes anything. */
const model = "typesafe/jev-1.16";
/** Longest wait, in milliseconds. */
const patience = 1000;
/** Below this it is not sure enough to show. In a test of 44 phrases, half got 37 of 38 real ones right and showed nothing wrong. */
const sure = 0.5;
/** How long to stop asking after running out of credit or a failure. */
const rest = { credit: 60 * 60_000, trouble: 60_000 };

export type Guess = { place: string } | { post: string };
/** `off`: stop asking. `missed`: there was no answer this time, so it is worth asking again. */
export type Answer = { guess: Guess | null; off?: boolean; missed?: boolean };

let restUntil = 0;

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

/** Null means no good guess, for whatever reason. Normal search never depends on this. */
export async function guess(text: string, postsOnly: boolean): Promise<Answer> {
  const key = process.env.OPENROUTER_API_KEY;
  if (!key || Date.now() < restUntil) return { guess: null, off: true };
  const list = await options(postsOnly);
  try {
    const answer = await fetch("https://openrouter.ai/api/v1/decisions", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      signal: AbortSignal.timeout(patience),
      body: JSON.stringify({
        model,
        state: `A visitor to Andrew's personal website typed: ${JSON.stringify(text)}`,
        questions: {
          where: {
            type: "choice",
            instructions: "Where on the website does the visitor want to go? Choose none if nothing on the list is clearly about what they typed.",
            criteria: { none: "Nothing on this website is about that.", ...Object.fromEntries([...list].map(([id, o]) => [id, o.text])) },
          },
        },
      }),
    });
    if (!answer.ok) {
      const noCredit = [401, 402, 403].includes(answer.status);
      restUntil = Date.now() + (noCredit ? rest.credit : rest.trouble);
      console.error(`Smart search is resting: OpenRouter answered ${answer.status}`);
      return { guess: null, off: true };
    }
    const where = (await answer.json())?.answers?.where;
    const chosen = where?.type === "choice" && where.probabilities?.[where.choice] >= sure ? list.get(where.choice) : undefined;
    return { guess: chosen?.guess ?? null };
  } catch (error) {
    // Too slow, or no connection. The next try may be luckier.
    console.warn(`Smart search got no answer: ${error instanceof Error ? error.name : "unknown"}`);
    return { guess: null, missed: true };
  }
}

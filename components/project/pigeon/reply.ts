import { projects } from "@/content/projects";
import type { Verdict } from "@/content/types";
import { decide, type Trouble } from "@/lib/decide";

/** A number is a reply: first the questions with a button, then `more`. `lean` runs from 0, innocent, to 1, guilty. */
export type Said = Trouble & { answer?: number; verdict?: Verdict; lean?: number; person?: boolean };

/** Below this it is not sure enough, and the pigeon knows nothing. */
const sure = 0.45;

export async function reply(text: string): Promise<Said> {
  const chat = projects.find((p) => p.toy === "pigeon")?.page?.chat;
  if (!chat?.talk) return {};
  const replies = [...chat.questions, ...chat.talk.more];
  const { picks, ...trouble } = await decide(
    `Snitchy is a free Mac tool that shows which apps use the network. Its mascot is a pigeon detective. A visitor told the pigeon: ${JSON.stringify(text)}`,
    {
      reply: {
        type: "choice",
        instructions: "What should the pigeon do? Pick a question only if the visitor is asking that. Pick judge when they name something, ask about one particular thing, or make an excuse.",
        criteria: {
          none: "Something else: an unrelated question or request, or text that means nothing.",
          person: "They name a person, or ask about a real person or a group of people.",
          judge: "They name an app, website, company, device, animal or thing for the pigeon to judge, or confess, or make an excuse.",
          ...Object.fromEntries(replies.map((r, i) => [`a${i}`, `They ask: ${r.q}`])),
        },
      },
      verdict: {
        type: "choice",
        instructions: "This is a joke detective game. How guilty does it sound?",
        criteria: {
          innocent: "Harmless, simple, honest or boring.",
          suspicious: "A bit odd, nosy or not the whole story.",
          guilty: "Obviously up to something, greedy with data, or a terrible excuse.",
        },
      },
    },
  );
  const { reply: said, verdict } = picks ?? {};
  if (!said || said.sure < sure) return trouble;
  if (said.choice === "person") return { person: true };
  if (said.choice === "judge" && verdict) {
    const kind = verdict.choice as Verdict;
    const { innocent = 0, guilty = 0 } = verdict.all;
    // The needle stays in the color of the verdict, and goes further the surer it is.
    return { verdict: kind, lean: { innocent: 0.28 * (1 - innocent), suspicious: 0.5 + (guilty - innocent) * 0.14, guilty: 0.72 + 0.28 * guilty }[kind] };
  }
  const answer = Number(said.choice.match(/^a(\d+)$/)?.[1] ?? NaN);
  return Number.isInteger(answer) ? { answer } : trouble;
}

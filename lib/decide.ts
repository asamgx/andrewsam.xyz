import { settings } from "@/content/settings";

/** The model that decides, on OpenRouter. It only picks from a list, it never writes anything. */
const model = "typesafe/jev-1.16";
/** Longest wait, in milliseconds. */
const patience = 1000;
/** How long to stop asking after running out of credit or a failure. */
const rest = { credit: 60 * 60_000, trouble: 60_000 };

export type Question = { type: "choice"; instructions: string; criteria: Record<string, string> };
/** `sure` runs from 0 to 1. `all` has the same for every option. */
export type Pick = { choice: string; sure: number; all: Record<string, number> };
/** `off`: stop asking. `missed`: there was no answer this time, so it is worth asking again. */
export type Trouble = { off?: boolean; missed?: boolean };

let restUntil = 0;

/** Asks one or more questions about `state`. Nothing on the site may depend on getting an answer. */
export async function decide<Q extends string>(state: string, questions: Record<Q, Question>): Promise<Trouble & { picks?: Partial<Record<Q, Pick>> }> {
  const key = process.env.OPENROUTER_API_KEY;
  if (!settings.ai || !key || Date.now() < restUntil) return { off: true };
  try {
    const answer = await fetch("https://openrouter.ai/api/v1/decisions", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      signal: AbortSignal.timeout(patience),
      body: JSON.stringify({ model, state, questions }),
    });
    if (!answer.ok) {
      const noCredit = [401, 402, 403].includes(answer.status);
      restUntil = Date.now() + (noCredit ? rest.credit : rest.trouble);
      console.error(`Smart search is resting: OpenRouter answered ${answer.status}`);
      return { off: true };
    }
    const { answers = {} } = await answer.json();
    const picks: Partial<Record<Q, Pick>> = {};
    for (const q of Object.keys(questions) as Q[]) {
      const a = answers[q];
      if (a?.type === "choice" && a.probabilities) picks[q] = { choice: a.choice, sure: a.probabilities[a.choice] ?? 0, all: a.probabilities };
    }
    return { picks };
  } catch (error) {
    // Too slow, or no connection. The next try may be luckier.
    console.warn(`Smart search got no answer: ${error instanceof Error ? error.name : "unknown"}`);
    return { missed: true };
  }
}

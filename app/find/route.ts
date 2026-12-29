import { guess } from "@/components/search/guess";
import { typed } from "@/lib/typed";

/** Guesses what a visitor means when normal search finds nothing. */
export async function POST(request: Request) {
  const asked = await typed(request, 3);
  return asked instanceof Response ? asked : Response.json(await guess(asked.text, asked.body.postsOnly === true));
}

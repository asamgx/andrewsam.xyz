import { reply } from "@/components/project/pigeon/reply";
import { typed } from "@/lib/typed";

/** Picks what the pigeon says back. */
export async function POST(request: Request) {
  const asked = await typed(request, 2);
  return asked instanceof Response ? asked : Response.json(await reply(asked.text));
}

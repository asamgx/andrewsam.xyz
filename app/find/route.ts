import { guess } from "@/components/search/guess";

// Searches one visitor can send in a minute. Counted per server, so it is a brake and not a wall:
// the limit on the OpenRouter key is what caps the cost.
// Someone typing with pauses sends one every few seconds, and each costs about $0.00002.
const most = 60;
const seen = new Map<string, number[]>();

function tooMany(who: string) {
  const now = Date.now();
  if (seen.size > 5000) seen.clear();
  const recent = (seen.get(who) ?? []).filter((t) => t > now - 60_000);
  recent.push(now);
  seen.set(who, recent.slice(-most - 1));
  return recent.length > most;
}

/** Guesses what a visitor means when normal search finds nothing. */
export async function POST(request: Request) {
  if (request.headers.get("sec-fetch-site") !== "same-origin") return new Response(null, { status: 403 });
  const body = await request.json().catch(() => null);
  const text = typeof body?.text === "string" ? body.text.trim() : "";
  if (text.length < 3 || text.length > 160) return Response.json({ guess: null });
  if (tooMany(request.headers.get("x-forwarded-for")?.split(",")[0] ?? "someone")) {
    console.warn("Smart search skipped: too many searches from one visitor");
    return Response.json({ guess: null, missed: true });
  }
  return Response.json(await guess(text, body.postsOnly === true));
}

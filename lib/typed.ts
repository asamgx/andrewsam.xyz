// Questions one visitor can send in a minute. Counted per server, so it is a brake and not a wall:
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

type Body = Record<string, unknown>;

/** What a visitor typed, for the addresses that ask the model. Gives a finished answer instead when it should not be asked. */
export async function typed(request: Request, shortest: number): Promise<{ text: string; body: Body } | Response> {
  if (request.headers.get("sec-fetch-site") !== "same-origin") return new Response(null, { status: 403 });
  const body: Body | null = await request.json().catch(() => null);
  const text = typeof body?.text === "string" ? body.text.trim() : "";
  if (!body || text.length < shortest || text.length > 160) return Response.json({});
  if (tooMany(request.headers.get("x-forwarded-for")?.split(",")[0] ?? "someone")) {
    console.warn("Smart search skipped: too many searches from one visitor");
    return Response.json({ missed: true });
  }
  return { text, body };
}

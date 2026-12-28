export type Bucket = { tokens: number; last: number };

/** The token bucket from the sample post. Times are in milliseconds, `rate` is tokens per second. */
export function take(bucket: Bucket, now: number, capacity: number, rate: number) {
  const tokens = Math.min(capacity, bucket.tokens + ((now - bucket.last) / 1000) * rate);
  const ok = tokens >= 1;
  return { ok, bucket: { tokens: ok ? tokens - 1 : tokens, last: now } };
}

const limit = 10;
// Ten requests just before the clock reaches one second, and ten just after.
const requests = [...Array(20).keys()].map((i) => 900 + i * 10);

/** Runs the same traffic through three limiters, and says which requests each one let through. */
function run() {
  const fixed: number[] = [];
  const log: number[] = [];
  const token: number[] = [];
  let bucket: Bucket = { tokens: limit, last: 0 };
  for (const now of requests) {
    if (fixed.filter((t) => Math.floor(t / 1000) === Math.floor(now / 1000)).length < limit) fixed.push(now);
    if (log.filter((t) => t > now - 1000).length < limit) log.push(now);
    const next = take(bucket, now, limit, limit);
    bucket = next.bucket;
    if (next.ok) token.push(now);
  }
  return { fixed, token, log };
}

const passed = run();
const times = [...Array(26).keys()].map((i) => i * 100);
const lastSecond = (allowed: number[]) => times.map((now) => allowed.filter((t) => t <= now && t > now - 1000).length);

export const burst = {
  sent: requests.length,
  passed: { fixed: passed.fixed.length, token: passed.token.length, log: passed.log.length },
  labels: times.map((t) => `${(t / 1000).toFixed(1)} s`),
  series: [
    { name: "Fixed window", values: lastSecond(passed.fixed) },
    { name: "Token bucket", values: lastSecond(passed.token) },
    { name: "Sliding log", values: lastSecond(passed.log) },
  ],
};

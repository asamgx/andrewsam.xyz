// Collects Andrew's GitHub numbers. Run it with `npm run numbers`; .github/workflows/numbers.yml runs it on a schedule.
//
// content/years.json     one entry per calendar year, for Unwrapped. A year ends at midnight in Cairo on New Year's Eve,
//                        is checked once more a day later, and never changes again.
// content/activity.json  the last 12 months, day by day, for the homepage.
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";

const user = "asamgx", zone = "Africa/Cairo", site = "andrewsam.xyz";
const file = (name) => new URL(`../content/${name}.json`, import.meta.url);
const token = process.env.GITHUB_TOKEN || execFileSync("gh", ["auth", "token", "--user", user], { encoding: "utf8" }).trim();
// NOW is only for trying out what happens at New Year.
const now = process.env.NOW ? new Date(process.env.NOW) : new Date();
const yearIn = (date) => +new Intl.DateTimeFormat("en", { timeZone: zone, year: "numeric" }).format(date);
const sum = (list) => list.reduce((a, b) => a + b, 0);

async function ask(query, variables) {
  const answer = await fetch("https://api.github.com/graphql", { method: "POST", headers: { authorization: `bearer ${token}`, "user-agent": "numbers-script" }, body: JSON.stringify({ query, variables }), signal: AbortSignal.timeout(20000) });
  const body = await answer.json();
  if (!answer.ok || body.errors) throw new Error(`GitHub said no: ${answer.status} ${JSON.stringify(body.errors ?? body.message)}`);
  return body.data;
}

const calendar = "contributionCalendar { totalContributions weeks { contributionDays { date contributionCount } } }";
const daysOf = (c) => c.contributionCalendar.weeks.flatMap((w) => w.contributionDays);

async function collect(year) {
  const from = `${year}-01-01T00:00:00Z`, to = `${year}-12-31T23:59:59Z`;
  const { user: me } = await ask(`query($user: String!, $from: DateTime!, $to: DateTime!) { user(login: $user) { id
    contributionsCollection(from: $from, to: $to) { ${calendar} }
    repositories(first: 100, ownerAffiliations: OWNER, privacy: PUBLIC, isFork: false) { nodes { name stargazerCount primaryLanguage { name } } } } }`, { user, from, to });
  const days = daysOf(me.contributionsCollection).filter((d) => d.date.startsWith(`${year}-`));
  const counts = days.map((d) => d.contributionCount);

  const months = Array(12).fill(0), weekdays = Array(7).fill(0), hours = Array(24).fill(0);
  let streak = 0, run = 0;
  days.forEach((d, i) => {
    months[+d.date.slice(5, 7) - 1] += counts[i];
    weekdays[(new Date(`${d.date}T00:00:00Z`).getUTCDay() + 6) % 7] += counts[i]; // Monday first
    run = counts[i] ? run + 1 : 0;
    streak = Math.max(streak, run);
  });

  // Commits in public repos carry the time on Andrew's own clock. A day extra on both sides, then only those from this year.
  const since = `${year - 1}-12-31T00:00:00Z`, until = `${year + 1}-01-02T00:00:00Z`;
  const commits = {}, languages = {};
  await Promise.all(me.repositories.nodes.filter((r) => r.name !== user).map(async (repo) => {
    let after = null, n = 0;
    do {
      const { repository } = await ask(`query($user: String!, $repo: String!, $id: ID!, $since: GitTimestamp!, $until: GitTimestamp!, $after: String) { repository(owner: $user, name: $repo) {
        defaultBranchRef { target { ... on Commit { history(first: 100, since: $since, until: $until, after: $after, author: { id: $id }) { pageInfo { hasNextPage endCursor } nodes { author { date } } } } } } } }`, { user, repo: repo.name, id: me.id, since, until, after });
      const history = repository.defaultBranchRef?.target.history;
      for (const c of history?.nodes ?? []) if (c.author.date.startsWith(`${year}-`)) { n++; hours[+c.author.date.slice(11, 13)]++; }
      after = history?.pageInfo.hasNextPage ? history.pageInfo.endCursor : null;
    } while (after);
    if (!n) return;
    commits[repo.name] = n;
    if (repo.primaryLanguage) languages[repo.primaryLanguage.name] = (languages[repo.primaryLanguage.name] ?? 0) + n;
  }));
  const sorted = (o) => Object.fromEntries(Object.entries(o).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])));

  return {
    collected: now.toISOString(),
    closed: yearIn(now) > year,
    total: sum(counts), activeDays: counts.filter(Boolean).length, streak,
    stars: me.repositories.nodes.find((r) => r.name === site)?.stargazerCount ?? 0,
    months, weekdays, hours, commits: sorted(commits), languages: sorted(languages), days: counts,
  };
}

const years = JSON.parse(readFileSync(file("years"), "utf8"));
const current = yearIn(now);
// GitHub can be a little late, so last year is collected until a full day after it ended.
const settled = (year) => yearIn(new Date(Date.parse(years[year].collected) - 864e5)) > year;
const todo = [current, ...(years[current - 1] && !settled(current - 1) ? [current - 1] : [])];

for (const year of todo) {
  const before = years[year], next = await collect(year);
  // Better old numbers than broken ones.
  if (before && next.total < before.total * 0.9) throw new Error(`${year} fell from ${before.total} to ${next.total}. Nothing was saved.`);
  if (before?.closed) next.stars = before.stars; // Stars have no history, so keep the count from midnight.
  const same = before && JSON.stringify({ ...before, collected: 0 }) === JSON.stringify({ ...next, collected: 0 });
  if (!same || next.closed) years[year] = next;
  console.log(`${year}: ${next.total} contributions${next.closed ? ", closed" : ""}${same ? ", no change" : ""}`);
}

const { user: last } = await ask(`query($user: String!) { user(login: $user) { contributionsCollection { ${calendar} } } }`, { user });
const recent = daysOf(last.contributionsCollection);
if (recent.length < 360) throw new Error(`Only ${recent.length} days in the last year. Nothing was saved.`);

writeFileSync(file("years"), `${JSON.stringify(years, null, 1).replace(/\[[^[\]]*\]/g, (list) => list.replace(/\s+/g, " "))}\n`);
writeFileSync(file("activity"), `${JSON.stringify({ start: recent[0].date, counts: recent.map((d) => d.contributionCount) })}\n`);

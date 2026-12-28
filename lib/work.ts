import { companies, school } from "@/content/work";
import type { Month } from "@/content/types";

// Turns the dates in content/work.ts into text, order and positions on the timeline.
const names = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
// The month of the build, set in next.config.ts, so "now" keeps moving without anyone editing it.
const now = process.env.BUILD_MONTH as Month;

function parts(month: Month) {
  const [y, m] = month.split("-").map(Number);
  if (!y || !names[m - 1]) throw new Error(`content/work.ts: "${month}" is not a month. Write it like 2024-04`);
  return [y, m];
}
const text = (month: Month) => `${names[parts(month)[1] - 1]} ${parts(month)[0]}`;
const start = (month: Month) => parts(month)[0] + (parts(month)[1] - 1) / 12;
const end = (month: Month) => parts(month)[0] + parts(month)[1] / 12;

const dates = (from: Month, to?: Month) => ({ from: start(from), to: end(to ?? now), years: `${text(from)} to ${to ? text(to) : "now"}` });

/** Every job, newest first. */
export const jobs = companies
  .flatMap((c) => c.jobs.map((j) => ({
    title: j.role,
    role: j.team ? `${j.role}, ${j.team}` : j.role,
    place: j.place ?? c.name,
    points: j.points,
    tools: j.tools,
    ...dates(j.from, j.to),
  })))
  .sort((a, b) => b.from - a.from);

export const education = { title: school.short, role: school.role, place: school.place, points: school.points, tools: school.tools, ...dates(school.from, school.to) };

/** Oldest first, for the timeline. */
export const all = [education, ...jobs.toReversed()].sort((a, b) => a.from - b.from);

export const first = Math.floor(all[0].from);
export const span = Math.ceil(Math.max(...all.map((j) => j.to))) - first;

/** One line per company, for the homepage. */
export const summary = companies.filter((c) => c.home && c.jobs.length).map((c) => {
  const froms = c.jobs.map((j) => parts(j.from)[0]);
  const current = c.jobs.some((j) => !j.to);
  const until = current ? "now" : Math.max(...c.jobs.map((j) => parts(j.to ?? now)[0]));
  const since = Math.min(...froms);
  return { place: c.name, role: c.jobs[0].role, years: since === until ? `${since}` : `${since} to ${until}`, text: c.home };
});

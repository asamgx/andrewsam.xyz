// Works out the numbers for the site. Nothing here is written by hand: years.json comes from GitHub, with `npm run numbers`.
// Contributions: Andrew's public GitHub profile. Hours and projects: commits in public repos only.
import data from "./years.json";

type Year = (typeof data)["2026"];
const years = data as Record<string, Year>;
const list = Object.keys(years).map(Number).sort((a, b) => b - a);

/** The year Unwrapped is about: the last one that ended. The first year shows before it ends. */
export const year = list.find((y) => years[y].closed) ?? list[0];
const it = years[year];

const name = (i: number) => ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][i];
const weekday = (i: number) => ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"][i];

export const { total, hours, stars } = it;
export const months = it.months.map((n, i) => [name(i), n] as const);
export const weekdays = it.weekdays.map((n, i) => [weekday(i), n] as const);

// How a repo is called on the site, when that is not its own name.
const names: Record<string, string> = { storix: "Storix", snitchy: "Snitchy", simroll: "Simroll", brewsync: "BrewSync", "wtfsiw-cli": "wtfsiw" };
const commits = Object.entries(it.commits as Record<string, number>);
export const commitsIn = (project: string) => commits.find(([repo]) => (names[repo] ?? repo) === project)?.[1] ?? 0;

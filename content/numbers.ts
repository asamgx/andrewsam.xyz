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

export const { total, hours, activeDays, streak, stars } = it;
export const daysInYear = it.days.length;
export const months = it.months.map((n, i) => [name(i), n] as const);
export const weekdays = it.weekdays.map((n, i) => [weekday(i), n] as const);
/** Commits in public repos this year, by each repo's main language. */
export const languages = Object.entries(it.languages).slice(0, 5) as [string, number][];

// How each repo is called on the site, and where it leads.
type Place = { name: string } & ({ href: string; story?: undefined } | { story: "tools" | "snitchy" | "simroll" | "wtfsiw"; href?: undefined });
type Top = Place & { commits: number };
const repos: Record<string, Place> = {
  dotfiles: { name: "dotfiles", href: "https://github.com/asamgx/dotfiles" },
  storix: { name: "Storix", story: "tools" },
  snitchy: { name: "Snitchy", story: "snitchy" },
  simroll: { name: "Simroll", story: "simroll" },
  brewsync: { name: "BrewSync", story: "tools" },
  "wtfsiw-cli": { name: "wtfsiw", story: "wtfsiw" },
};
const ranked: Top[] = Object.entries(it.commits as Record<string, number>).map(([repo, commits]) => ({ ...(repos[repo] ?? { name: repo, href: `https://github.com/asamgx/${repo}` }), commits }));
export const top = ranked.slice(0, 5);
export const commitsIn = (project: string) => ranked.find((p) => p.name === project)?.commits ?? 0;
export const rankOf = (project: string) => ranked.findIndex((p) => p.name === project) + 1;

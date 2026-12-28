// Real numbers, collected 28 December 2026.
// Contributions: Andrew's public GitHub profile. Hours and projects: commits in public repos only.
export const total = 4139;
export const months = [
  ["Dec", 36], ["Jan", 149], ["Feb", 65], ["Mar", 73], ["Apr", 47], ["May", 40], ["Jun", 38],
  ["Jul", 21], ["Aug", 80], ["Sep", 214], ["Oct", 629], ["Nov", 1092], ["Dec", 1655],
] as const;
export const weekdays = [
  ["Monday", 507], ["Tuesday", 644], ["Wednesday", 956], ["Thursday", 791], ["Friday", 849], ["Saturday", 260], ["Sunday", 132],
] as const;
export const hours = [13, 10, 6, 9, 6, 9, 7, 5, 12, 7, 7, 9, 3, 3, 7, 11, 3, 2, 7, 9, 9, 10, 17, 15];
export const top = [
  { name: "dotfiles", commits: 79, href: "https://github.com/asamgx/dotfiles" },
  { name: "Storix", commits: 65, story: "tools" },
  { name: "Snitchy", commits: 18, story: "snitchy" },
  { name: "Simroll", commits: 17, story: "simroll" },
  { name: "BrewSync", commits: 7, story: "tools" },
];
// From the January 2025 resume. To be rewritten with current details.
export const eras = [
  { name: "Support", years: "2019 to 2022", place: "Vodafone UK", text: "Resolution manager for a team of 17. Learned what people sound like when software lets them down." },
  { name: "Product", years: "2022 to now", place: "Valsoft, Aspire Software", text: "Django product work and AI prototypes on DockMaster, plus a documentation chat and automatic first replies for support." },
  { name: "AI", years: "2023 to 2024", place: "FlairsTech", text: "Built Quality AI from the first commit. It scores support calls and cut review time by up to 80%." },
];

export const stories = [
  { id: "start", title: "Start", seconds: 0, bg: "--hero", ink: "--text" },
  { id: "year", title: "The year", seconds: 8, bg: "--pulse", ink: "--on-pulse" },
  { id: "day", title: "Guess the day", seconds: 0, bg: "--watch", ink: "--on-watch" },
  { id: "hour", title: "Peak hour", seconds: 8, bg: "--page", ink: "--ink" },
  { id: "top", title: "Top projects", seconds: 10, bg: "--disk", ink: "--on-disk" },
  { id: "simroll", title: "Simroll", seconds: 9, bg: "--photo", ink: "--on-photo" },
  { id: "snitchy", title: "Snitchy", seconds: 9, bg: "--snitchy", ink: "--on-snitchy" },
  { id: "wtfsiw", title: "wtfsiw", seconds: 9, bg: "--watch", ink: "--on-watch" },
  { id: "tools", title: "Storix and BrewSync", seconds: 10, bg: "--disk", ink: "--on-disk" },
  { id: "work", title: "Work eras", seconds: 12, bg: "--hero", ink: "--text" },
  { id: "you", title: "Your visit", seconds: 0, bg: "--pulse", ink: "--on-pulse" },
  { id: "hi", title: "Say hi", seconds: 0, bg: "--hero", ink: "--text" },
] as const;

export type Visit = { seconds: number; look?: string; film?: string; gossip: number; guess?: string };

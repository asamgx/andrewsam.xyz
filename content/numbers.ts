// Collected from GitHub, not written by hand. activity.json holds the daily counts for the homepage.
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

// Commits in public repos this year, by each repo's main language.
export const languages = [["Shell", 79], ["Go", 77], ["Rust", 18], ["Python", 17], ["TypeScript", 3]] as const;
export const streak = 13;
export const activeDays = 244;
export const stars = 73;

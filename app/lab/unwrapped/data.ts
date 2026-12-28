import type { View } from "./glow";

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

// Commits in public repos this year, by each repo's main language.
export const languages = [["Shell", 79], ["Go", 77], ["Rust", 18], ["Python", 17], ["TypeScript", 3]] as const;
export const streak = 13;
export const activeDays = 244;
// The next three come from the January 2025 resume and need a check.
export const built = [
  { name: "Quality AI", text: "Listens to support calls, scores them, and cut review time by up to 80%." },
  { name: "FlowPandas", text: "Ask your reports a question, get an answer with charts." },
  { name: "Support Helper", text: "Reads new tickets and suggests a fix before a person opens them." },
  { name: "DocChat", text: "A chat that has read all the documentation, so you don't have to." },
  { name: "Backlog Classifier", text: "Sorts a messy backlog into groups and names them." },
  { name: "Tendering App", text: "Runs tenders between clients, contractors and suppliers." },
];
export const courses = ["CCNA", "Udacity, data analysis", "Udacity, web development", "ALX, data science", "McKinsey Forward"];

type Item = { id: string; title: string; group: string; from: string; what: string; seconds: number; bg: string; ink: string; glow: View };
const base = { bg: "--hero", ink: "--text" };

/** Everything that can be in the show, in playing order. */
export const stories = [
  { id: "start", title: "Start", group: "You", from: "First version", what: "The cover, with your pyramid as a contour map", seconds: 0, ...base, glow: [1, 0.76, 0.56, 1.1, 1, -0.8] },
  { id: "hello", title: "Hello", group: "You", from: "Old site", what: "Who you are, in two sentences", seconds: 9, ...base, glow: [6, 0.8, 0.45, 1.1, 1, 1] },
  { id: "year", title: "The year", group: "Your numbers", from: "First version", what: "4,139 contributions, month by month", seconds: 9, bg: "--pulse", ink: "--on-pulse", glow: [2, 0.5, 0.5, 1, 1, 0] },
  { id: "day", title: "Guess the day", group: "Your numbers", from: "First version", what: "Visitors guess your busiest weekday", seconds: 0, bg: "--watch", ink: "--on-watch", glow: [5, 0.2, 0.4, 1, 0.5, 0] },
  { id: "hour", title: "Peak hour", group: "Your numbers", from: "First version", what: "10 pm, as a 24-hour clock", seconds: 8, bg: "--plain", ink: "--ink", glow: [3, 0.735, 0.5, 1, 1, 0.1] },
  { id: "streak", title: "Streak", group: "Your numbers", from: "New", what: "244 days with code, 13 of them in a row", seconds: 8, ...base, glow: [4, 0.74, 0.45, 1, 1, 0.8] },
  { id: "languages", title: "Top languages", group: "Your numbers", from: "New", what: "What you wrote this year, plus what you use at work", seconds: 10, bg: "--disk", ink: "--on-disk", glow: [0, 0.8, 0.5, 1, 1, 0.8] },
  { id: "stars", title: "Most starred", group: "Your numbers", from: "New", what: "73 stars for the website you're replacing", seconds: 8, bg: "--watch", ink: "--on-watch", glow: [6, 0.8, 0.3, 1.5, 1, 0.9] },
  { id: "top", title: "Top projects", group: "Your projects", from: "First version", what: "Your top five, ranked by commits", seconds: 10, bg: "--disk", ink: "--on-disk", glow: [5, 0.8, 0.5, 1.1, 0.62, 0.4] },
  { id: "simroll", title: "Simroll", group: "Your projects", from: "First version", what: "One photo, six film looks", seconds: 9, bg: "--photo", ink: "--on-photo", glow: [0, 0.5, 0.5, 1, 0.5, 0] },
  { id: "snitchy", title: "Snitchy", group: "Your projects", from: "First version", what: "The pigeon and its gossip", seconds: 9, bg: "--snitchy", ink: "--on-snitchy", glow: [4, 0.78, 0.36, 1.25, 1, 0.6] },
  { id: "wtfsiw", title: "wtfsiw", group: "Your projects", from: "First version", what: "Pick a mood, get a film", seconds: 9, bg: "--watch", ink: "--on-watch", glow: [5, 0.6, 0.8, 0.9, 0.62, 0] },
  { id: "tools", title: "Storix and BrewSync", group: "Your projects", from: "First version", what: "Disk space, and the same apps on every Mac", seconds: 10, bg: "--disk", ink: "--on-disk", glow: [0, 0.5, 0.5, 1.3, 0.5, 0] },
  { id: "voice", title: "Voice Assistant", group: "Your projects", from: "Old site", what: "Books a private cinema over a voice call", seconds: 8, bg: "--pulse", ink: "--on-pulse", glow: [7, 0.5, 0.5, 1, 1, 0] },
  { id: "work", title: "Work eras", group: "Your work", from: "First version", what: "Support, Product and AI", seconds: 12, ...base, glow: [0, 0.6, 0.3, 1.2, 0.62, 0] },
  { id: "built", title: "Built at work", group: "Your work", from: "Old site", what: "Quality AI, FlowPandas, DocChat and three more", seconds: 12, bg: "--watch", ink: "--on-watch", glow: [1, 0.85, 0.3, 1.5, 1, 0.9] },
  { id: "school", title: "Before code", group: "Your work", from: "Old site", what: "Electronics degree, the smart greenhouse, courses", seconds: 10, bg: "--disk", ink: "--on-disk", glow: [4, 0.82, 0.5, 1.2, 1, 0.9] },
  { id: "now", title: "Now", group: "You", from: "Homepage", what: "What you're building and writing", seconds: 9, bg: "--plain", ink: "--ink", glow: [0, 0.7, 0.2, 0.9, 1, 0.7] },
  { id: "you", title: "Your visit", group: "The ending", from: "First version", what: "The visitor's own card, to save and share", seconds: 0, bg: "--pulse", ink: "--on-pulse", glow: [0, 0.3, 0.4, 1.4, 0.4, 0] },
  { id: "hi", title: "Say hi", group: "The ending", from: "First version", what: "Email, GitHub, LinkedIn, resume, replay", seconds: 0, ...base, glow: [1, 0.76, 0.56, 0.9, 1, -0.6] },
] as const satisfies readonly Item[];

export type StoryId = (typeof stories)[number]["id"];

/** Not built yet. Several borrow an idea from this year's real Wrapped. */
export const ideas = [
  ["cards", "Project trading cards", "Rip open a pack, get your projects as collectible cards with stats"],
  ["status", "Relationship status with code", "One line that sums up the year, such as \"It's complicated with TypeScript\""],
  ["book", "Your year as a book", "A made-up book title and cover for 2026"],
  ["machine", "Time machine", "A slider from 2019 to today"],
  ["place", "Coding place", "One photo of where the code gets written"],
  ["first", "First commit of the year", "What you were doing in January"],
  ["music", "What you listened to", "Your real top songs while coding"],
  ["photos", "Your own photos", "Shots you edited with Simroll"],
  ["twin", "Code twin", "A developer whose GitHub year looks like yours"],
  ["sound", "Sound", "Shapes that move to music, off until someone turns it on"],
] as const;

export type Visit = { seconds: number; look?: string; film?: string; gossip: number; guess?: string };

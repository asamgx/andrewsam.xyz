import type { View } from "./glow";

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

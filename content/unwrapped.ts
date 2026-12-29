import type { StoryId } from "@/components/unwrapped/data";
import { activeDays, commitsIn, daysInYear, hours, months, rankOf, stars, streak, total, weekdays, year } from "./numbers";

// The flag: what /unwrapped shows to everyone. "stories" is the first version, "pack" is the card pack.
// While testing, both are always at /unwrapped/stories and /unwrapped/pack, with a small switch between them.
export type Version = "stories" | "pack";
export const version = "stories" as Version;

// Worked out from the numbers, so the text stays right when they are updated.
const december = Math.round((months[months.length - 1][1] / total) * 100);
const clock = (h: number) => `${h % 12 || 12} ${h < 12 ? "am" : "pm"}`;
const busy = Math.max(...hours);
export const peak = clock(hours.indexOf(busy));
const byDay = [...weekdays].sort((a, b) => b[1] - a[1]), byMonth = [...months].sort((a, b) => b[1] - a[1]);
export const busiest = byDay[0][0];
const long: Record<string, string> = { Jan: "January", Feb: "February", Mar: "March", Apr: "April", Jun: "June", Jul: "July", Aug: "August", Sep: "September", Oct: "October", Nov: "November", Dec: "December" };
const month = (short: string) => long[short] ?? short;

// The stories in the show, in any number. Their order is fixed in app/unwrapped/data.ts.
// Also available: hello, streak, languages, voice, work, built, school, now. Try them at /unwrapped/pick.
export const show: StoryId[] = ["start", "year", "day", "hour", "stars", "top", "simroll", "snitchy", "wtfsiw", "tools", "you", "hi"];

// What each story says.
export const say = {
  start: { line: "One year of an engineer in Cairo, told the way your music app does it every December.", button: "Unwrap it" },
  year: `contributions on GitHub in ${year}. ${december >= 25 ? `${december}% of them in December, so I may have found a new hobby.` : `${month(byMonth[0][0])} was the busiest month.`}`,
  hour: `is my peak hour for open source. Nobody books a meeting at ${peak}.`,
  top: "Yes, number one is my settings files.",
  stars: "stars on my most popular project: my old website. So naturally, I deleted it and started again.",
  simroll: "One photo, six film looks. Pick your favorite.",
  snitchy: "Tells you what your Mac is up to on the network. Tap the pigeon, it knows more.",
  wtfsiw: "What the f*** should you watch tonight?",
  storix: "Where your disk space went",
  brewsync: "The same apps on every Mac",
  streak: `days with code in them. The longest run was ${streak} days in a row. The other ${daysInYear - activeDays} days, I went outside.`,
  languages: "Commits in my public repos. At work it’s Python, Django, FastAPI, Next.js, Postgres and AWS.",
  hello: {
    title: "Hi, I’m Andrew.",
    text: [
      "I studied electronics, ran a support team, then taught myself to build the software I kept wishing they had.",
      "Now I make AI and web products in Cairo, and small tools for myself at night.",
    ],
  },
  voice: { title: "“Hi, can I book the cinema for Friday?”", text: "Voice Assistant takes bookings for a private cinema over a real voice call. No menus, no “press 2”.", href: "https://github.com/asamgx/VoiceAssistant-Backend" },
  work: "I’ve had three eras",
  school: {
    title: "Before code, there were circuits.",
    text: "I have a degree in Electronics and Communication Engineering. My final project was a greenhouse that looked after its own plants. It was graded excellent. The plants had no comment.",
  },
  now: "First blog post soon. It’s probably about the pigeon.",
};

// TODO: Claude wrote these. Make them sound like you, and check the jokes are true enough.
// The words on the cards of the card pack, in the order they come out. `facts` holds up to three lines.
export const cards = {
  year: { title: total.toLocaleString("en"), kind: "The year", rarity: "Common", text: `GitHub contributions. ${december >= 25 ? `${december}% of them in December, after a long warm-up.` : `${month(byMonth[0][0])} was the busiest month.`}`, facts: [["Best month", month(byMonth[0][0])], ["Quietest", month(byMonth[11][0])], ["Days with code", `${activeDays}`]] },
  day: { title: busiest, kind: "Busiest day", rarity: "Common", text: "My busiest day. Too late to plan the week, too early to give up on it.", facts: [[busiest, `${byDay[0][1]}`], [byDay[6][0], `${byDay[6][1]}`]] },
  hour: { title: peak, kind: "Peak hour", rarity: "Rare", text: `My busiest hour for open source. Nobody books a meeting at ${peak}.`, facts: [["Commits at that hour", `${busy}`]] },
  stars: { title: `${stars} stars`, kind: "Most starred", rarity: "Rare", text: "For my old website. So naturally, I deleted it and started again.", facts: [["Drawn with", `${stars} stars`]] },
  dotfiles: { title: "dotfiles", kind: "Project", rarity: "Common", text: "Settings files. Hours of work to save seconds, and I’d do it again.", facts: [["Commits", `${commitsIn("dotfiles")}`], ["Rank", `${rankOf("dotfiles")}`]] },
  simroll: { title: "Simroll", kind: "Project", rarity: "Rare", text: "The Fuji look for any photo. No Fuji needed.", facts: [["Commits", `${commitsIn("Simroll")}`], ["On this card", "Six films"]] },
  snitchy: { title: "Snitchy", kind: "Project", rarity: "Rare", text: "Knows which app is using your internet, and can’t keep a secret.", facts: [["Commits", `${commitsIn("Snitchy")}`], ["Asks for sudo", "Never"]] },
  wtfsiw: { title: "wtfsiw", kind: "Project", rarity: "Common", text: "For when picking the film takes longer than the film.", facts: [["Lives in", "Your terminal"], ["Popcorn", "Not included"]] },
  storix: { title: "Storix", kind: "Project", rarity: "Common", text: "Shows where your disk space went. Spoiler: it was you.", facts: [["Commits", `${commitsIn("Storix")}`], ["Rank", `${rankOf("Storix")}`]] },
  brewsync: { title: "BrewSync", kind: "Project", rarity: "Common", text: "The same apps on every Mac you own. Contains no beer.", facts: [["Commits", `${commitsIn("BrewSync")}`], ["Alcohol", "0%"]] },
  you: { title: "The visitor", kind: "You", rarity: "One of one", text: "You opened the pack, so this one is yours.", facts: [["Printed", "1 of 1"]] },
  hi: { title: "Say hi", kind: "The end", rarity: "Common", text: "That was the whole pack. Your turn to say something.", facts: [["Replies", "From a human"]] },
} satisfies Record<string, { title: string; kind: string; rarity: "Common" | "Rare" | "One of one"; text: string; facts: [string, string][] }>;

// TODO: the lists below are from January 2025. Only used by stories that are not in the show yet.
export const eras = [
  { name: "Support", years: "2019 to 2022", place: "Vodafone UK", text: "Resolution manager for a team of 17. Learned what people sound like when software lets them down." },
  { name: "Product", years: "2022 to now", place: "Valsoft, Aspire Software", text: "Django product work and AI prototypes on DockMaster, plus a documentation chat and automatic first replies for support." },
  { name: "AI", years: "2023 to 2024", place: "FlairsTech", text: "Built Quality AI from the first commit. It scores support calls and cut review time by up to 80%." },
];
export const built = [
  { name: "Quality AI", text: "Listens to support calls, scores them, and cut review time by up to 80%." },
  { name: "FlowPandas", text: "Ask your reports a question, get an answer with charts." },
  { name: "Support Helper", text: "Reads new tickets and suggests a fix before a person opens them." },
  { name: "DocChat", text: "A chat that has read all the documentation, so you don’t have to." },
  { name: "Backlog Classifier", text: "Sorts a messy backlog into groups and names them." },
  { name: "Tendering App", text: "Runs tenders between clients, contractors and suppliers." },
];
export const courses = ["CCNA", "Udacity, data analysis", "Udacity, web development", "ALX, data science", "McKinsey Forward"];

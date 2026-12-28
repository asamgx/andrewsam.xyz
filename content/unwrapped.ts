import type { StoryId } from "@/app/lab/unwrapped/data";
import { activeDays, hours, months, streak, total, weekdays } from "./numbers";

// Worked out from the numbers, so the text stays right when they are updated.
const december = Math.round((months[months.length - 1][1] / total) * 100);
const best = hours.indexOf(Math.max(...hours));
export const peak = `${best % 12 || 12} ${best < 12 ? "am" : "pm"}`;
export const busiest = [...weekdays].sort((a, b) => b[1] - a[1])[0][0];

// The stories in the show, in any number. Their order is fixed in app/lab/unwrapped/data.ts.
// Also available: hello, streak, languages, voice, work, built, school, now. Try them at /lab/unwrapped/pick.
export const show: StoryId[] = ["start", "year", "day", "hour", "stars", "top", "simroll", "snitchy", "wtfsiw", "tools", "you", "hi"];

// What each story says.
export const say = {
  start: { line: "One year of an engineer in Cairo, told the way your music app does it every December.", button: "Unwrap it" },
  year: `contributions on GitHub this year. ${december}% of them in December, so I may have found a new hobby.`,
  hour: `is my peak hour for open source. Nobody books a meeting at ${peak}.`,
  top: "Yes, number one is my settings files.",
  stars: "stars on my most popular project: my old website. So naturally, I deleted it and started again.",
  simroll: "One photo, six film looks. Pick your favorite.",
  snitchy: "Tells you what your Mac is up to on the network. Tap the pigeon, it knows more.",
  wtfsiw: "What the f*** should you watch tonight?",
  storix: "Where your disk space went",
  brewsync: "The same apps on every Mac",
  streak: `days with code in them. The longest run was ${streak} days in a row. The other ${366 - activeDays} days, I went outside.`,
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

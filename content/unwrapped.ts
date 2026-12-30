import { commitsIn, hours, months, stars, total, weekdays } from "./numbers";

// Worked out from the numbers, so the text stays right when they are updated.
const december = Math.round((months[months.length - 1][1] / total) * 100);
const clock = (h: number) => `${h % 12 || 12} ${h < 12 ? "am" : "pm"}`;
const busy = Math.max(...hours);
const peak = clock(hours.indexOf(busy));
const byDay = [...weekdays].sort((a, b) => b[1] - a[1]), byMonth = [...months].sort((a, b) => b[1] - a[1]);
const busiest = byDay[0][0];
const long: Record<string, string> = { Jan: "January", Feb: "February", Mar: "March", Apr: "April", Jun: "June", Jul: "July", Aug: "August", Sep: "September", Oct: "October", Nov: "November", Dec: "December" };
const month = (short: string) => long[short] ?? short;

// Under the title in link previews and search results.
export const intro = "One year of an engineer in Cairo, in twelve cards. Tear the pack open.";

// TODO: Claude wrote these. Make them sound like you, and check the jokes are true enough.
// The words on the cards, in the order they come out. `fact` is the small line at the bottom.
export const cards = {
  year: { title: total.toLocaleString("en"), text: `GitHub contributions. ${december >= 25 ? `${december}% of them in December, after a long warm-up.` : `${month(byMonth[0][0])} was the busiest month.`}`, fact: ["Best month", month(byMonth[0][0])] },
  day: { title: busiest, text: "My busiest day. Too late to plan the week, too early to give up on it.", fact: [busiest, `${byDay[0][1]}`] },
  hour: { title: peak, text: `My busiest hour for open source. Nobody books a meeting at ${peak}.`, fact: ["Commits at that hour", `${busy}`] },
  stars: { title: `${stars} stars`, text: "For my old website. So naturally, I deleted it and started again.", fact: ["Drawn with", `${stars} stars`] },
  dotfiles: { title: "dotfiles", text: "Settings files. Hours of work to save seconds, and I’d do it again.", fact: ["Commits", `${commitsIn("dotfiles")}`] },
  simroll: { title: "Simroll", text: "The Fuji look for any photo. No Fuji needed.", fact: ["Commits", `${commitsIn("Simroll")}`] },
  snitchy: { title: "Snitchy", text: "Knows which app is using your internet, and can’t keep a secret.", fact: ["Commits", `${commitsIn("Snitchy")}`] },
  wtfsiw: { title: "wtfsiw", text: "For when picking the film takes longer than the film.", fact: ["Lives in", "Your terminal"] },
  storix: { title: "Storix", text: "Shows where your disk space went. Spoiler: it was you.", fact: ["Commits", `${commitsIn("Storix")}`] },
  brewsync: { title: "BrewSync", text: "The same apps on every Mac you own. Contains no beer.", fact: ["Commits", `${commitsIn("BrewSync")}`] },
  you: { title: "The visitor", text: "You opened the pack, so this one is yours.", fact: ["Printed", "1 of 1"] },
  hi: { title: "Say hi", text: "That was the whole pack. Your turn to say something.", fact: ["Replies", "From a human"] },
} satisfies Record<string, { title: string; text: string; fact: [string, string] }>;

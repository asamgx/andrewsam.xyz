import { hours, months, stars, top, total, weekdays } from "@/content/numbers";
import { busiest, peak, say } from "@/content/unwrapped";
import { projects } from "@/content/projects";

export type Finish = "gloss" | "holo" | "ice" | "gold" | "glow";
export type CardId = "year" | "day" | "hour" | "stars" | "dotfiles" | "simroll" | "snitchy" | "wtfsiw" | "storix" | "brewsync" | "you" | "hi";
export type CardInfo = { id: CardId; title: string; kind: string; text: string; facts: [string, string][]; rarity: "Common" | "Rare" | "One of one"; finish: Finish; back: string; ink: string };

const line = (id: string) => projects.find((p) => p.id === id)?.line ?? "";
const commits = (name: string) => `${top.find((p) => p.name === name)?.commits ?? 0}`;
const month = (pick: (...n: number[]) => number) => {
  const n = pick(...months.map((m) => m[1]));
  const names = { Jan: "January", Feb: "February", Mar: "March", Apr: "April", May: "May", Jun: "June", Jul: "July", Aug: "August", Sep: "September", Oct: "October", Nov: "November", Dec: "December" };
  return names[months.find((m) => m[1] === n)![0]];
};
const day = Object.fromEntries(weekdays);

/** Every card, in the order they come out of the pack. Numbers and words come from content/. */
export const deck: CardInfo[] = [
  { id: "year", title: total.toLocaleString("en"), kind: "The year", text: say.year, facts: [["Best", month(Math.max)], ["Quietest", month(Math.min)]], rarity: "Common", finish: "gloss", back: "#ff5b3a", ink: "#16141f" },
  { id: "day", title: busiest, kind: "Busiest day", text: "My busiest day of the week. Sunday is for the sun.", facts: [[busiest, `${day[busiest]}`], ["Sunday", `${day.Sunday}`]], rarity: "Common", finish: "gloss", back: "#eafbe9", ink: "#0b4c36" },
  { id: "hour", title: peak, kind: "Peak hour", text: `Is my peak hour for open source. Nobody books a meeting at ${peak}.`, facts: [["Commits at that hour", `${Math.max(...hours)}`]], rarity: "Rare", finish: "glow", back: "#1b1b2e", ink: "#e9dcff" },
  { id: "stars", title: `${stars} stars`, kind: "Most starred", text: "On my old website. So naturally, I deleted it and started again.", facts: [["Drawn with", `${stars} stars`]], rarity: "Rare", finish: "ice", back: "#f6a9c0", ink: "#16141f" },
  { id: "dotfiles", title: "dotfiles", kind: "Top project", text: say.top, facts: [["Commits", commits("dotfiles")], ["Rank", "1"]], rarity: "Common", finish: "gloss", back: "#12805a", ink: "#eafbe9" },
  { id: "simroll", title: "Simroll", kind: "Project", text: `${line("simroll")}.`, facts: [["Commits", commits("Simroll")], ["On this card", "Six films"]], rarity: "Rare", finish: "gloss", back: "#2a6fb0", ink: "#ffffff" },
  { id: "snitchy", title: "Snitchy", kind: "Project", text: line("snitchy"), facts: [["Commits", commits("Snitchy")], ["Sudo", "Never"]], rarity: "Rare", finish: "holo", back: "#1b1b2e", ink: "#c9aaf8" },
  { id: "wtfsiw", title: "wtfsiw", kind: "Project", text: line("wtfsiw"), facts: [["Kind", "Terminal"], ["Popcorn", "Not included"]], rarity: "Common", finish: "gloss", back: "#f6a9c0", ink: "#16141f" },
  { id: "storix", title: "Storix", kind: "Project", text: `${line("storix")}.`, facts: [["Commits", commits("Storix")], ["Rank", "2"]], rarity: "Common", finish: "ice", back: "#eafbe9", ink: "#0b4c36" },
  { id: "brewsync", title: "BrewSync", kind: "Project", text: `${line("brewsync")}.`, facts: [["Commits", commits("BrewSync")], ["Cheers", "Always"]], rarity: "Common", finish: "gloss", back: "#ffc936", ink: "#16141f" },
  { id: "you", title: "The visitor", kind: "You", text: "You opened the pack. That makes this one yours.", facts: [["Printed", "1 of 1"]], rarity: "One of one", finish: "gold", back: "#f2b91d", ink: "#16141f" },
  { id: "hi", title: "Say hi", kind: "The end", text: "That was the whole pack. Your turn.", facts: [["Reply", "From a human"]], rarity: "Common", finish: "gloss", back: "#ff5b3a", ink: "#16141f" },
];

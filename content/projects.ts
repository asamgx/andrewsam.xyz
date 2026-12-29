import type { Project } from "./types";

// The homepage strip, the project pages and the ⌘K menu, in this order.
// A new project only needs id, name, line, color and a link. Delete a block to take a project off the site.
export const projects: Project[] = [
  {
    id: "simroll",
    name: "Simroll",
    line: "The Fuji look for any photo, free on your phone",
    site: "https://simroll.andrewsam.xyz",
    code: "https://github.com/asamgx/simroll",
    color: "night",
    toy: "looks",
  },
  {
    id: "snitchy",
    name: "Snitchy",
    line: "Your apps talk. Snitchy tells.",
    code: "https://github.com/asamgx/snitchy",
    color: "night",
    toy: "pigeon",
    page: {
      about: "Snitchy is a free, open source macOS tool that shows which apps are using your network, where they connect, and why.",
      app: { category: "UtilitiesApplication", system: "macOS 27 on Apple silicon", free: true },
      problem: "Your Mac is downloading at 5 MB/s. Other tools say it’s `nsurlsessiond`. That’s true, but it doesn’t help.",
      points: [
        { title: "Who?", text: "The app you know, not a process name. Tools you run in a terminal show up underneath it." },
        { title: "Where?", text: "Every address, who owns it, and which country it’s in." },
        { title: "Why?", text: "A plain reason with its evidence. When Snitchy doesn’t know, it says so." },
      ],
      screen: {
        title: "It names names.",
        image: { src: "/images/snitchy.png", alt: "Snitchy’s live view: apps with their speeds and countries, and the reason macOS is downloading", width: 1200, height: 736 },
      },
      chat: {
        title: "Ask the pigeon",
        end: "That’s all I know.",
        questions: [
          { q: "What do you do?", a: "I watch your Mac’s network and tell you which app is talking, where it’s calling, and why. Quietly. Mostly." },
          { q: "Can’t my Mac tell me that?", a: "Your Mac says “nsurlsessiond”. That’s a middleman. I tell you it’s Apple Intelligence downloading, and it’s 66% done." },
          { q: "Who looks suspicious?", a: "Menu Weather. It runs from your Downloads folder and just called a network it never used before. I’m not accusing anyone. I’m just saying." },
          { q: "Do you snitch on me?", a: "Never. I only read, I need no account, I don’t look anything up online, and my notes stay on your Mac." },
          { q: "How do I hire you?", a: "I’m free. You need macOS 27 on Apple silicon.", install: true },
        ],
      },
      closing: {
        title: "It only watches.",
        text: [
          "Read-only, no sudo, no account. It never looks up your connections online, and your history stays on your Mac.",
          "Written in Rust, free, MIT licensed. Needs macOS 27 and Apple silicon.",
        ],
      },
      install: `mkdir -p ~/.local/bin
curl -fsSL https://github.com/asamgx/snitchy/releases/latest/download/snitchy-macos-arm64.tar.gz | tar -xz -C ~/.local/bin snitchy
~/.local/bin/snitchy`,
    },
  },
  {
    id: "wtfsiw",
    name: "wtfsiw",
    line: "What the f*** should I watch?",
    code: "https://github.com/asamgx/wtfsiw-cli",
    color: "pink",
    toy: "films",
  },
  {
    id: "storix",
    name: "Storix",
    line: "Where your disk space went, down to the last byte",
    code: "https://github.com/asamgx/storix",
    color: "green",
    toy: "disk",
  },
  {
    id: "brewsync",
    name: "BrewSync",
    line: "The same apps on every Mac you own",
    code: "https://github.com/asamgx/brewsync",
    color: "white",
    toy: "sync",
  },
];

// What the pigeon says when you click it.
export const gossip = [
  "macOS is downloading Apple Intelligence. 66% done.",
  "Menu Weather is running from your Downloads folder.",
  "Your terminal? That’s git, talking to Germany.",
];

// The moods in the wtfsiw panel, with films to suggest.
export const moods = [
  { name: "dark and psychological", films: ["Better Call Saul", "Ozark", "Se7en"] },
  { name: "feel-good, from the 90s", films: ["Groundhog Day", "Clueless", "The Birdcage"] },
  { name: "a Korean thriller", films: ["Memories of Murder", "Oldboy", "Parasite"] },
];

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
    id: "foilpack",
    name: "foilpack",
    line: "Foil card packs for the web that rip open like the real thing. Gum not included.",
    site: "https://foilpack.andrewsam.xyz",
    code: "https://github.com/asamgx/foilpack",
    color: "mint",
    toy: "pack",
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
        image: { src: "/images/snitchy.webp", alt: "Snitchy’s live view: apps with their speeds and countries, and the reason macOS is downloading", width: 1200, height: 736 },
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
        // TODO: Claude wrote these from Snitchy's README. Make them sound like you.
        talk: {
          prompt: "Ask me anything, or name an app",
          try: ["Is my printer up to something?", "I only opened one tab", "Do you work with a VPN?", "Who made you?"],
          more: [
            { q: "Do you work on Windows, Linux or older Macs?", a: "Only macOS 27 on Apple silicon. I’m a picky bird." },
            { q: "How do I install, download or update you?", a: "One command in your terminal. Same one to update me.", install: true },
            { q: "How much do you cost? Are you open source?", a: "Nothing. Free, open source, MIT licensed. I work for crumbs." },
            { q: "Who made you? What are you written in?", a: "Andrew Sameh, in Cairo. In Rust, because feathers don’t compile." },
            { q: "Can you block or stop an app?", a: "No. I never block traffic, stop apps or change settings. I’m a witness, not the police." },
            { q: "Are you a firewall, antivirus or malware scanner?", a: "None of those. I point at what’s worth a look. You decide." },
            { q: "What makes an app look suspicious to you?", a: "Three things: where it runs from, who made it, and whether it called somewhere new. Reasons to check, not a verdict." },
            { q: "What is nsurlsessiond? Why is macOS downloading?", a: "A middleman. It downloads things for other apps and takes the blame. I tell you who sent it." },
            { q: "Do you need sudo, my password or an account?", a: "No sudo, no password, no account. I just stand here and look." },
            { q: "Do you keep a history? For how long?", a: "What each app used, for 30 days. Addresses, for 90 days after their last use. All on your Mac, and you can erase it." },
            { q: "macOS says you can’t be opened. Why?", a: "I’m not signed with an Apple certificate yet. Use the command, not a browser download.", install: true },
            { q: "Can you read my messages or see inside my traffic?", a: "No. I see who’s calling and where. Never what they say." },
            { q: "Do you work with a VPN?", a: "I’ll see the VPN. What’s inside it stays hidden, even from me." },
            { q: "Can you tell which browser tab or website it is?", a: "No. I know it’s the browser. I don’t know it’s the cat videos." },
            { q: "How do you know which country an address is in?", a: "An offline list from DB-IP. It’s approximate: big services often answer from near you." },
            { q: "How do you work?", a: "I put together what macOS already knows: who’s using the network, what the system log says, and who signed the app." },
            { q: "Do you run in the background all the time?", a: "No. Close me and I stop looking. It’s called work-life balance." },
            { q: "Can I use you in a script or get JSON?", a: "Yes. Run snitchy --json and I’ll talk like a robot." },
            { q: "How do I report a bug or suggest something?", a: "Open an issue on GitHub. Take out any addresses you don’t want to share first." },
            { q: "Hello! How are you?", a: "Coo. I’m on duty. Ask me about your network." },
            { q: "Are you a real pigeon? Why the coat?", a: "The coat is real. No more questions about the coat." },
          ],
          verdicts: {
            innocent: ["Boring. I respect that.", "Nothing to report. I checked twice.", "Clean. Suspiciously clean. No, just clean."],
            suspicious: ["I’m not accusing anyone. I’m just writing it down.", "It looked away first.", "I’ve seen this before. It was also dark."],
            guilty: ["It knows what it did.", "I found crumbs.", "Case closed. I’m keeping the coat on."],
          },
          person: "I don’t judge people. Only what they install.",
          lost: ["I know nothing. Professionally.", "Not my street. Ask me about your network, or name an app."],
          late: "Sorry, I blinked. Say that again?",
          off: "I’ve lost my voice. These still work:",
          note: "AI picks the replies, so what you type is sent to it. Verdicts are jokes.",
        },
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

export const me = {
  name: "Andrew Sameh",
  first: "Andrew",
  url: "https://www.andrewsam.xyz",
  email: "g.andrewsameh@gmail.com",
  github: "https://github.com/asamgx",
  linkedin: "https://www.linkedin.com/in/andrewsameh/",

  // For Google and link previews. The headline is the blue title in search results.
  headline: "Andrew Sameh, software engineer in Cairo",
  description: "Software engineer building AI products, web apps and open source tools.",

  // The sentence above your name on the homepage.
  // TODO: say it your way.
  intro: "I’m an engineer in Cairo. I build AI and web products at work, and small open source tools after hours.",

  // The "right now" part of the homepage.
  // TODO: check this is still true.
  now: {
    line: "Right now I’m matching film looks to real cameras, and teaching a pigeon to read network traffic.",
    boxes: [
      { title: "Building", text: "Simroll and Snitchy, mostly at night." },
      { title: "Writing", text: "First post soon. Probably about the pigeon." },
      { title: "This site", text: "Rebuilt from an empty folder.", link: { text: "See the code", href: "https://github.com/asamgx/andrewsam.xyz" } },
    ] as { title: string; text: string; link?: { text: string; href: string } }[],
  },
};

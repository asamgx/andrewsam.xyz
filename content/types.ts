// What each content file may hold. Your editor uses this to suggest fields and point out mistakes.

/** A month, like "2024-04". */
export type Month = `${number}-${number}`;

export type Job = {
  role: string;
  /** The product or team, shown after the role. */
  team?: string;
  /** Company name to show, if different from the company's own. */
  place?: string;
  from: Month;
  /** Leave out for your current job. */
  to?: Month;
  /** What you did, one short line each. */
  points: string[];
  tools: string;
};

export type Company = {
  name: string;
  /** Shown on the homepage. Leave out to keep this company on the resume only. */
  home?: string;
  /** Newest first. */
  jobs: Job[];
};

export type School = Omit<Job, "team"> & { place: string; short: string };

export type Project = {
  /** Also the address of its page, like /projects/snitchy. Small letters, no spaces. */
  id: string;
  name: string;
  /** One line about it. */
  line: string;
  /** Website, if it has one. */
  site?: string;
  /** Source code, if it is public. */
  code?: string;
  /** Panel color. The exact shades follow the palette in data/theme.ts. */
  color: "yellow" | "coral" | "pink" | "green" | "white" | "night";
  /** The small interactive thing in its panel. Only for projects that have one. */
  toy?: "looks" | "pigeon" | "films" | "disk" | "sync";
  /** A picture from /public. Shown in the panel if there is no toy, and at the top of the project page. */
  image?: Picture;
  /** Add this to give the project its own page. */
  page?: ProjectPage;
};

export type Picture = { src: string; alt: string; width: number; height: number };

export type ProjectPage = {
  /** What it is, in one or two plain sentences with the words people would search for. For Google and AI assistants. */
  about?: string;
  /** For apps: what kind, like "UtilitiesApplication", what it runs on, and whether it is free. Also for Google. */
  app?: { category: string; system: string; free?: boolean };
  /** The big opening sentence. Put `code` between backticks. */
  problem: string;
  /** Three short points: a title and a sentence. */
  points: { title: string; text: string }[];
  /** A screenshot under a loud title. */
  screen?: { title: string; image: Picture };
  /** Questions a visitor can ask. The first one is already open. `install: true` adds the copy button. */
  chat?: { title: string; end: string; questions: { q: string; a: string; install?: boolean }[] };
  closing: { title: string; text: string[] };
  /** Command for the copy button. */
  install?: string;
};

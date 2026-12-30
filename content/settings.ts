/**
 * Every switch of the site, in one place. Change a value, save, and the whole site follows.
 * Once pushed, Vercel rebuilds the site with it. A value that does not exist stops the build, so a typo never goes live.
 */
export const settings: Settings = {
  // Looks
  palette: "sunflower",
  mode: "system",
  repaint: true,

  // Pages and sections
  unwrapped: "pack",
  blog: true,
  activity: true,

  // Details
  pack: "sunflower",
  look: "glow",
  resume: "timeline",
  ai: true,
};

type Settings = {
  /** The colors of the site. They are in app/palettes.css. */
  palette: "sunflower" | "pigeon" | "velvia" | "desert" | "catppuccin";
  /** "system" follows each visitor's device. Visitors can still switch it from the menu. */
  mode: "system" | "light" | "dark";
  /** Whether visitors can try other colors from the menu. */
  repaint: boolean;
  /** What /unwrapped shows: "pack" (the card pack), "stories" (the story show), or "off" to hide it everywhere. */
  unwrapped: Version | "off";
  /** The blog. Even when true, it only appears once a post is published. */
  blog: boolean;
  /** The GitHub chart on the homepage, with the "Play my year" door. */
  activity: boolean;
  /** The color of the card pack people see first. */
  pack: "sunflower" | "night" | "tomato" | "green";
  /** The background of the Unwrapped stories. */
  look: "glow" | "flat";
  /** The resume view people see first. */
  resume: "big" | "timeline" | "paper";
  /** Smart search and the pigeon's own answers. Without it, normal search and the ready-made questions still work. */
  ai: boolean;
};
export type Version = "stories" | "pack";

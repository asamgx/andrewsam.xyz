/** Every palette, with three of its colors for the switcher. */
export const palettes = [
  { id: "sunflower", name: "Sunflower", colors: ["#ffc936", "#ff5b3a", "#12805a"] },
  { id: "pigeon", name: "Pigeon", colors: ["#c9aaf8", "#ffb27a", "#465ea8"] },
  { id: "velvia", name: "Velvia", colors: ["#0b6b49", "#f8b0c5", "#f0583c"] },
  { id: "desert", name: "Desert", colors: ["#8cc3f2", "#e2703f", "#7a2611"] },
  // Mocha when dark, Latte when light, with mauve in front as in Andrew's dotfiles.
  { id: "catppuccin", name: "Catppuccin", colors: ["#1e1e2e", "#cba6f7", "#fab387"] },
] as const;

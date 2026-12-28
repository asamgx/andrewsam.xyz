import type { Metadata } from "next";
import { theme } from "@/data/theme";
import { Menu } from "./menu/menu";
import { Switcher } from "./switcher";
import "../palettes.css";
import "./unwrapped/glow.css";

// Temporary design demos. Delete app/lab before launch.
export const metadata: Metadata = { title: "Design lab", robots: { index: false } };

// Runs before the page paints. Starts from data/theme.ts. A palette tried in the menu
// lasts for that tab only, so editing the file always shows up. Light or dark is remembered.
const start = `(() => {
  const root = document.documentElement.dataset;
  const device = matchMedia("(prefers-color-scheme: dark)");
  const mode = () => { root.mode = localStorage.getItem("mode") || ${JSON.stringify(theme.mode === "system" ? null : theme.mode)} || (device.matches ? "dark" : "light"); };
  root.palette = sessionStorage.getItem("palette") || ${JSON.stringify(theme.palette)};
  root.look = ${JSON.stringify(theme.look)};
  root.move = sessionStorage.getItem("move") || "slide";
  root.menu = sessionStorage.getItem("menu") || "big";
  mode();
  device.addEventListener("change", mode);
})()`;

export default function LabLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: start }} />
      {children}
      <Menu />
      <Switcher />
    </>
  );
}

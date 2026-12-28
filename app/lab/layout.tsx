import type { Metadata } from "next";
import { Switcher } from "./switcher";
import "./palettes.css";
import "./unwrapped/glow.css";

// Temporary design demos. Delete app/lab before launch.
export const metadata: Metadata = { title: "Design lab", robots: { index: false } };

// Applies the last choice before the page paints.
const restore = `for (const [k, v] of [["palette", "sunflower"], ["mode", "light"], ["look", "glow"]]) document.documentElement.dataset[k] = localStorage.getItem("lab-" + k) || v`;

export default function LabLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: restore }} />
      {children}
      <Switcher />
    </>
  );
}

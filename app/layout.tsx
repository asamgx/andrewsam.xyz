import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { slugs } from "@/components/blog/slugs";
import { Menu } from "@/components/site/menu/menu";
import { me } from "@/content/me";
import { settings } from "@/content/settings";
import "./globals.css";
import "./palettes.css";
import "./outside.css";
import "@/components/unwrapped/glow.css";

// Only blog posts use these two, so other pages do not load them.
const geistSans = Geist({
  preload: false,
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  preload: false,
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(me.url),
  title: { default: me.name, template: `%s | ${me.name}` },
  description: me.description,
  authors: [{ name: me.name, url: me.url }],
  // Lets Google show large pictures and full snippets.
  robots: { index: true, follow: true, googleBot: { "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
};

// Runs before the page paints. Starts from content/settings.ts. A palette tried in the menu
// lasts for that tab only, so editing the file always shows up. Light or dark is remembered.
const start = `(() => {
  const root = document.documentElement.dataset;
  const device = matchMedia("(prefers-color-scheme: dark)");
  const mode = () => { root.mode = localStorage.getItem("mode") || ${JSON.stringify(settings.mode === "system" ? null : settings.mode)} || (device.matches ? "dark" : "light"); };
  root.palette = sessionStorage.getItem("palette") || ${JSON.stringify(settings.palette)};
  root.look = ${JSON.stringify(settings.look)};
  mode();
  device.addEventListener("change", mode);
})()`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-palette={settings.palette}
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="flex min-h-full flex-col">
        <script dangerouslySetInnerHTML={{ __html: start }} />
        {children}
        <Menu blog={slugs().length > 0} />
        <Analytics />
      </body>
    </html>
  );
}

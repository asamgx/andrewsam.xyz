import type { MetadataRoute } from "next";
import { me } from "@/content/me";
import { colors } from "@/lib/colors";

export default function manifest(): MetadataRoute.Manifest {
  const c = colors();
  return {
    name: me.name, short_name: me.first, description: me.description,
    start_url: "/", display: "browser", background_color: c("hero"), theme_color: c("hero"),
    icons: [192, 512].map((n) => ({ src: `/images/icon-${n}.png`, sizes: `${n}x${n}`, type: "image/png", purpose: "maskable" as const })),
  };
}

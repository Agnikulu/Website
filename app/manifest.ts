import type { MetadataRoute } from "next";

import { site } from "@/config/content";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${site.name} · Portfolio`,
    short_name: site.name,
    description: site.description,
    start_url: "/",
    display: "standalone",
    background_color: "#FBF6EE",
    theme_color: "#B3141C",
    icons: [{ src: "/favicon.ico", sizes: "64x64", type: "image/x-icon" }],
    lang: "en",
  };
}

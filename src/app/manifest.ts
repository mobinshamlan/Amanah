import type { MetadataRoute } from "next";
import { common } from "@/i18n/messages/common";

// Install details for browsers. Arabic first, like the site; colours are the
// pine-deep stage and the paper ground from the design tokens.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "AMANAH | أمانة",
    short_name: "Amanah",
    description: common.ar.metaDescription,
    lang: "ar",
    dir: "rtl",
    id: "/",
    start_url: "/",
    scope: "/",
    display: "standalone",
    theme_color: "#163A33",
    background_color: "#F5F0E6",
    orientation: "portrait",
    categories: ["utilities", "productivity"],
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}

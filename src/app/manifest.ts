import { type MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Lootbox Simulator",
    short_name: "Lootbox",
    description:
      "Nine free loot boxes with their real odds drawn as a ring. Every box opens its own way.",
    start_url: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#0b0a18",
    theme_color: "#0b0a18",
    categories: ["games", "entertainment"],
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}

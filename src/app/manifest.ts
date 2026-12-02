import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "WildWonder — Kids Animal Explorer",
    short_name: "WildWonder",
    description:
      "Interactive biome explorer, animal sounds, Compare-to-Me facts, Feed-the-Animal mini-game, and Sleepy Safari bedtime stories for kids.",
    start_url: "/",
    display: "standalone",
    background_color: "#fffbeb",
    theme_color: "#f59e0b",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}

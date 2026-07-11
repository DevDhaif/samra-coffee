import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Samra Roastery",
    short_name: "Samra",
    description: "Saudi specialty coffee roastery from Jazan.",
    start_url: "/",
    display: "standalone",
    background_color: "#F6EFE4",
    theme_color: "#F6EFE4",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}

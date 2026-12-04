import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Creafex Lab",
    short_name: "Creafex",
    description:
      "Self-serve software products built and run by solo founder Vladimir Haltakov.",
    start_url: "/",
    display: "standalone",
    background_color: "#f8faff",
    theme_color: "#f8faff",
    icons: [
      {
        src: "/icon.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}

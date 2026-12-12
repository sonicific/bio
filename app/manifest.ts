import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Bio Store — Official Store Link Hub",
    short_name: "Bio Store",
    description:
      "Access curated official online stores and verified shopping links safely in your browser.",
    start_url: "/",
    display: "standalone",
    background_color: "#E5F4EC",
    theme_color: "#070D0B",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
      {
        src: "/apple-icon",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}

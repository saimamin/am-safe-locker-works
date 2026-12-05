import { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "AM Safe & Works",
    short_name: "AM Safe",
    description: "Gujranwala Manufacturer of Bank Vaults, Cash Safes & Security Equipment",
    start_url: "/",
    display: "standalone",
    background_color: "#081329",
    theme_color: "#081329",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}

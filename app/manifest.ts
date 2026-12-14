import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "RV Cabs — Cab Rental Bangalore",
    short_name: "RV Cabs",
    start_url: "/",
    display: "standalone",
    background_color: "#f6f4ec",
    theme_color: "#10292e",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}

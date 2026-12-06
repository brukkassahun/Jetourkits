// Next.js Web App Manifest
import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Jetour Kits — Premium Aftermarket Parts for Jetour T2",
    short_name: "JetourKits",
    description: "Premium wholesale aftermarket parts for the Jetour T2. Sourced through our network of ISO 9001 & IATF 16949 certified manufacturing partners.",
    start_url: "/",
    display: "standalone",
    background_color: "#0A0A0A",
    theme_color: "#0A0A0A",
    orientation: "portrait-primary",
    icons: [
      {
        src: "/logo.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
      {
        src: "/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png",
        purpose: "any",
      },
    ],
    categories: ["shopping", "auto"],
  };
}

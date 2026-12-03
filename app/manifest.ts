import type { MetadataRoute } from "next";
import { SITE_NAME } from "@/lib/site";
import { copy } from "@/lib/platforms";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_NAME,
    short_name: "Group chats",
    description: copy("Discover and join Instagram, Telegram and Discord group chats."),
    start_url: "/",
    display: "standalone",
    background_color: "#0a0c14",
    theme_color: "#6366f1",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
    ],
  };
}

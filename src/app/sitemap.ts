import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { menuItems } from "@/data/menu";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url;
  const staticRoutes = [
    "",
    "/menu",
    "/experience",
    "/gallery",
    "/offers",
    "/contact",
    "/privacy-policy",
    "/terms",
  ].map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? ("weekly" as const) : ("monthly" as const),
    priority: route === "" ? 1 : route === "/menu" ? 0.9 : 0.7,
  }));

  const itemRoutes = menuItems.map((item) => ({
    url: `${base}/menu/${item.slug}`,
    lastModified: new Date(item.lastVerified),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...itemRoutes];
}

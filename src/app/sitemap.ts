import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";
import { expeditions } from "@/lib/content/expeditions";
import { properties } from "@/lib/content/properties";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url;
  const now = new Date();

  const staticRoutes = [
    { path: "/", priority: 1 },
    { path: "/properties", priority: 0.9 },
    { path: "/cafe", priority: 0.9 },
    { path: "/expeditions", priority: 0.9 },
    { path: "/contact", priority: 0.8 },
    { path: "/privacy-policy", priority: 0.3 },
    { path: "/terms", priority: 0.3 },
    // /credits is intentionally excluded — it is noindex.
  ].map((r) => ({
    url: `${base}${r.path}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: r.priority,
  }));

  const expeditionRoutes = expeditions.map((e) => ({
    url: `${base}/expeditions/${e.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const propertyRoutes = properties.map((p) => ({
    url: `${base}/properties/${p.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [...staticRoutes, ...propertyRoutes, ...expeditionRoutes];
}

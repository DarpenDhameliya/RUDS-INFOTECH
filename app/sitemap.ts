import type { MetadataRoute } from "next";
import { posts } from "@/data/blog";
import { services } from "@/data/services";
import { projects } from "@/data/projects";
import { pageModified, projectsModified, servicesModified } from "@/data/last-modified";
import { siteConfig } from "@/data/site-config";

// Pages are listed here; project pages come from data/projects.ts automatically.
const staticRoutes: Array<{ path: string; priority: number }> = [
  { path: "", priority: 1 },
  { path: "/services", priority: 0.9 },
  { path: "/work", priority: 0.9 },
  { path: "/blog", priority: 0.8 },
  { path: "/contact", priority: 0.8 },
  { path: "/about", priority: 0.7 },
  { path: "/privacy-policy", priority: 0.3 },
  { path: "/terms-and-conditions", priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.siteUrl.replace(/\/+$/, "");
  return [
    ...staticRoutes.map((r) => ({
      url: `${base}${r.path}`,
      lastModified: new Date(pageModified[r.path]),
      changeFrequency: "monthly" as const,
      priority: r.priority,
    })),
    ...services.map((s) => ({
      url: `${base}/services/${s.slug}`,
      lastModified: new Date(servicesModified),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...posts.map((p) => ({
      url: `${base}/blog/${p.slug}`,
      lastModified: new Date(p.updated ?? p.published),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...projects.map((p) => ({
      url: `${base}/work/${p.slug}`,
      lastModified: new Date(projectsModified),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}

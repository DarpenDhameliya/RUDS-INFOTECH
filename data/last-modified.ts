/**
 * LAST-MODIFIED DATES for sitemap.xml (ISO dates). Google uses <lastmod> only when it is accurate,
 * so UPDATE the date for a page when you meaningfully change its content.
 * Blog posts use their own `published` / `updated` fields; legal pages use legalConfig.lastUpdated.
 */
import { legalConfig } from "@/data/legal";

export const pageModified: Record<string, string> = {
  "": "2026-12-25",
  "/services": "2026-12-25",
  "/work": "2026-12-25",
  "/blog": "2026-12-25",
  "/contact": "2026-12-25",
  "/about": "2026-12-25",
  "/privacy-policy": legalConfig.lastUpdated,
  "/terms-and-conditions": legalConfig.lastUpdated,
};

/** Service pages and case studies, until a per-item date is needed. */
export const servicesModified = "2026-12-25";
export const projectsModified = "2026-12-25";

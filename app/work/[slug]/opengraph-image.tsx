import { ImageResponse } from "next/og";
import { getProject, projects } from "@/data/projects";
import { siteConfig } from "@/data/site-config";

export const alt = "Project case study";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

/** Text-only social card per project (no screenshots, no private data). */
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center",
          padding: 80, background: "linear-gradient(135deg, #4F46E5 0%, #2563EB 100%)", color: "white",
        }}
      >
        <div style={{ fontSize: 30, opacity: 0.85 }}>{project?.statusLabel ?? "Case Study"}</div>
        <div style={{ fontSize: 88, fontWeight: 800, marginTop: 16 }}>{project?.title ?? "Project"}</div>
        <div style={{ fontSize: 40, marginTop: 16, opacity: 0.92 }}>{project?.tagline}</div>
        <div style={{ fontSize: 28, marginTop: 48, opacity: 0.8 }}>{`${siteConfig.brandName} · ${siteConfig.websiteDescription}`}</div>
      </div>
    ),
    size,
  );
}

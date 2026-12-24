import { ImageResponse } from "next/og";
import { siteConfig } from "@/data/site-config";

export const alt = siteConfig.seo.defaultTitle;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Generated social-share image. REPLACE LATER with a designed /app/opengraph-image.png if desired. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 80,
          background: "linear-gradient(135deg, #007c87 0%, #0f1c1f 100%)",
          color: "white",
        }}
      >
        <div style={{ fontSize: 34, fontWeight: 700, opacity: 0.9 }}>{siteConfig.studioName}</div>
        <div style={{ fontSize: 64, fontWeight: 800, lineHeight: 1.1, marginTop: 24 }}>{siteConfig.tagline}</div>
        <div style={{ fontSize: 32, marginTop: 32, opacity: 0.85 }}>{siteConfig.websiteDescription}</div>
      </div>
    ),
    size,
  );
}

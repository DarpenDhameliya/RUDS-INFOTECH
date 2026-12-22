import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Hides the round "N" Next.js badge shown only in `npm run dev`.
  devIndicators: false,
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    qualities: [75, 90],
    // Serve AVIF where supported (smallest), WebP otherwise; cache optimized images for a year.
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 31536000,
  },
  async redirects() {
    // The project was renamed from SmartClaim to Ecomtool.
    return [{ source: "/work/smartclaim", destination: "/work/ecomtool", permanent: true }];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;

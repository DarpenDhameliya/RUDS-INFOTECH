import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Hides the round "N" Next.js badge shown only in `npm run dev`.
  devIndicators: false,
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // Placeholder photos. Remove once you replace them with files in /public.
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com", pathname: "/**" },
    ],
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

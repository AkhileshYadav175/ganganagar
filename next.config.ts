import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  trailingSlash: true,
  images: {
    // Sharper photos than the default 75. WebP only: AVIF took ~10s per large
    // photo to generate, which made pages stutter while images were processed.
    qualities: [85],
    formats: ["image/webp"],
  },
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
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

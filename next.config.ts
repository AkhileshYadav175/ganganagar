import type { NextConfig } from "next";
import widths from "./src/lib/image-widths.json";

/** `npm run export` builds a plain static site into out/ for any web host. */
const isExport = process.env.STATIC_EXPORT === "1";

const nextConfig: NextConfig = {
  trailingSlash: true,
  ...(isExport ? { output: "export" as const } : {}),
  images: {
    // Sharper photos than the default 75. WebP only: AVIF took ~10s per large
    // photo to generate, which made pages stutter while images were processed.
    qualities: [85],
    formats: ["image/webp"],
    deviceSizes: widths.deviceSizes,
    imageSizes: widths.imageSizes,
    // Static export has no image server: use the pre-built sizes instead.
    ...(isExport ? { loader: "custom" as const, loaderFile: "./src/lib/image-loader.ts" } : {}),
  },
  // Dev only: let a phone on the same Wi-Fi/hotspot open the dev server by IP
  // (e.g. http://172.20.10.8:3000). Without this Next 16 blocks the page's
  // scripts for that address, so slides and scroll-revealed images never show.
  allowedDevOrigins: ["172.20.10.*", "192.168.*.*", "10.*.*.*"],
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

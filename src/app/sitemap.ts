import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { contentPages } from "@/lib/pages";
import { getPosts } from "@/lib/blog";

// Needed for the static export (`npm run export`).
export const dynamic = "force-static";

/** Date the page content last changed. Update it when you edit a page. */
const UPDATED = "2026-12-29";

const priority: Record<string, number> = {
  "/": 1,
  "/sri-ganganagar-to-delhi-airport-taxi/": 0.9,
  "/delhi-airport-to-sri-ganganagar-taxi/": 0.8,
  "/airport-taxi/": 0.8,
  "/services/": 0.8,
  "/fleet/": 0.8,
  "/tempo-traveller-on-rent/": 0.8,
  "/tour-packages/": 0.8,
  "/char-dham-yatra-package/": 0.8,
  "/privacy-policy/": 0.2,
  "/terms-and-cancellation/": 0.2,
};

/** All canonical, indexable URLs (18-Technical-SEO-Checklist §6). */
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    "/",
    "/about-us/",
    "/contact-us/",
    "/book-a-ride/",
    "/fleet/",
    "/tempo-traveller-on-rent/",
    "/force-urbania-on-rent/",
    "/innova-on-rent/",
    "/sedan-taxi/",
    ...contentPages.map((p) => `/${p.slug}/`),
    "/blog/",
  ].map((path) => ({
    url: `${site.url}${path}`,
    lastModified: UPDATED,
    changeFrequency: "monthly" as const,
    priority: priority[path] ?? 0.6,
  }));

  const posts = getPosts().map((p) => ({
    url: `${site.url}/blog/${p.slug}/`,
    lastModified: p.updated ?? p.published,
    changeFrequency: "yearly" as const,
    priority: 0.5,
  }));

  return [...pages, ...posts];
}

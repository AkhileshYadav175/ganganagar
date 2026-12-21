import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

const pages: { path: string; priority: number }[] = [
  { path: "/", priority: 1 },
  { path: "/fleet/", priority: 0.8 },
  { path: "/tempo-traveller-on-rent/", priority: 0.8 },
  { path: "/force-urbania-on-rent/", priority: 0.7 },
  { path: "/innova-on-rent/", priority: 0.7 },
  { path: "/sedan-taxi/", priority: 0.7 },
  { path: "/about-us/", priority: 0.5 },
  { path: "/contact-us/", priority: 0.6 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map(({ path, priority }) => ({
    url: `${site.url}${path}`,
    changeFrequency: "monthly",
    priority,
  }));
}

import type { Metadata } from "next";
import { site } from "./site";

/** Per-page metadata (values from 14-SEO-Metadata.csv). */
export function pageMeta({
  title,
  description,
  path,
  ogTitle,
}: {
  title: string;
  description: string;
  path: string;
  ogTitle?: string;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: site.name,
      title: ogTitle ?? title,
      description,
      url: path,
    },
  };
}

/** Service schema for vehicle/service pages (18-Technical-SEO-Checklist §9.2). */
export function serviceSchema(name: string, serviceType: string, path: string, description: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${site.url}${path}#service`,
    name,
    serviceType,
    provider: { "@id": `${site.url}/#business` },
    areaServed: [{ "@type": "City", name: "Sri Ganganagar" }],
    description,
    url: `${site.url}${path}`,
  };
}

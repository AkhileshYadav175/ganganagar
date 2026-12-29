import type { Metadata } from "next";
import { site } from "./site";

/** Shared social preview (1200×630, our own Urbania, plates blurred). */
export const ogImage = {
  url: "/og-image.jpg",
  width: 1200,
  height: 630,
  alt: "Ganganagar Tour and Travels Force Urbania and decorated Innova in Sri Ganganagar",
};

/** Per-page metadata (values from 14-SEO-Metadata.csv). */
export function pageMeta({
  title,
  description,
  path,
  ogTitle,
  ogDescription,
  article,
}: {
  title: string;
  description: string;
  path: string;
  ogTitle?: string;
  ogDescription?: string;
  /** Blog posts: Open Graph type "article" with dates */
  article?: { published: string; modified?: string };
}): Metadata {
  const og = {
    locale: "en_IN",
    siteName: site.name,
    title: ogTitle ?? title,
    description: ogDescription ?? description,
    url: path,
    images: [ogImage],
  };
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: article
      ? { ...og, type: "article", publishedTime: article.published, modifiedTime: article.modified ?? article.published }
      : { ...og, type: "website" },
    twitter: {
      card: "summary_large_image",
      title: ogTitle ?? title,
      description: ogDescription ?? description,
      images: [ogImage.url],
    },
  };
}

type Area = { "@type": string; name: string; iataCode?: string };

/** Service schema for service, vehicle and tour pages (18-Technical-SEO-Checklist §9.2). */
export function serviceSchema(
  name: string,
  serviceType: string,
  path: string,
  description: string,
  extraAreas: Area[] = [],
) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${site.url}${path}#service`,
    name,
    serviceType,
    provider: { "@id": `${site.url}/#business` },
    areaServed: [{ "@type": "City", name: "Sri Ganganagar" }, ...extraAreas],
    description,
    url: `${site.url}${path}`,
  };
}

export const delhiAirport: Area = {
  "@type": "Airport",
  name: "Indira Gandhi International Airport",
  iataCode: "DEL",
};

/** FAQPage schema. The same questions and answers are visible on the page. */
export function faqSchema(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

/** BlogPosting schema (18-Technical-SEO-Checklist §9.4). */
export function blogPostingSchema({
  headline,
  description,
  path,
  published,
  modified,
  image,
  wordCount,
}: {
  headline: string;
  description: string;
  path: string;
  published: string;
  modified?: string;
  image: string;
  wordCount: number;
}) {
  const url = `${site.url}${path}`;
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    headline,
    description,
    datePublished: published,
    dateModified: modified ?? published,
    // No named author yet: credit the business until the owner's name is added.
    author: site.author
      ? { "@type": "Person", name: site.author, url: `${site.url}/about-us/` }
      : { "@id": `${site.url}/#business` },
    publisher: { "@id": `${site.url}/#business` },
    image: image.startsWith("http") ? image : `${site.url}${image}`,
    mainEntityOfPage: url,
    url,
    wordCount,
    inLanguage: "en-IN",
  };
}

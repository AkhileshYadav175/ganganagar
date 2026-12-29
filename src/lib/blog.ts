import type { StaticImageData } from "next/image";
import { loadDoc, wordCount, type Doc } from "./markdown";

import airportHd from "@/assets/images/hd/delhi-airport.webp";
import heroAirport from "@/assets/images/hero/hero-airport.webp";
import indiaGate from "@/assets/images/hd/india-gate.webp";
import innova from "@/assets/images/hd/innova-crysta.webp";
import urbaniaLineup from "@/assets/images/fleet/urbania-lineup.webp";
import kedarnath from "@/assets/images/hd/kedarnath.webp";
import weddingInnova from "@/assets/images/fleet/wedding-innova.webp";
import travellerSide from "@/assets/images/fleet/traveller-side.webp";
import dalLake from "@/assets/images/hd/dal-lake.webp";
import roadSuv from "@/assets/images/road-suv.webp";

/**
 * Blog posts. The text (with meta title, description, H1 and dates in the
 * front matter, from 14-SEO-Metadata.csv) is in src/content/blog/<slug>.md.
 * `target` is the service page each post supports (19-Internal-Linking §3).
 */
type PostConfig = {
  slug: string;
  image: StaticImageData;
  imageAlt: string;
  imagePosition?: string;
  topic: string;
  target: { label: string; href: string };
  related: string[];
};

const airport = { label: "Sri Ganganagar to Delhi Airport Taxi", href: "/sri-ganganagar-to-delhi-airport-taxi/" };

const configs: PostConfig[] = [
  {
    slug: "how-to-reach-delhi-airport-from-sri-ganganagar",
    image: airportHd,
    imageAlt: "Aircraft parked at the terminal gates of Delhi IGI Airport",
    topic: "Delhi Airport",
    target: airport,
    related: ["how-early-to-leave-sri-ganganagar-for-delhi-airport", "sri-ganganagar-to-delhi-airport-distance-travel-time"],
  },
  {
    slug: "sri-ganganagar-to-delhi-airport-distance-travel-time",
    image: roadSuv,
    imageAlt: "White SUV on a desert road",
    topic: "Delhi Airport",
    target: airport,
    related: ["how-early-to-leave-sri-ganganagar-for-delhi-airport", "how-to-reach-delhi-airport-from-sri-ganganagar"],
  },
  {
    slug: "how-early-to-leave-sri-ganganagar-for-delhi-airport",
    image: heroAirport,
    imageAlt: "Passenger jet at an airport gate at sunset",
    topic: "Delhi Airport",
    target: airport,
    related: ["sri-ganganagar-to-delhi-airport-distance-travel-time", "delhi-winter-vehicle-entry-rules-outstation-taxi"],
  },
  {
    slug: "sri-ganganagar-to-delhi-airport-taxi-fare-guide",
    image: innova,
    imageAlt: "Toyota Innova Crysta, a popular airport taxi",
    topic: "Delhi Airport",
    target: airport,
    related: ["how-to-reach-delhi-airport-from-sri-ganganagar", "delhi-winter-vehicle-entry-rules-outstation-taxi"],
  },
  {
    slug: "delhi-winter-vehicle-entry-rules-outstation-taxi",
    image: indiaGate,
    imageAlt: "India Gate in New Delhi",
    topic: "Delhi travel",
    target: airport,
    related: ["how-early-to-leave-sri-ganganagar-for-delhi-airport", "sri-ganganagar-to-delhi-airport-taxi-fare-guide"],
  },
  {
    slug: "force-urbania-vs-tempo-traveller",
    image: urbaniaLineup,
    imageAlt: "Our Force Urbania vans lined up in Sri Ganganagar",
    imagePosition: "50% 55%",
    topic: "Vehicles",
    target: { label: "Force Urbania on Rent", href: "/force-urbania-on-rent/" },
    related: ["how-to-book-tempo-traveller-sri-ganganagar", "plan-char-dham-yatra-from-sri-ganganagar"],
  },
  {
    slug: "plan-char-dham-yatra-from-sri-ganganagar",
    image: kedarnath,
    imageAlt: "Kedarnath Temple with snow mountains behind it",
    topic: "Pilgrimage",
    target: { label: "Char Dham Yatra from Sri Ganganagar", href: "/char-dham-yatra-package/" },
    related: ["force-urbania-vs-tempo-traveller", "kashmir-road-trip-from-sri-ganganagar"],
  },
  {
    slug: "choose-right-vehicle-for-wedding",
    image: weddingInnova,
    imageAlt: "Decorated Innova for a wedding in Sri Ganganagar",
    imagePosition: "50% 60%",
    topic: "Weddings",
    target: { label: "Wedding Car Rental in Sri Ganganagar", href: "/wedding-car-rental/" },
    related: ["how-to-book-tempo-traveller-sri-ganganagar", "force-urbania-vs-tempo-traveller"],
  },
  {
    slug: "how-to-book-tempo-traveller-sri-ganganagar",
    image: travellerSide,
    imageAlt: "Our Tempo Traveller parked in Sri Ganganagar",
    imagePosition: "50% 55%",
    topic: "Vehicles",
    target: { label: "Tempo Traveller on Rent in Sri Ganganagar", href: "/tempo-traveller-on-rent/" },
    related: ["force-urbania-vs-tempo-traveller", "choose-right-vehicle-for-wedding"],
  },
  {
    slug: "kashmir-road-trip-from-sri-ganganagar",
    image: dalLake,
    imageAlt: "Shikara boats on Dal Lake, Srinagar",
    topic: "Holidays",
    target: { label: "Kashmir Tour Package from Sri Ganganagar", href: "/kashmir-tour-package/" },
    related: ["plan-char-dham-yatra-from-sri-ganganagar", "force-urbania-vs-tempo-traveller"],
  },
];

export type Post = PostConfig & {
  doc: Doc;
  title: string;
  description: string;
  h1: string;
  ogTitle: string;
  crumb: string;
  published: string;
  updated?: string;
  minutes: number;
  words: number;
};

let cache: Post[] | null = null;

export function getPosts(): Post[] {
  if (cache) return cache;
  cache = configs.map((c) => {
    const doc = loadDoc("blog", c.slug);
    const m = doc.meta;
    const words = wordCount(doc);
    return {
      ...c,
      doc,
      title: m.title,
      description: m.description,
      h1: m.h1,
      ogTitle: m.ogTitle,
      crumb: m.crumb,
      published: m.published,
      updated: m.updated,
      words,
      minutes: Math.max(2, Math.round(words / 200)),
    };
  });
  return cache;
}

export function getPost(slug: string) {
  return getPosts().find((p) => p.slug === slug);
}

export function formatDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

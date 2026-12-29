/**
 * Business details used across the whole site.
 *
 * Phone / WhatsApp: 96727 70008 (confirmed by the owner, 29 Dec 2026). They
 * can be overridden in `.env.local` (see `.env.example`).
 * ⚠️ Before launch: set the live domain in `.env.local` and fill in the
 * details below. Empty fields are simply left out of the schema, so nothing
 * false is ever published.
 */
export const site = {
  name: "Ganganagar Tour and Travels",
  shortName: "Ganganagar Tours",
  tagline:
    "Your journey from Sri Ganganagar, planned properly, from the first pickup to the final drop.",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.example.in").replace(/\/$/, ""),

  /** International format without "+" or spaces, e.g. 919812345678 */
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "919672770008",
  /** Used for tel: links, e.g. +919812345678 */
  phone: process.env.NEXT_PUBLIC_PHONE ?? "+919672770008",
  phoneDisplay: process.env.NEXT_PUBLIC_PHONE_DISPLAY ?? "+91 96727 70008",

  email: "info@example.in",
  address: "Office address, Sri Ganganagar, Rajasthan",
  hours: "Call or WhatsApp to book",
  mapsUrl: "https://maps.google.com/?q=Sri+Ganganagar",
  /** Replace with the "Embed a map" URL of your verified Google Business Profile. */
  mapsEmbed: "https://www.google.com/maps?q=Sri+Ganganagar,+Rajasthan&output=embed",
  reviewUrl: "#", // Google Business Profile "write a review" link

  /* ---- Schema-only details (exactly as on the Google Business Profile) ---- */
  /** e.g. "12, Gol Bazaar" */
  streetAddress: "",
  /** e.g. "335001" */
  postalCode: "",
  /** e.g. { lat: 29.9038, lng: 73.8772 } from the Google Business Profile pin */
  geo: null as { lat: number; lng: number } | null,
  /** 24-hour "HH:MM", e.g. { opens: "08:00", closes: "21:00" }, or null */
  openingHours: null as { opens: string; closes: string } | null,
  /** Google Business Profile, Facebook, Instagram, Justdial… profile URLs */
  sameAs: [] as string[],
  /** Blog author shown in BlogPosting schema, e.g. the owner's name */
  author: "",
  /** Google Tag Manager container, e.g. GTM-XXXXXXX */
  gtmId: process.env.NEXT_PUBLIC_GTM_ID ?? "",
};

/** True once a value has been replaced with the real one. */
export function isReal(v: string) {
  return Boolean(v) && !/example\.|0000000000|00000 00000|Office address/i.test(v);
}

export function whatsappUrl(text: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
}

export const telUrl = `tel:${site.phone}`;

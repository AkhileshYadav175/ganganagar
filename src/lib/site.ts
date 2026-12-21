/**
 * Business details used across the whole site.
 *
 * ⚠️ Before launch: set the real phone / WhatsApp numbers in `.env.local`
 * (see `.env.example`) and replace the address, email and hours below.
 * The default numbers are intentionally invalid so no enquiry is ever sent
 * to a stranger by mistake.
 */
export const site = {
  name: "Ganganagar Tour and Travels",
  shortName: "Ganganagar Tours",
  tagline:
    "Your journey from Sri Ganganagar, planned properly, from the first pickup to the final drop.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.example.in",

  /** International format without "+" or spaces, e.g. 919812345678 */
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "910000000000",
  /** Used for tel: links, e.g. +919812345678 */
  phone: process.env.NEXT_PUBLIC_PHONE ?? "+910000000000",
  phoneDisplay: process.env.NEXT_PUBLIC_PHONE_DISPLAY ?? "+91 00000 00000",

  email: "info@example.in",
  address: "Office address, Sri Ganganagar, Rajasthan",
  hours: "Call or WhatsApp to book",
  mapsUrl: "https://maps.google.com/?q=Sri+Ganganagar",
  /** Replace with the "Embed a map" URL of your verified Google Business Profile. */
  mapsEmbed: "https://www.google.com/maps?q=Sri+Ganganagar,+Rajasthan&output=embed",
  reviewUrl: "#", // Google Business Profile "write a review" link
} as const;

export function whatsappUrl(text: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
}

export const telUrl = `tel:${site.phone}`;

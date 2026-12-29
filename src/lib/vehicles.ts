import type { StaticImageData } from "next/image";

// Real photos of our own vehicles
import travellerFront from "@/assets/images/fleet/traveller-front.webp";
import travellerInterior from "@/assets/images/fleet/traveller-interior.webp";
import travellerRear from "@/assets/images/fleet/traveller-rear.webp";
import urbania from "@/assets/images/fleet/urbania-ganganagar.webp";
import urbaniaLineup from "@/assets/images/fleet/urbania-lineup.webp";
import office from "@/assets/images/fleet/office.webp";
import kia from "@/assets/images/fleet/kia-carens.webp";
import sevenSeater from "@/assets/images/fleet/seven-seater.webp";
import innova from "@/assets/images/hd/innova-crysta.webp"; // Stock HD Innova (Unsplash), chosen by the owner
// ⚠️ Stock photos: replace with photos of your own sedan
import sedan from "@/assets/images/sedan.webp";
import roadSuv from "@/assets/images/road-suv.webp";
import airportLanding from "@/assets/images/hero/hero-airport.webp";

/**
 * Vehicle detail pages (content from 09-Vehicle-Fleet-Pages.md).
 * ⚠️ Photos are stock stand-ins: replace with real photos of your own vehicles.
 * Seat configurations are deliberately phrased as "ask us" until the fleet
 * register (21-Business-Information-Required.md) is filled in.
 */

export type VehicleSlug =
  | "tempo-traveller-on-rent"
  | "force-urbania-on-rent"
  | "innova-on-rent"
  | "sedan-taxi";

export type VehicleDetail = {
  slug: VehicleSlug;
  name: string;
  enquiry: string;
  metaTitle: string;
  metaDescription: string;
  titleLead: string;
  titleAccent: string;
  heroText: string;
  image: StaticImageData;
  /** CSS object-position for the main photo */
  imagePosition?: string;
  gallery: { src: StaticImageData; alt: string }[];
  specs: { label: string; value: string }[];
  highlightsTitle: string;
  highlights: { title: string; text: string }[];
  seating?: { title: string; rows: { config: string; use: string }[]; note: string };
  uses: { title: string; text: string; href?: string }[];
  pricing: string[];
  compare?: { title: string; text: string; href: string; cta: string };
  faqs: { q: string; a: string }[];
  related: VehicleSlug[];
};

export const vehicles: Record<VehicleSlug, VehicleDetail> = {
  "tempo-traveller-on-rent": {
    slug: "tempo-traveller-on-rent",
    name: "Tempo Traveller",
    enquiry: "Tempo Traveller on Rent",
    metaTitle: "Tempo Traveller on Rent in Sri Ganganagar | Force Traveller",
    metaDescription:
      "Hire a Force Tempo Traveller in Sri Ganganagar for airport runs, pilgrimages, weddings and group tours. Chauffeur-driven, up to 26 seats. Get a quote.",
    titleLead: "Tempo Traveller on Rent",
    titleAccent: "in Sri Ganganagar",
    heroText:
      "Keep your whole group together on one comfortable vehicle. Hire a chauffeur-driven Force Traveller (commonly called a Tempo Traveller) for pilgrimages, weddings, airport runs and family tours from Sri Ganganagar.",
    image: travellerFront,
    imagePosition: "50% 50%",
    gallery: [
      { src: travellerInterior, alt: "Cabin with comfortable reclining seats in one of our group vans" },
      { src: travellerRear, alt: "Our white Tempo Traveller, ready for a group trip" },
    ],
    specs: [
      { label: "Group size", value: "Up to 26" },
      { label: "Best for", value: "Groups & yatras" },
      { label: "Driver", value: "Included" },
      { label: "Trips", value: "Local & outstation" },
    ],
    highlightsTitle: "Why groups choose a Tempo Traveller",
    highlights: [
      { title: "One vehicle, one group", text: "No coordinating three cars on a highway. Everyone arrives together." },
      { title: "Space for luggage", text: "A rear luggage area, plus a roof carrier on some vehicles. Ask about the exact vehicle." },
      { title: "High roof, wider aisle", text: "Easier to move in and out, which helps elders on long trips." },
      { title: "Often better value per person", text: "Usually cheaper per head than booking several cars, especially on long routes." },
    ],
    seating: {
      title: "Seating options",
      rows: [
        { config: "Smaller Traveller", use: "Large families, small yatra groups, airport groups" },
        { config: "Mid-size Traveller", use: "Wedding guests, office outings, religious groups" },
        { config: "Large Traveller (up to 26)", use: "Baraat, large pilgrimages, community trips" },
      ],
      note: "Seating layouts (2×1 “maharaja” or 2×2) and features vary by vehicle. Tell us your group size and we'll confirm the configuration and send photos of the exact vehicle before you book.",
    },
    uses: [
      { title: "Delhi Airport groups", text: "Families flying together, students heading abroad.", href: "/sri-ganganagar-to-delhi-airport-taxi/" },
      { title: "Char Dham & pilgrimages", text: "A steady ride for long mountain routes.", href: "/char-dham-yatra-package/" },
      { title: "Weddings", text: "Guest pickups, baraat and outstation wedding travel.", href: "/wedding-car-rental/" },
      { title: "Hill holidays", text: "Manali, Kashmir and Nainital with the whole group.", href: "/tour-packages/" },
      { title: "Group transportation", text: "Schools, coaching institutes, offices and associations." },
    ],
    pricing: [
      "Per-km rate by seat size, with a minimum daily km on multi-day trips",
      "Driver allowance for overnight and multi-day trips",
      "Tolls, state taxes and parking",
      "Hill permits or green taxes where applicable",
    ],
    compare: {
      title: "Tempo Traveller or Force Urbania?",
      text: "Choose a Tempo Traveller for flexible seating and value. Choose an Urbania if a smoother, more premium ride matters more.",
      href: "/force-urbania-on-rent/",
      cta: "See Force Urbania",
    },
    faqs: [
      {
        q: "How many people fit in a Tempo Traveller?",
        a: "It depends on the configuration. Seat count is set by the vehicle's registration, and we never overload. Tell us your group size and we'll suggest the right one.",
      },
      {
        q: "Is luggage space enough for an airport trip?",
        a: "For a full vehicle with international luggage, ask us. We may suggest a larger vehicle or a roof carrier.",
      },
      {
        q: "Do you provide Tempo Travellers for hill routes?",
        a: "Yes, ask us about your route. Some hill areas need permits or local taxes, and we'll tell you in advance.",
      },
      {
        q: "How early should I book for wedding season?",
        a: "As early as possible. Peak dates fill quickly.",
      },
    ],
    related: ["force-urbania-on-rent", "innova-on-rent"],
  },

  "force-urbania-on-rent": {
    slug: "force-urbania-on-rent",
    name: "Force Urbania",
    enquiry: "Force Urbania on Rent",
    metaTitle: "Force Urbania on Rent in Sri Ganganagar | Premium Group Van",
    metaDescription:
      "Book a Force Urbania in Sri Ganganagar for premium group trips, Delhi Airport transfers, weddings and Char Dham Yatra. Chauffeur-driven. Ask for a quote.",
    titleLead: "Force Urbania on Rent",
    titleAccent: "in Sri Ganganagar",
    heroText:
      "Group travel with a more premium feel. The Force Urbania offers a modern van cabin and a smoother ride for longer journeys, with a professional driver from Sri Ganganagar.",
    image: urbania,
    gallery: [
      { src: urbaniaLineup, alt: "Our Force Urbania vans lined up for a group booking" },
      { src: office, alt: "Our Urbania and Traveller outside the Sri Ganganagar office" },
    ],
    specs: [
      { label: "Ride", value: "Premium" },
      { label: "Best for", value: "Comfort-first groups" },
      { label: "Driver", value: "Included" },
      { label: "Trips", value: "Airport & yatra" },
    ],
    highlightsTitle: "What makes the Urbania different",
    highlights: [
      { title: "Comfortable reclining seats", text: "Good legroom for long days on the road." },
      { title: "Large windows", text: "Made for scenic hill and pilgrimage routes." },
      { title: "Individual AC vents & lights", text: "A more car-like cabin than older vans." },
      { title: "Quieter, smoother highway ride", text: "Noticeably calmer on a 7–8 hour Delhi run." },
    ],
    seating: {
      title: "Seating",
      rows: [
        { config: "Smaller Urbania", use: "Premium family groups, airport groups" },
        { config: "Larger Urbania", use: "Pilgrimage and wedding groups" },
      ],
      note: "Force Motors offers the Urbania in several variants and features differ between them. Ask us for the exact seat count and photos of the vehicle before you book.",
    },
    uses: [
      { title: "Delhi Airport group transfers", text: "7–8 hours in more comfort.", href: "/sri-ganganagar-to-delhi-airport-taxi/" },
      { title: "Char Dham Yatra", text: "Long days on mountain roads.", href: "/char-dham-yatra-package/" },
      { title: "Weddings", text: "A smart vehicle for close family and VIP guests.", href: "/wedding-car-rental/" },
      { title: "Corporate trips", text: "Client visits and team travel." },
    ],
    pricing: [
      "Usually a higher per-km rate than a Tempo Traveller",
      "Driver allowance for overnight and multi-day trips",
      "Tolls, state taxes and parking",
      "Hill permits or green taxes where applicable",
    ],
    compare: {
      title: "Urbania or Tempo Traveller?",
      text: "The Urbania gives a smoother, more premium ride; a Tempo Traveller gives a wider range of seat counts and usually costs less per km.",
      href: "/tempo-traveller-on-rent/",
      cta: "See Tempo Traveller",
    },
    faqs: [
      {
        q: "Is Urbania good for long trips like Char Dham?",
        a: "Yes, many groups choose it for comfort on long days. We'll check the vehicle has the permits needed for your route.",
      },
      { q: "Can I see the exact vehicle before booking?", a: "Yes. Ask on WhatsApp for current photos." },
      {
        q: "Is the Urbania available for one-day local use?",
        a: "Tell us your date and plan, and we'll confirm availability and the quote.",
      },
    ],
    related: ["tempo-traveller-on-rent", "innova-on-rent"],
  },

  "innova-on-rent": {
    slug: "innova-on-rent",
    name: "Innova & 7-Seater",
    enquiry: "Innova / 7-Seater",
    metaTitle: "Innova & 7-Seater Car on Rent in Sri Ganganagar",
    metaDescription:
      "Toyota Innova and 7-seater cars on rent in Sri Ganganagar for families, airport drops and outstation trips. Chauffeur-driven. Call or WhatsApp for a quote.",
    titleLead: "Innova and 7-Seater Car on Rent",
    titleAccent: "in Sri Ganganagar",
    heroText:
      "The family car for long roads. A Toyota Innova or 7-seater gives three rows of seating, room for elders and enough boot space for most airport trips, all with a driver.",
    image: innova,
    imagePosition: "50% 60%",
    gallery: [
      { src: kia, alt: "Our Kia Carens, a modern 7-seater for families" },
      { src: sevenSeater, alt: "Our white 7-seater car ready for a family trip" },
    ],
    specs: [
      { label: "Passengers", value: "6–7" },
      { label: "Rows", value: "Three" },
      { label: "Driver", value: "Included" },
      { label: "Best for", value: "Families" },
    ],
    highlightsTitle: "Our 7-seater options",
    highlights: [
      { title: "Toyota Innova", text: "The long-distance favourite, comfortable for 6–7 passengers." },
      { title: "Kia", text: "Modern features and a comfortable cabin for family trips." },
      { title: "Other 7-seaters", text: "An economical option for shorter trips. Ask what's available on your date." },
    ],
    uses: [
      { title: "Delhi Airport family drops", text: "Room for elders and international luggage.", href: "/sri-ganganagar-to-delhi-airport-taxi/" },
      { title: "Hill holidays", text: "Kashmir, Manali and Nainital road trips.", href: "/tour-packages/" },
      { title: "Pilgrimages for small groups", text: "Char Dham, Ayodhya and Jyotirlinga yatras.", href: "/tour-packages/#pilgrimage" },
      { title: "Weddings", text: "The family car for elders and VIP guests.", href: "/wedding-car-rental/" },
      { title: "Business travel", text: "Travel with colleagues in comfort." },
    ],
    pricing: [
      "Per-km rate, with a minimum daily km on round trips",
      "One-way drops priced to include the return run where applicable",
      "Driver allowance for overnight trips",
      "Tolls, state taxes and parking",
    ],
    compare: {
      title: "Luggage tip",
      text: "With all seven seats in use, boot space is limited. For a full car going to the airport, tell us your bag count: we may suggest a roof carrier or an Urbania.",
      href: "/force-urbania-on-rent/",
      cta: "See Force Urbania",
    },
    faqs: [
      {
        q: "Innova or sedan for 4 people going to Delhi Airport?",
        a: "If you have more than 2 large suitcases, choose the Innova.",
      },
      {
        q: "Can I choose a specific model?",
        a: "Tell us your preference, and we'll confirm availability for your date.",
      },
      {
        q: "Which vehicle should I book for a family of 6 with luggage?",
        a: "Usually an Innova or another 7-seater. With heavy luggage, or 7 or more people, a Tempo Traveller or Force Urbania is more comfortable.",
      },
    ],
    related: ["sedan-taxi", "force-urbania-on-rent"],
  },

  "sedan-taxi": {
    slug: "sedan-taxi",
    name: "Sedan",
    enquiry: "Sedan Taxi",
    metaTitle: "Sedan Taxi in Sri Ganganagar | Local & Outstation Cab",
    metaDescription:
      "Comfortable sedan taxi in Sri Ganganagar for up to 4 passengers. Delhi Airport drops, outstation trips and business travel. Request a quote.",
    titleLead: "Sedan Taxi",
    titleAccent: "in Sri Ganganagar",
    heroText:
      "For solo travellers, couples and small families, a sedan is the most economical way to travel in comfort, from a quick outstation trip to a Delhi Airport drop.",
    image: sedan,
    gallery: [
      { src: roadSuv, alt: "Car on a long highway drive from Sri Ganganagar" },
      { src: airportLanding, alt: "Aircraft at a Delhi Airport gate" },
    ],
    specs: [
      { label: "Passengers", value: "Up to 4" },
      { label: "Luggage", value: "2 large + 2 cabin" },
      { label: "AC", value: "Yes" },
      { label: "Driver", value: "Included" },
    ],
    highlightsTitle: "Why a sedan",
    highlights: [
      { title: "Most economical", text: "The lowest fare for small groups on long highway runs." },
      { title: "Comfortable on highways", text: "A smooth, quiet ride for the 7–8 hour Delhi route." },
      { title: "Right-sized", text: "Ideal for couples, solo business travellers and small families." },
    ],
    uses: [
      { title: "Delhi Airport", text: "Couples and solo travellers with 2–3 bags.", href: "/sri-ganganagar-to-delhi-airport-taxi/" },
      { title: "Delhi city", text: "Hospitals, stations, visa centres and offices.", href: "/sri-ganganagar-to-delhi-taxi/" },
      { title: "Outstation routes", text: "One-way drops and round trips across north India.", href: "/outstation-taxi/" },
      { title: "Local business & family visits", text: "Functions and meetings nearby." },
    ],
    pricing: [
      "Per-km rate, with a minimum daily km on round trips",
      "Tolls, state taxes and parking",
      "Driver allowance for overnight trips",
      "Night or waiting charges where applicable",
    ],
    compare: {
      title: "Need more space?",
      text: "A sedan is for up to 4 passengers. For 5–6 people, or more than 2 large suitcases, choose a 7-seater.",
      href: "/innova-on-rent/",
      cta: "See 7-seaters",
    },
    faqs: [
      {
        q: "Can 5 people travel in a sedan?",
        a: "No, a sedan is for up to 4 passengers. Choose a 7-seater for 5–6.",
      },
      {
        q: "Is a sedan OK for international luggage?",
        a: "Usually for 1–2 travellers. For more, choose an Innova.",
      },
    ],
    related: ["innova-on-rent", "tempo-traveller-on-rent"],
  },
};

export const vehicleList = Object.values(vehicles);

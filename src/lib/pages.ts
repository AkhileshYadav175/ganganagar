import type { StaticImageData } from "next/image";
import type { Crumb } from "@/components/ui/Breadcrumbs";

import airportHd from "@/assets/images/hd/delhi-airport.webp";
import heroAirport from "@/assets/images/hero/hero-airport.webp";
import indiaGate from "@/assets/images/hd/india-gate.webp";
import urbaniaGanganagar from "@/assets/images/fleet/urbania-ganganagar.webp";
import himalaya from "@/assets/images/hero-himalaya.webp";
import dalLake from "@/assets/images/hd/dal-lake.webp";
import manali from "@/assets/images/hero/hero-manali.webp";
import nainital from "@/assets/images/hd/nainital-lake.webp";
import kedarnath from "@/assets/images/hd/kedarnath.webp";
import ghats from "@/assets/images/hd/varanasi-ghats-wide.webp";
import ayodhya from "@/assets/images/hero/hero-ayodhya.webp";
import wedding from "@/assets/images/hero/hero-wedding.webp";
import travelMap from "@/assets/images/travel-map.webp";
import urbaniaLineup from "@/assets/images/fleet/urbania-lineup.webp";

/**
 * Content pages rendered by src/app/[slug]/page.tsx. Titles, descriptions,
 * H1s, OG titles and breadcrumbs come from 14-SEO-Metadata.csv; the body
 * text is in src/content/pages/<slug>.md.
 */
export type ContentPage = {
  slug: string;
  title: string;
  description: string;
  /** Exactly the CSV H1; `accent` is its last part, shown in colour. */
  h1: string;
  accent?: string;
  ogTitle: string;
  crumbs: Crumb[];
  eyebrow: string;
  heroText: string;
  image: StaticImageData;
  imageAlt: string;
  imagePosition?: string;
  /** Pre-selected enquiry type in the popup */
  enquiry: string;
  primaryCta: string;
  /** Primary button goes here (e.g. "#planner") instead of opening the enquiry popup */
  primaryHref?: string;
  whatsappCta: string;
  whatsappText: string;
  facts?: { label: string; value: string }[];
  /** Service schema; omitted on legal pages */
  service?: { name: string; type: string; airport?: boolean };
  related: { label: string; href: string; text: string }[];
  cta: { title: string; accent: string; text: string };
  legal?: boolean;
  /** Legal pages: "Last updated" date */
  updated?: string;
};

const airportCrumb: Crumb = { label: "Airport Taxi", href: "/airport-taxi/" };
const outstationCrumb: Crumb = { label: "Outstation Taxi", href: "/outstation-taxi/" };
const toursCrumb: Crumb = { label: "Tour Packages", href: "/tour-packages/" };

const r = {
  airport: { label: "Sri Ganganagar to Delhi Airport Taxi", href: "/sri-ganganagar-to-delhi-airport-taxi/", text: "Drops at IGI T1, T2 and T3, with the pickup time planned from your flight." },
  airportReturn: { label: "Delhi Airport to Sri Ganganagar", href: "/delhi-airport-to-sri-ganganagar-taxi/", text: "Pre-booked pickup from arrivals, straight to your door." },
  airportHub: { label: "Airport Taxi Services", href: "/airport-taxi/", text: "Every airport pickup and drop we run from Sri Ganganagar." },
  delhi: { label: "Sri Ganganagar to Delhi Taxi", href: "/sri-ganganagar-to-delhi-taxi/", text: "Hospitals, stations, visa centres and homes anywhere in Delhi." },
  outstation: { label: "Outstation Taxi", href: "/outstation-taxi/", text: "One-way drops and round trips across north India." },
  tours: { label: "Tour Packages", href: "/tour-packages/", text: "Hill holidays and pilgrimages by road, with your own driver." },
  kashmir: { label: "Kashmir Tour Package", href: "/kashmir-tour-package/", text: "Srinagar, Gulmarg and Sonmarg on an 8–10 day road trip." },
  manali: { label: "Manali Tour Package", href: "/manali-tour-package/", text: "Solang, the Atal Tunnel and Old Manali in 6–7 days." },
  nainital: { label: "Nainital Tour Package", href: "/nainital-tour-package/", text: "Naini Lake, Bhimtal and the Kumaon hills at an easy pace." },
  charDham: { label: "Char Dham Yatra", href: "/char-dham-yatra-package/", text: "Yamunotri, Gangotri, Kedarnath and Badrinath with one driver." },
  jyotirlinga: { label: "12 Jyotirlinga Yatra", href: "/12-jyotirlinga-yatra/", text: "The Jyotirlingas in practical regional road circuits." },
  ayodhya: { label: "Ayodhya Tour Package", href: "/ayodhya-tour-package/", text: "Ram Mandir darshan, with Varanasi and Prayagraj as add-ons." },
  custom: { label: "Customised Tour Packages", href: "/customized-tour-packages/", text: "Your route, dates and budget, planned with you." },
  wedding: { label: "Wedding Transport", href: "/wedding-car-rental/", text: "Cars and group vehicles for the baraat, guests and functions." },
  fleet: { label: "Our Fleet", href: "/fleet/", text: "Sedans and 7-seaters to Tempo Travellers and Force Urbania." },
  tempo: { label: "Tempo Traveller on Rent", href: "/tempo-traveller-on-rent/", text: "Groups of up to 26, with luggage space at the back." },
  urbania: { label: "Force Urbania on Rent", href: "/force-urbania-on-rent/", text: "Premium group van for long, comfortable journeys." },
  innova: { label: "Innova & 7-Seater on Rent", href: "/innova-on-rent/", text: "Room for families of 6–7 and their bags." },
  sedan: { label: "Sedan Taxi", href: "/sedan-taxi/", text: "Up to 4 passengers with 2 large and 2 cabin bags." },
  book: { label: "Book Your Ride", href: "/book-a-ride/", text: "Share your trip details and get a quote on WhatsApp." },
  contact: { label: "Contact Us", href: "/contact-us/", text: "Call, WhatsApp or visit our office in Sri Ganganagar." },
  blogLeave: { label: "When to leave for Delhi Airport", href: "/blog/how-early-to-leave-sri-ganganagar-for-delhi-airport/", text: "Work out your pickup time from your flight, with worked examples." },
  blogReach: { label: "How to reach Delhi Airport", href: "/blog/how-to-reach-delhi-airport-from-sri-ganganagar/", text: "Taxi, bus or train compared on time, cost and luggage." },
  blogDistance: { label: "Distance & travel time guide", href: "/blog/sri-ganganagar-to-delhi-airport-distance-travel-time/", text: "How far IGI is by road, the usual route and what slows it." },
  blogFare: { label: "Delhi Airport taxi fare guide", href: "/blog/sri-ganganagar-to-delhi-airport-taxi-fare-guide/", text: "What decides the fare, and how to compare quotes." },
  blogWinter: { label: "Delhi winter vehicle rules", href: "/blog/delhi-winter-vehicle-entry-rules-outstation-taxi/", text: "What Delhi's Nov–Jan entry rules mean for your taxi." },
  blogCharDham: { label: "Plan a Char Dham Yatra", href: "/blog/plan-char-dham-yatra-from-sri-ganganagar/", text: "Route, registration, days and vehicle choice." },
  blogKashmir: { label: "Kashmir road trip guide", href: "/blog/kashmir-road-trip-from-sri-ganganagar/", text: "Route, overnight stops and seasonal tips." },
  blogWedding: { label: "Choosing wedding vehicles", href: "/blog/choose-right-vehicle-for-wedding/", text: "How many cars and Travellers a wedding really needs." },
  blogCompare: { label: "Urbania vs Tempo Traveller", href: "/blog/force-urbania-vs-tempo-traveller/", text: "Which group vehicle suits your trip." },
};

const tourCta = (place: string) => ({
  title: `Plan your ${place} trip`,
  accent: "with us.",
  text: "Send your dates and group size. We'll suggest a route, a vehicle and a day-by-day plan you can change.",
});

const tourWa = (place: string) => `Hi, I'd like to plan a ${place} trip from Sri Ganganagar`;

export const contentPages: ContentPage[] = [
  {
    slug: "services",
    title: "Taxi, Tour & Group Travel Services | Sri Ganganagar",
    description:
      "Airport transfers, outstation taxis, holiday tours, pilgrimages, wedding transport and group vehicle rental from Sri Ganganagar. Find the right service.",
    h1: "Our Travel Services in Sri Ganganagar",
    accent: "in Sri Ganganagar",
    ogTitle: "Travel Services from Sri Ganganagar",
    crumbs: [{ label: "Services" }],
    eyebrow: "What we do",
    heroText:
      "One operator for every kind of journey out of Sri Ganganagar. Pick the service closest to your plan, or tell us what you need.",
    image: urbaniaLineup,
    imageAlt: "Our Force Urbania fleet lined up in Sri Ganganagar",
    imagePosition: "50% 55%",
    enquiry: "Other",
    primaryCta: "Get a Quote",
    whatsappCta: "WhatsApp your plan",
    whatsappText: "Hi, I'd like to know which service suits my trip from Sri Ganganagar",
    service: { name: "Taxi, tour and group travel services in Sri Ganganagar", type: "Taxi and tour services" },
    related: [r.airport, r.tours, r.fleet, r.book],
    cta: { title: "Not sure which fits?", accent: "WhatsApp us your plan.", text: "Tell us where, when and how many. We'll suggest the right service and vehicle." },
  },
  {
    slug: "airport-taxi",
    title: "Airport Taxi from Sri Ganganagar | Pickup & Drop Service",
    description:
      "Private airport pickup and drop from Sri Ganganagar, with a dedicated Delhi IGI Airport service. Sedans, SUVs, Tempo Travellers and Urbania. Get a quote.",
    h1: "Airport Taxi Service from Sri Ganganagar",
    accent: "from Sri Ganganagar",
    ogTitle: "Airport Pickup & Drop from Sri Ganganagar",
    crumbs: [{ label: "Airport Taxi" }],
    eyebrow: "Airport pickup & drop",
    heroText:
      "Sri Ganganagar has no major passenger airport of its own, so most flights mean a long road journey. We make that part simple, with private airport pickups and drops planned around your flight.",
    image: heroAirport,
    imageAlt: "Passenger jet at an airport gate at sunset",
    enquiry: "Delhi Airport Drop",
    primaryCta: "Get an Airport Quote",
    whatsappCta: "WhatsApp flight details",
    whatsappText: "Hi, I need an airport taxi from Sri Ganganagar",
    facts: [
      { label: "Main route", value: "Delhi IGI" },
      { label: "Distance", value: "400–430 km" },
      { label: "Terminals", value: "T1 · T2 · T3" },
      { label: "Vehicles", value: "4 to 26 seats" },
    ],
    service: { name: "Airport Taxi Service from Sri Ganganagar", type: "Airport transfer taxi", airport: true },
    related: [r.airport, r.airportReturn, r.urbania, r.tempo, r.blogReach, r.blogDistance],
    cta: { title: "Get an airport quote", accent: "in minutes.", text: "Send your flight number and date. We'll suggest a vehicle and the time to leave." },
  },
  {
    slug: "sri-ganganagar-to-delhi-airport-taxi",
    title: "Sri Ganganagar to Delhi Airport Taxi | IGI T1, T2 & T3 Drop",
    description:
      "Private one-way taxi from Sri Ganganagar to Delhi IGI Airport. Flight-time planning, door pickup, sedans to Tempo Travellers. Call or WhatsApp for a quote.",
    h1: "Sri Ganganagar to Delhi Airport Taxi",
    accent: "Delhi Airport Taxi",
    ogTitle: "Sri Ganganagar to Delhi Airport Taxi - Private IGI Drop",
    crumbs: [airportCrumb, { label: "Sri Ganganagar to Delhi Airport" }],
    eyebrow: "Our most-booked route",
    heroText:
      "A private, chauffeur-driven ride from your door in Sri Ganganagar to your departure terminal at Delhi's IGI Airport, with the pickup time planned backwards from your flight.",
    image: airportHd,
    imageAlt: "Aircraft parked at the terminal gates of Delhi IGI Airport",
    enquiry: "Delhi Airport Drop",
    primaryCta: "Get My Airport Quote",
    whatsappCta: "WhatsApp your flight",
    whatsappText: "Hi, I need a taxi from Sri Ganganagar to Delhi Airport. My flight is on",
    facts: [
      { label: "Distance", value: "400–430 km" },
      { label: "Driving time", value: "7–8 hrs" },
      { label: "Drop at", value: "T1 · T2 · T3" },
      { label: "Vehicles", value: "4 to 26 seats" },
    ],
    service: { name: "Sri Ganganagar to Delhi Airport Taxi", type: "Airport transfer taxi", airport: true },
    related: [r.airportReturn, r.innova, r.tempo, r.urbania, r.blogLeave, r.blogFare, r.blogWinter, r.book],
    cta: { title: "Flying from Delhi?", accent: "Let's plan your pickup time.", text: "Send your flight details. We'll reply with a vehicle suggestion, a clear quote and the time to leave." },
  },
  {
    slug: "delhi-airport-to-sri-ganganagar-taxi",
    title: "Delhi Airport to Sri Ganganagar Taxi | IGI Pickup Service",
    description:
      "Pre-booked pickup from Delhi IGI Airport to Sri Ganganagar. Driver waits at your terminal and the ride is planned around your flight. Get a quote on WhatsApp.",
    h1: "Delhi Airport to Sri Ganganagar Taxi",
    accent: "Sri Ganganagar Taxi",
    ogTitle: "Delhi IGI Airport to Sri Ganganagar Pickup",
    crumbs: [airportCrumb, { label: "Delhi Airport to Sri Ganganagar" }],
    eyebrow: "Airport pickup",
    heroText:
      "Land at IGI, walk out of arrivals and head straight home. We'll arrange a private pickup from Delhi Airport to your door in Sri Ganganagar, planned around your flight's arrival.",
    image: heroAirport,
    imageAlt: "Passenger jet at an airport gate at sunset",
    imagePosition: "50% 40%",
    enquiry: "Delhi Airport Pickup",
    primaryCta: "Book My Airport Pickup",
    whatsappCta: "WhatsApp flight details",
    whatsappText: "Hi, I need a pickup from Delhi Airport to Sri Ganganagar. My flight lands on",
    facts: [
      { label: "Pickup at", value: "T1 · T2 · T3" },
      { label: "Distance", value: "400–430 km" },
      { label: "Driving time", value: "7–8 hrs" },
      { label: "Vehicles", value: "4 to 26 seats" },
    ],
    service: { name: "Delhi Airport to Sri Ganganagar Taxi", type: "Airport transfer taxi", airport: true },
    related: [r.airport, r.fleet, r.contact],
    cta: { title: "Landing at Delhi?", accent: "We'll handle the rest.", text: "Send your flight number and arrival time, and we'll plan your pickup around it." },
  },
  {
    slug: "sri-ganganagar-to-delhi-taxi",
    title: "Sri Ganganagar to Delhi Taxi | One-Way & Round Trip Cab",
    description:
      "Taxi from Sri Ganganagar to Delhi hotels, hospitals, railway stations and offices. One-way or round trip, sedan to 26-seater. Request a quote today.",
    h1: "Sri Ganganagar to Delhi Taxi Service",
    accent: "Delhi Taxi Service",
    ogTitle: "Sri Ganganagar to Delhi Taxi - One-Way & Round Trip",
    crumbs: [outstationCrumb, { label: "Sri Ganganagar to Delhi" }],
    eyebrow: "One-way · Round trip",
    heroText:
      "Need to get to Delhi for a hospital appointment, a visa interview, a train, a business meeting or family? Book a private taxi from Sri Ganganagar to any address in Delhi, one way or as a round trip with waiting.",
    image: indiaGate,
    imageAlt: "India Gate in New Delhi",
    enquiry: "Sri Ganganagar to Delhi Taxi",
    primaryCta: "Get a Delhi Quote",
    whatsappCta: "WhatsApp your trip",
    whatsappText: "Hi, I need a taxi from Sri Ganganagar to Delhi",
    facts: [
      { label: "Distance", value: "About 400–420 km" },
      { label: "Driving time", value: "7–8 hrs" },
      { label: "Trip type", value: "One-way or round" },
      { label: "Vehicles", value: "4 to 26 seats" },
    ],
    service: { name: "Sri Ganganagar to Delhi Taxi Service", type: "Outstation taxi" },
    related: [r.airport, r.outstation, r.fleet, r.blogWinter],
    cta: { title: "Get your Sri Ganganagar–Delhi", accent: "quote.", text: "Share the address, date and number of passengers. We'll reply with a vehicle and a clear price." },
  },
  {
    slug: "outstation-taxi",
    title: "Outstation Taxi Service in Sri Ganganagar | One-Way & Round",
    description:
      "Book an outstation taxi from Sri Ganganagar for one-way drops or round trips across Rajasthan, Punjab, Haryana and Delhi. Clear quotes, chauffeur-driven.",
    h1: "Outstation Taxi Service in Sri Ganganagar",
    accent: "in Sri Ganganagar",
    ogTitle: "Outstation Taxi from Sri Ganganagar",
    crumbs: [{ label: "Outstation Taxi" }],
    eyebrow: "One-way drops & round trips",
    heroText:
      "Private, chauffeur-driven cars and group vehicles from Sri Ganganagar for one-way drops and round trips. Tell us your route and we'll quote clearly before you travel.",
    image: urbaniaGanganagar,
    imageAlt: "Ganganagar Tour and Travels Force Urbania ready for an outstation trip",
    imagePosition: "30% 60%",
    enquiry: "Outstation Taxi",
    primaryCta: "Get an Outstation Quote",
    whatsappCta: "WhatsApp your route",
    whatsappText: "Hi, I need an outstation taxi from Sri Ganganagar",
    facts: [
      { label: "Trips", value: "One-way · Round" },
      { label: "Covering", value: "RJ · PB · HR · DL" },
      { label: "Driver", value: "Included" },
      { label: "Vehicles", value: "4 to 26 seats" },
    ],
    service: { name: "Outstation Taxi Service in Sri Ganganagar", type: "Outstation taxi" },
    related: [r.delhi, r.tours, r.charDham, r.fleet],
    cta: { title: "Send your route", accent: "for a quote.", text: "Tell us where you're going, when, and how many of you are travelling." },
  },
  {
    slug: "tour-packages",
    title: "Tour Packages from Sri Ganganagar | Hill & Pilgrimage Trips",
    description:
      "Customisable road-trip packages from Sri Ganganagar to Kashmir, Manali, Nainital, Char Dham, Ayodhya and the 12 Jyotirlingas. Plan yours with us.",
    h1: "Tour Packages from Sri Ganganagar",
    accent: "from Sri Ganganagar",
    ogTitle: "Tour Packages from Sri Ganganagar",
    crumbs: [{ label: "Tour Packages" }],
    eyebrow: "Hills · Pilgrimages",
    heroText:
      "Our packages are road trips built around a private vehicle and driver from Sri Ganganagar. You choose the destination, the dates and the pace, and we plan the route, overnight stops and vehicle. Every itinerary can be changed.",
    image: himalaya,
    imageAlt: "Himalayan snow peaks above a sea of clouds at sunrise",
    enquiry: "Customised Tour",
    primaryCta: "Plan My Tour",
    whatsappCta: "WhatsApp your destination",
    whatsappText: "Hi, I'd like a tour package from Sri Ganganagar",
    facts: [
      { label: "Destinations", value: "Hills & yatras" },
      { label: "Style", value: "Private road trip" },
      { label: "Itinerary", value: "Fully flexible" },
      { label: "Vehicles", value: "4 to 26 seats" },
    ],
    service: { name: "Tour Packages from Sri Ganganagar", type: "Tour packages" },
    related: [r.custom, r.charDham, r.kashmir],
    cta: { title: "Share your destination", accent: "and dates.", text: "We'll come back on WhatsApp with a route, a vehicle and a plan you can change." },
  },
  {
    slug: "kashmir-tour-package",
    title: "Kashmir Tour Package from Sri Ganganagar | Gulmarg & Sonmarg",
    description:
      "Road trip to Kashmir from Sri Ganganagar covering Srinagar, Gulmarg, Sonmarg and Pahalgam. Private vehicle, flexible days. Get a custom quote.",
    h1: "Kashmir Tour Package from Sri Ganganagar",
    accent: "from Sri Ganganagar",
    ogTitle: "Kashmir Road Trip from Sri Ganganagar",
    crumbs: [toursCrumb, { label: "Kashmir" }],
    eyebrow: "Srinagar · Gulmarg · Sonmarg",
    heroText:
      "Shikaras on Dal Lake, the Gulmarg gondola, Sonmarg's glacier valley. Drive there with your own vehicle and driver, on a plan built around your family.",
    image: dalLake,
    imageAlt: "Shikara boats on Dal Lake, Srinagar",
    enquiry: "Kashmir Tour",
    primaryCta: "Plan My Kashmir Trip",
    whatsappCta: "WhatsApp your dates",
    whatsappText: tourWa("Kashmir"),
    facts: [
      { label: "Duration", value: "8–10 days" },
      { label: "Each way", value: "750–850 km" },
      { label: "Best time", value: "Apr–Jun · Sep–Oct" },
      { label: "Vehicles", value: "Innova to Traveller" },
    ],
    service: { name: "Kashmir Tour Package from Sri Ganganagar", type: "Tour package" },
    related: [r.tours, r.manali, r.innova, r.tempo, r.custom, r.blogKashmir],
    cta: tourCta("Kashmir road"),
  },
  {
    slug: "manali-tour-package",
    title: "Manali Tour Package from Sri Ganganagar | Taxi & Traveller",
    description:
      "Private road trip from Sri Ganganagar to Manali, Solang and Atal Tunnel by car, Tempo Traveller or Urbania. Flexible itinerary. Request a quote.",
    h1: "Manali Tour Package from Sri Ganganagar",
    accent: "from Sri Ganganagar",
    ogTitle: "Manali Road Trip from Sri Ganganagar",
    crumbs: [toursCrumb, { label: "Manali" }],
    eyebrow: "Solang · Atal Tunnel · Old Manali",
    heroText:
      "Snow at Solang, the drive through the Atal Tunnel, cafés in Old Manali. A hill holiday by road with your own vehicle and driver.",
    image: manali,
    imageAlt: "Manali town below snow-covered Himalayan peaks",
    enquiry: "Manali Tour",
    primaryCta: "Plan My Manali Trip",
    whatsappCta: "WhatsApp your dates",
    whatsappText: tourWa("Manali"),
    facts: [
      { label: "Duration", value: "6–7 days" },
      { label: "Each way", value: "600–700 km" },
      { label: "Best time", value: "Mar–Jun · Oct–Dec" },
      { label: "Vehicles", value: "Sedan to Traveller" },
    ],
    service: { name: "Manali Tour Package from Sri Ganganagar", type: "Tour package" },
    related: [r.tours, r.kashmir, r.nainital, r.tempo, r.urbania, r.custom],
    cta: tourCta("Manali"),
  },
  {
    slug: "nainital-tour-package",
    title: "Nainital Tour Package from Sri Ganganagar | Kumaon Lakes",
    description:
      "Family road trip from Sri Ganganagar to Nainital, Bhimtal and the Kumaon lakes. Private vehicle and a flexible plan. Get a custom quote.",
    h1: "Nainital Tour Package from Sri Ganganagar",
    accent: "from Sri Ganganagar",
    ogTitle: "Nainital Road Trip from Sri Ganganagar",
    crumbs: [toursCrumb, { label: "Nainital" }],
    eyebrow: "Naini Lake · Bhimtal · Sattal",
    heroText:
      "Boat rides on Naini Lake, quiet drives to Bhimtal and Sattal, and cool Kumaon air. An easy-paced family hill trip by road.",
    image: nainital,
    imageAlt: "Naini Lake and Nainital town in the Kumaon hills",
    enquiry: "Nainital Tour",
    primaryCta: "Plan My Nainital Trip",
    whatsappCta: "WhatsApp your dates",
    whatsappText: tourWa("Nainital"),
    facts: [
      { label: "Duration", value: "5–6 days" },
      { label: "Each way", value: "650–750 km" },
      { label: "Best time", value: "Mar–Jun · Sep–Nov" },
      { label: "Vehicles", value: "Innova to Traveller" },
    ],
    service: { name: "Nainital Tour Package from Sri Ganganagar", type: "Tour package" },
    related: [r.tours, r.manali, r.charDham, r.innova, r.urbania, r.custom],
    cta: tourCta("Nainital"),
  },
  {
    slug: "char-dham-yatra-package",
    title: "Char Dham Yatra from Sri Ganganagar | Taxi & Tempo Traveller",
    description:
      "Char Dham Yatra by road from Sri Ganganagar: Yamunotri, Gangotri, Kedarnath and Badrinath by car, Tempo Traveller or Urbania. Plan your yatra.",
    h1: "Char Dham Yatra from Sri Ganganagar",
    accent: "from Sri Ganganagar",
    ogTitle: "Char Dham Yatra from Sri Ganganagar",
    crumbs: [toursCrumb, { label: "Char Dham Yatra" }],
    eyebrow: "Yamunotri · Gangotri · Kedarnath · Badrinath",
    heroText:
      "Yamunotri, Gangotri, Kedarnath and Badrinath, with a vehicle and an experienced driver for the whole yatra, from your doorstep in Sri Ganganagar and back.",
    image: kedarnath,
    imageAlt: "Kedarnath Temple with snow mountains behind it",
    enquiry: "Char Dham Yatra",
    primaryCta: "Plan My Yatra",
    whatsappCta: "WhatsApp your group size",
    whatsappText: "Hi, I'd like to plan a Char Dham Yatra from Sri Ganganagar",
    facts: [
      { label: "Duration", value: "12–14 days" },
      { label: "To Haridwar", value: "450–550 km" },
      { label: "Season", value: "Apr/May – Oct/Nov" },
      { label: "Registration", value: "Mandatory" },
    ],
    service: { name: "Char Dham Yatra from Sri Ganganagar", type: "Pilgrimage tour" },
    related: [r.tours, r.ayodhya, r.jyotirlinga, r.urbania, r.tempo, r.blogCharDham],
    cta: { title: "Plan your Char Dham Yatra", accent: "with us.", text: "Tell us your dates, group size and any elders travelling. We'll plan the vehicle and daily distances around them." },
  },
  {
    slug: "12-jyotirlinga-yatra",
    title: "12 Jyotirlinga Yatra from Sri Ganganagar | Road Circuits",
    description:
      "Plan the 12 Jyotirlinga Yatra from Sri Ganganagar in practical road circuits, or visit selected Jyotirlingas. Private vehicle. Ask for a plan.",
    h1: "12 Jyotirlinga Yatra from Sri Ganganagar",
    accent: "from Sri Ganganagar",
    ogTitle: "12 Jyotirlinga Yatra from Sri Ganganagar",
    crumbs: [toursCrumb, { label: "12 Jyotirlinga" }],
    eyebrow: "Regional road circuits",
    heroText:
      "The twelve Jyotirlingas are spread from the Himalayas to the southern coast. Visiting all of them by road in one trip takes many weeks, so most families do the yatra in regional circuits over several journeys. We'll help you choose.",
    image: ghats,
    imageAlt: "The ghats of Kashi (Varanasi), home of the Kashi Vishwanath Jyotirlinga",
    enquiry: "12 Jyotirlinga Yatra",
    primaryCta: "Plan My Yatra",
    whatsappCta: "WhatsApp your choice",
    whatsappText: "Hi, I'd like to plan a Jyotirlinga yatra from Sri Ganganagar",
    facts: [
      { label: "Jyotirlingas", value: "12" },
      { label: "Planned as", value: "Regional circuits" },
      { label: "Easiest start", value: "Ujjain · Omkareshwar" },
      { label: "Vehicles", value: "Innova to Traveller" },
    ],
    service: { name: "12 Jyotirlinga Yatra from Sri Ganganagar", type: "Pilgrimage tour" },
    related: [r.tours, r.charDham, r.ayodhya, r.innova, r.tempo, r.custom],
    cta: { title: "Tell us which Jyotirlingas", accent: "you'd like to visit.", text: "We'll suggest a circuit, the number of days and the right vehicle for your group." },
  },
  {
    slug: "ayodhya-tour-package",
    title: "Ayodhya Tour Package from Sri Ganganagar | Taxi & Traveller",
    description:
      "Road trip from Sri Ganganagar to Ayodhya for Ram Mandir darshan, with optional Varanasi and Prayagraj. Private vehicle, family-friendly. Get a quote.",
    h1: "Ayodhya Tour Package from Sri Ganganagar",
    accent: "from Sri Ganganagar",
    ogTitle: "Ayodhya Yatra from Sri Ganganagar",
    crumbs: [toursCrumb, { label: "Ayodhya" }],
    eyebrow: "Ram Mandir · Varanasi · Prayagraj",
    heroText:
      "Darshan at Shri Ram Janmabhoomi Mandir, Hanuman Garhi and the Saryu ghats, with your family travelling together in one private vehicle.",
    image: ayodhya,
    imageAlt: "Ram ki Paidi ghats on the Saryu river in Ayodhya",
    enquiry: "Ayodhya Tour",
    primaryCta: "Plan My Ayodhya Trip",
    whatsappCta: "WhatsApp your dates",
    whatsappText: tourWa("Ayodhya"),
    facts: [
      { label: "Duration", value: "5–9 days" },
      { label: "Each way", value: "1,000–1,100 km" },
      { label: "Add-ons", value: "Varanasi · Prayagraj" },
      { label: "Vehicles", value: "Innova to Traveller" },
    ],
    service: { name: "Ayodhya Tour Package from Sri Ganganagar", type: "Pilgrimage tour" },
    related: [r.tours, r.jyotirlinga, r.charDham, r.innova, r.urbania, r.custom],
    cta: { title: "Plan your Ayodhya yatra", accent: "with us.", text: "Send your dates and group size. We'll suggest the route, night stops and vehicle." },
  },
  {
    slug: "wedding-car-rental",
    title: "Wedding Car & Guest Transport in Sri Ganganagar",
    description:
      "Wedding cars, Tempo Travellers and Urbania for baraat, guest pickups and functions in Sri Ganganagar. One coordinated fleet. Enquire early for your dates.",
    h1: "Wedding Car Rental & Guest Transport in Sri Ganganagar",
    accent: "in Sri Ganganagar",
    ogTitle: "Wedding Transport in Sri Ganganagar",
    crumbs: [{ label: "Wedding Transportation" }],
    eyebrow: "Baraat · Guests · Functions",
    heroText:
      "From the couple's car to buses of baraatis, one operator runs every pickup across every function, so your family can focus on the celebration.",
    image: wedding,
    imageAlt: "Bride and groom in traditional Indian wedding attire",
    enquiry: "Wedding Transport",
    primaryCta: "Check Availability for My Dates",
    whatsappCta: "WhatsApp guest count",
    whatsappText: "Hi, I need wedding transport in Sri Ganganagar. Our dates are",
    facts: [
      { label: "Vehicles", value: "Cars to 26-seaters" },
      { label: "Covers", value: "Baraat · guests" },
      { label: "Airport guests", value: "Delhi pickups" },
      { label: "Book", value: "Once dates are fixed" },
    ],
    service: { name: "Wedding Car Rental & Guest Transport in Sri Ganganagar", type: "Wedding transportation" },
    related: [r.tempo, r.urbania, r.innova, r.blogWedding],
    cta: { title: "Planning a wedding", accent: "in Sri Ganganagar?", text: "Send your dates and guest count. We'll suggest a vehicle plan you can share with the family." },
  },
  {
    slug: "customized-tour-packages",
    title: "Customised Tour Packages from Sri Ganganagar | Plan Yours",
    description:
      "Tell us your destination, dates, group size and budget, and we will plan a private road trip from Sri Ganganagar around you. Request a plan.",
    h1: "Customised Tour Packages from Sri Ganganagar",
    accent: "from Sri Ganganagar",
    ogTitle: "Customised Trips from Sri Ganganagar",
    crumbs: [{ label: "Customised Tours" }],
    eyebrow: "Made around you",
    heroText:
      "No fixed itineraries, no group you don't know. Tell us where you'd like to go, and we'll plan a private road trip around your dates, your people and your budget.",
    image: travelMap,
    imageAlt: "Road map, notebook and camera laid out for planning a trip",
    enquiry: "Customised Tour",
    primaryCta: "Plan My Trip",
    primaryHref: "#planner",
    whatsappCta: "WhatsApp my idea",
    whatsappText: "Hi, I'd like a customised tour from Sri Ganganagar",
    facts: [
      { label: "Trip length", value: "Day trip to weeks" },
      { label: "Vehicle", value: "Private, with driver" },
      { label: "Route", value: "Your choice" },
      { label: "Quote", value: "Written inclusions" },
    ],
    service: { name: "Customised Tour Packages from Sri Ganganagar", type: "Custom tour planning" },
    related: [r.tours, r.book, r.kashmir, r.charDham],
    cta: { title: "Tell us your idea.", accent: "We'll plan the road.", text: "Destination, dates and group size are enough to start. We'll reply on WhatsApp." },
  },
  {
    slug: "privacy-policy",
    title: "Privacy Policy | Ganganagar Tour and Travels",
    description:
      "How we collect and use the details you share when you enquire or book with Ganganagar Tour and Travels.",
    h1: "Privacy Policy",
    ogTitle: "Privacy Policy",
    crumbs: [{ label: "Privacy Policy" }],
    eyebrow: "Your data",
    heroText: "How we collect and use the details you share when you enquire or book with us.",
    image: travelMap,
    imageAlt: "",
    enquiry: "Other",
    primaryCta: "Contact Us",
    whatsappCta: "Ask on WhatsApp",
    whatsappText: "Hi, I have a question about your privacy policy",
    related: [r.contact, r.book],
    cta: { title: "Questions about", accent: "your data?", text: "Contact us and we'll help." },
    legal: true,
  },
  {
    slug: "terms-and-cancellation",
    title: "Booking Terms & Cancellation | Ganganagar Tour and Travels",
    description:
      "Booking, payment, waiting, cancellation and refund terms for our taxis, airport transfers and tours.",
    h1: "Booking Terms & Cancellation Policy",
    ogTitle: "Booking Terms & Cancellation",
    crumbs: [{ label: "Terms" }],
    eyebrow: "Before you book",
    heroText: "Booking, payment, waiting, cancellation and refund terms for our taxis, airport transfers and tours.",
    image: travelMap,
    imageAlt: "",
    enquiry: "Other",
    primaryCta: "Contact Us",
    whatsappCta: "Ask on WhatsApp",
    whatsappText: "Hi, I have a question about your booking terms",
    related: [r.contact, r.book],
    cta: { title: "Questions about", accent: "a booking?", text: "Contact us before you travel." },
    legal: true,
  },
];

export const contentPageMap = Object.fromEntries(contentPages.map((p) => [p.slug, p])) as Record<string, ContentPage>;
export const relatedLinks = r;

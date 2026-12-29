import type { StaticImageData } from "next/image";

// Destinations & services: high-resolution photos (Unsplash License)
import airportHd from "@/assets/images/hd/delhi-airport.webp";
import manaliHd from "@/assets/images/hero/hero-manali.webp";
import ayodhya from "@/assets/images/hero/hero-ayodhya.webp";
import mahakal from "@/assets/images/hero/hero-mahakal.webp";
import kedarnath from "@/assets/images/hd/kedarnath.webp";
import kedarnathPortrait from "@/assets/images/hd/kedarnath-portrait.webp";
import dalLake from "@/assets/images/hd/dal-lake.webp";
import gulmarg from "@/assets/images/hd/gulmarg-gondola.webp";
import sonmarg from "@/assets/images/hd/sonmarg-peaks.webp";
import nainital from "@/assets/images/hd/nainital-lake.webp";
import indiaGate from "@/assets/images/hd/india-gate.webp";
import travelMap from "@/assets/images/travel-map.webp";
// Our own vehicles (real photos)
import urbania from "@/assets/images/fleet/urbania-ganganagar.webp";
import urbaniaLineup from "@/assets/images/fleet/urbania-lineup.webp";
import travellerSide from "@/assets/images/fleet/traveller-side.webp";
import travellerLarge from "@/assets/images/fleet/traveller-large.webp";
import sevenSeater from "@/assets/images/fleet/seven-seater.webp";
import kia from "@/assets/images/fleet/kia-carens.webp";
import weddingInnova from "@/assets/images/fleet/wedding-innova.webp";
import innova from "@/assets/images/hd/innova-crysta.webp"; // Stock HD Innova (Unsplash), chosen by the owner
// ⚠️ Stock photo: replace with a photo of your own sedan
import sedan from "@/assets/images/sedan.webp";
// Trip video posters (frames from the videos in /public)
import videoPoster1 from "@/assets/images/reviews/urbania-tour-video1.webp";
import videoPoster2 from "@/assets/images/reviews/urbania-tour-video2.webp";
import videoPoster3 from "@/assets/images/reviews/urbania-trip-video-tour.webp";

/* ------------------------------------------------------------------ */
/* Enquiry types: shown in the enquiry popup's "Enquiry for" dropdown   */
/* ------------------------------------------------------------------ */
export const enquiryTypes = [
  "Delhi Airport Drop",
  "Delhi Airport Pickup",
  "Sri Ganganagar to Delhi Taxi",
  "Outstation Taxi",
  "Sedan Taxi",
  "Innova / 7-Seater",
  "Tempo Traveller on Rent",
  "Force Urbania on Rent",
  "Kashmir Tour",
  "Manali Tour",
  "Nainital Tour",
  "Char Dham Yatra",
  "4 Dham Yatra",
  "Ayodhya Tour",
  "12 Jyotirlinga Yatra",
  "Wedding Transport",
  "Group Travel",
  "Customised Tour",
  "Other",
];

/* ------------------------------------------------------------------ */
/** `match`: other pages that highlight the same menu item. */
export const navLinks: { label: string; href: string; match?: string[] }[] = [
  {
    label: "Delhi Airport",
    href: "/sri-ganganagar-to-delhi-airport-taxi/",
    match: ["/airport-taxi/", "/delhi-airport-to-sri-ganganagar-taxi/"],
  },
  {
    label: "Services",
    href: "/services/",
    match: ["/outstation-taxi/", "/sri-ganganagar-to-delhi-taxi/", "/wedding-car-rental/", "/customized-tour-packages/"],
  },
  {
    label: "Tours",
    href: "/tour-packages/",
    match: [
      "/kashmir-tour-package/",
      "/manali-tour-package/",
      "/nainital-tour-package/",
      "/char-dham-yatra-package/",
      "/12-jyotirlinga-yatra/",
      "/ayodhya-tour-package/",
    ],
  },
  {
    label: "Fleet",
    href: "/fleet/",
    match: ["/tempo-traveller-on-rent/", "/force-urbania-on-rent/", "/innova-on-rent/", "/sedan-taxi/"],
  },
  { label: "Blog", href: "/blog/" },
  { label: "About", href: "/about-us/" },
  { label: "Contact", href: "/contact-us/" },
];

/* ------------------------------------------------------------------ */
export type Service = {
  title: string;
  text: string;
  image: StaticImageData;
  enquiry: string;
  tag: string;
  /** Service page */
  href: string;
};

export const services: Service[] = [
  {
    title: "Airport Transfers",
    href: "/sri-ganganagar-to-delhi-airport-taxi/",
    text: "Private pickups and drops for Delhi IGI Airport, planned around your flight time and luggage.",
    image: airportHd,
    enquiry: "Delhi Airport Drop",
    tag: "Most booked",
  },
  {
    title: "Outstation Taxi",
    href: "/outstation-taxi/",
    text: "One-way drops and round trips from Sri Ganganagar across Rajasthan, Punjab, Haryana and Delhi.",
    image: indiaGate,
    enquiry: "Outstation Taxi",
    tag: "One-way · Round trip",
  },
  {
    title: "Holiday Tours",
    href: "/tour-packages/",
    text: "Road trips to Kashmir, Manali and Nainital with your own vehicle and a flexible daily plan.",
    image: manaliHd,
    enquiry: "Customised Tour",
    tag: "Hills",
  },
  {
    title: "Pilgrimage Tours",
    href: "/tour-packages/#pilgrimage",
    text: "Char Dham, Ayodhya and Jyotirlinga yatras with vehicles suited to mountain roads and elderly travellers.",
    image: kedarnath,
    enquiry: "Char Dham Yatra",
    tag: "Yatra",
  },
  {
    title: "Wedding Transport",
    href: "/wedding-car-rental/",
    text: "Cars for the couple, Travellers for guests, and one coordinator for every pickup on the big day.",
    image: weddingInnova,
    enquiry: "Wedding Transport",
    tag: "Baraat · Guests",
  },
  {
    title: "Customised Trips",
    href: "/customized-tour-packages/",
    text: "Your dates, your budget, your stops. Tell us the idea and we'll plan the route.",
    image: travelMap,
    enquiry: "Customised Tour",
    tag: "Made for you",
  },
  {
    title: "Group Travel",
    href: "/tempo-traveller-on-rent/",
    text: "Family functions, office outings and team trips in Tempo Travellers or Force Urbania.",
    image: urbaniaLineup,
    enquiry: "Group Travel",
    tag: "8 – 26 people",
  },
  {
    title: "Vehicle Rental",
    href: "/fleet/",
    text: "Chauffeur-driven cars and group vehicles on rent, by the day or for the whole trip.",
    image: urbania,
    enquiry: "Outstation Taxi",
    tag: "With driver",
  },
];

/* ------------------------------------------------------------------ */
export type Destination = {
  name: string;
  text: string;
  image: StaticImageData;
  days: string;
  kind: "Hills" | "Pilgrimage";
  enquiry: string;
  cta: string;
  /** Tour page for this destination */
  href: string;
};

export const destinations: Destination[] = [
  {
    name: "Kashmir",
    href: "/kashmir-tour-package/",
    text: "Srinagar's Dal Lake, Gulmarg's meadows and Sonmarg's glaciers in one unhurried road trip.",
    image: dalLake,
    days: "8–10 days",
    kind: "Hills",
    enquiry: "Kashmir Tour",
    cta: "Plan Kashmir Trip",
  },
  {
    name: "Gulmarg",
    href: "/kashmir-tour-package/#gulmarg",
    text: "Gondola rides, snow in winter and wildflower meadows in summer, part of your Kashmir trip.",
    image: gulmarg,
    days: "With Kashmir",
    kind: "Hills",
    enquiry: "Kashmir Tour",
    cta: "Explore Gulmarg",
  },
  {
    name: "Sonmarg",
    href: "/kashmir-tour-package/#sonmarg",
    text: "The “meadow of gold”, gateway to the Thajiwas Glacier and the high Sindh valley.",
    image: sonmarg,
    days: "With Kashmir",
    kind: "Hills",
    enquiry: "Kashmir Tour",
    cta: "Explore Sonmarg",
  },
  {
    name: "Manali",
    href: "/manali-tour-package/",
    text: "Solang Valley, the Atal Tunnel and old-town cafés, a favourite family hill escape.",
    image: manaliHd,
    days: "6–7 days",
    kind: "Hills",
    enquiry: "Manali Tour",
    cta: "Plan Manali Trip",
  },
  {
    name: "Nainital",
    href: "/nainital-tour-package/",
    text: "Boat rides on Naini Lake and calm drives to Bhimtal and Sattal in the Kumaon hills.",
    image: nainital,
    days: "5–6 days",
    kind: "Hills",
    enquiry: "Nainital Tour",
    cta: "Plan Nainital Trip",
  },
  {
    name: "Char Dham",
    href: "/char-dham-yatra-package/",
    text: "Yamunotri, Gangotri, Kedarnath and Badrinath, with a vehicle and driver for the whole yatra.",
    image: kedarnathPortrait,
    days: "12–14 days",
    kind: "Pilgrimage",
    enquiry: "Char Dham Yatra",
    cta: "Plan Your Yatra",
  },
  {
    name: "Ayodhya",
    href: "/ayodhya-tour-package/",
    text: "Darshan at Shri Ram Janmabhoomi Mandir, Hanuman Garhi and the Saryu ghats.",
    image: ayodhya,
    days: "5–9 days",
    kind: "Pilgrimage",
    enquiry: "Ayodhya Tour",
    cta: "Plan Ayodhya Trip",
  },
  {
    name: "12 Jyotirlinga",
    href: "/12-jyotirlinga-yatra/",
    text: "Visit the Jyotirlingas in practical regional circuits, or choose the ones that matter most to you.",
    image: mahakal,
    days: "Circuits",
    kind: "Pilgrimage",
    enquiry: "12 Jyotirlinga Yatra",
    cta: "See Yatra Options",
  },
];

/* ------------------------------------------------------------------ */
/* Fleet: ⚠️ replace stand-in photos with real photos of your vehicles */
/* ------------------------------------------------------------------ */
export type Vehicle = {
  name: string;
  text: string;
  idealFor: string;
  seats: string;
  image: StaticImageData;
  enquiry: string;
  features: string[];
  /** Detail page for this vehicle */
  href: string;
  /** CSS object-position, keeps the vehicle in frame */
  position?: string;
};

export const fleet: Vehicle[] = [
  {
    name: "Sedan",
    href: "/sedan-taxi/",
    text: "A comfortable, fuel-efficient car for small groups and long highway runs.",
    idealFor: "Couples, business trips, airport drops with 2–3 bags",
    seats: "Up to 4",
    image: sedan,
    enquiry: "Sedan Taxi",
    features: ["AC", "2 large + 2 cabin bags", "Economical"],
  },
  {
    name: "7-Seater Car",
    href: "/innova-on-rent/",
    text: "Extra seats and boot space without stepping up to a van.",
    idealFor: "Families of 5–6, airport runs with more bags",
    seats: "6–7",
    image: sevenSeater,
    position: "50% 50%",
    enquiry: "Innova / 7-Seater",
    features: ["Three rows", "More boot space", "Family size"],
  },
  {
    name: "Toyota Innova",
    href: "/innova-on-rent/",
    text: "The family favourite for long distances: roomy, smooth and dependable.",
    idealFor: "Delhi Airport drops, hill trips, elderly passengers",
    seats: "6–7",
    image: innova,
    position: "50% 60%",
    enquiry: "Innova / 7-Seater",
    features: ["Long-distance comfort", "Easy entry for elders", "Smooth ride"],
  },
  {
    name: "Kia Carens",
    href: "/innova-on-rent/",
    text: "A modern, comfortable option for families.",
    idealFor: "Family trips, outstation drives",
    seats: "Family",
    image: kia,
    position: "50% 60%",
    enquiry: "Innova / 7-Seater",
    features: ["Modern cabin", "Comfortable seats", "Outstation ready"],
  },
  {
    name: "Tempo Traveller",
    href: "/tempo-traveller-on-rent/",
    text: "The go-to vehicle for group travel, with a high roof and space for luggage.",
    idealFor: "Pilgrimages, weddings, family groups",
    seats: "Group",
    image: travellerSide,
    position: "50% 52%",
    enquiry: "Tempo Traveller on Rent",
    features: ["High roof", "Group seating", "Luggage area"],
  },
  {
    name: "Force Urbania",
    href: "/force-urbania-on-rent/",
    text: "A newer-generation premium van with a smoother ride and a more car-like cabin.",
    idealFor: "Premium group trips, airport groups, Char Dham",
    seats: "Premium",
    image: urbania,
    enquiry: "Force Urbania on Rent",
    features: ["Premium cabin", "Quieter ride", "Large windows"],
  },
  {
    name: "Large Group Vehicle",
    href: "/tempo-traveller-on-rent/",
    text: "For big parties travelling together, in one vehicle with one driver.",
    idealFor: "Baraat, wedding guests, large yatra groups",
    seats: "Up to 26",
    image: travellerLarge,
    position: "50% 46%",
    enquiry: "Group Travel",
    features: ["Up to 26 passengers", "One group, one vehicle", "Long routes"],
  },
];

/** Quick vehicle chooser (from the fleet hub content) */
export function suggestVehicle(people: number, bags: number) {
  if (people <= 3 && bags <= 3)
    return { name: "Sedan", why: "Comfortable and economical on highways." };
  if (people <= 4)
    return {
      name: "7-Seater or Innova",
      why: "A sedan boot fills fast once you have 4 suitcases.",
    };
  if (people <= 7)
    return {
      name: "Innova / 7-Seater / Kia",
      why: "Three rows, with room for elders and luggage.",
    };
  if (people <= 12)
    return {
      name: "Force Urbania or Tempo Traveller",
      why: "One vehicle keeps the whole group together.",
    };
  return {
    name: "Larger Tempo Traveller / group vehicle",
    why: "Built for weddings, yatra groups and outings.",
  };
}

/* ------------------------------------------------------------------ */
export const whyUs = [
  {
    title: "Safety comes first",
    text: "Planned rest stops on long routes, and vehicles checked before outstation trips.",
  },
  {
    title: "Comfortable journeys",
    text: "Clean vehicles and seats sized for 7–8 hours on the road, not just city hops.",
  },
  {
    title: "A vehicle for every group",
    text: "From a 4-seat sedan to a 26-seat Traveller, so you never split a group across operators.",
  },
  {
    title: "Trips planned around you",
    text: "Your timings, stops and pace. We plan the route instead of selling a fixed package.",
  },
  {
    title: "Family-friendly",
    text: "Space for elders, children and luggage, with flexible breaks on long drives.",
  },
  {
    title: "Booking is easy",
    text: "Call, WhatsApp or fill a short form, and get a quote you can actually understand.",
  },
];

export const bookingSteps = [
  {
    title: "Share your trip",
    text: "Pickup, drop, date, time and number of passengers, by form, call or WhatsApp.",
  },
  {
    title: "Get a clear quote",
    text: "We suggest a vehicle and send a quote that explains tolls, taxes and any extras.",
  },
  {
    title: "Confirm your booking",
    text: "Confirm the vehicle and pickup time, and receive your booking confirmation.",
  },
  {
    title: "Travel easy",
    text: "Your driver's name and number are shared before pickup.",
  },
];

/* ------------------------------------------------------------------ */
/* Trip videos: files live in /public. Add more by putting the .mp4 in   */
/* /public and a poster frame in /assets/images/reviews.                 */
/* ------------------------------------------------------------------ */
export type VideoReview = {
  name: string;
  trip: string;
  poster: StaticImageData;
  video?: string;
};

export const videoReviews: VideoReview[] = [
  { name: "Force Urbania", trip: "Group tour from Sri Ganganagar", poster: videoPoster1, video: "/urbania-tour-video1.mp4" },
  { name: "Force Urbania", trip: "A closer look at our Urbania", poster: videoPoster2, video: "/urbania-tour-video2.mp4" },
  { name: "On the road", trip: "Urbania on a group trip", poster: videoPoster3, video: "/urbania-trip-video-tour.mp4" },
];

/* ------------------------------------------------------------------ */
export const faqs = [
  {
    q: "How far is Delhi Airport from Sri Ganganagar?",
    a: "By road it is roughly 400–430 km, depending on your exact pickup point and terminal. Driving time is usually 7 to 8 hours, plus breaks, and longer in traffic or winter fog.",
    link: { href: "/blog/sri-ganganagar-to-delhi-airport-distance-travel-time/", label: "See the distance and route guide." },
  },
  {
    q: "How early should I leave Sri Ganganagar for my flight?",
    a: "Add up the driving time (7–8 hrs), breaks (about 1 hr), a safety buffer (1–2 hrs, more in December–January fog) and the airline's check-in time, which is typically longer for international flights. Share your flight time with us and we'll suggest a pickup time.",
    link: { href: "/blog/how-early-to-leave-sri-ganganagar-for-delhi-airport/", label: "Work out your pickup time." },
  },
  {
    q: "What does a taxi from Sri Ganganagar to Delhi Airport cost?",
    a: "It depends on the vehicle, one-way or return, tolls, interstate taxes, parking, and night or waiting time. We don't quote one number for everyone. Send your details on WhatsApp and you'll get a quote that shows what's included.",
  },
  {
    q: "Can your taxis enter Delhi between November and January?",
    a: "Delhi restricts entry for many vehicles registered outside Delhi that are below BS-VI emission standards during its winter pollution period (1 Nov 2026 – 31 Jan 2027). Tell us your travel date and we'll confirm the vehicle meets the current rules before you book.",
    link: { href: "/blog/delhi-winter-vehicle-entry-rules-outstation-taxi/", label: "Read Delhi's winter entry rules." },
  },
  {
    q: "Do you pick up from Delhi Airport as well?",
    a: "Yes. We arrange pickups from IGI Airport (T1, T2 and T3) to Sri Ganganagar. Share your flight number and we'll plan around your arrival time.",
    link: { href: "/delhi-airport-to-sri-ganganagar-taxi/", label: "Book a Delhi Airport pickup." },
  },
  {
    q: "Which vehicle should I book for a family of 6 with luggage?",
    a: "Usually an Innova or another 7-seater. With heavy luggage, or 7 or more people, a Tempo Traveller or Force Urbania is more comfortable. Tell us your bag count and we'll suggest the right size.",
  },
  {
    q: "Do you arrange Char Dham, Kashmir and Manali trips?",
    a: "Yes, as private road trips from Sri Ganganagar with a vehicle and driver for the full journey. Tell us what you need and we'll list every inclusion in writing before you confirm.",
  },
  {
    q: "Is a driver included in every booking?",
    a: "Yes. All our vehicles are chauffeur-driven.",
  },
  {
    q: "How do I book?",
    a: "Call us, message us on WhatsApp, or fill in the quick form. We'll confirm the vehicle, quote and pickup time.",
  },
];

/* ------------------------------------------------------------------ */
/* About page: team. The "Meet the team" section only shows once at     */
/* least one real person is added (with their consent), e.g.            */
/*   { name: "Name", role: "Founder", bio: "...", photo: ownerPhoto }   */
/* ------------------------------------------------------------------ */
export type TeamMember = { name: string; role: string; bio: string; photo: StaticImageData };
export const team: TeamMember[] = [];

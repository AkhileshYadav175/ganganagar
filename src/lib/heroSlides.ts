import type { StaticImageData } from "next/image";
import airport from "@/assets/images/hero/hero-airport.webp";
import puri from "@/assets/images/hero/hero-puri.webp";
import sonmarg from "@/assets/images/hd/sonmarg-meadow.webp";
import manali from "@/assets/images/hero/hero-manali.webp";
import kedarnath from "@/assets/images/hd/kedarnath.webp";
import ghats from "@/assets/images/hd/varanasi-ghats-wide.webp";
import mahakal from "@/assets/images/hero/hero-mahakal.webp";
import ayodhya from "@/assets/images/hero/hero-ayodhya.webp";
import wedding from "@/assets/images/hero/hero-wedding.webp";

/**
 * Home page hero slides, shown in this order.
 * New photos in /assets/images/hero/ are from Unsplash (Unsplash License: free
 * for commercial use). Swap any `image` for your own photo when you have one.
 */
export type HeroSlide = {
  id: string;
  /** Short label for the slide tabs */
  tab: string;
  kicker: string;
  title: string;
  /** Second line, shown in italic serif */
  accent: string;
  text: string;
  /** Places / highlights, shown as chips */
  stops: string[];
  /** Small badge next to the chips, e.g. trip length */
  badge: string;
  cta: string;
  /** Pre-selected enquiry type in the popup */
  enquiry: string;
  whatsapp: string;
  image: StaticImageData;
  /** Optional portrait photo for phones */
  mobileImage?: StaticImageData;
  alt: string;
  /** CSS object-position for the photo */
  position?: string;
};

export const heroSlides: HeroSlide[] = [
  {
    id: "airport",
    tab: "Delhi Airport",
    kicker: "Special Airport Service · Delhi IGI",
    title: "Sri Ganganagar to Delhi Airport,",
    accent: "timed to your flight.",
    text: "Private, chauffeur-driven drops and pickups for Terminal 1, 2 and 3. We plan your pickup from your flight time, so you reach with time to spare.",
    stops: ["Door-to-door pickup", "T1 · T2 · T3", "Airport pickups too"],
    badge: "4 to 26 seats",
    cta: "Book Airport Taxi",
    enquiry: "Delhi Airport Drop",
    whatsapp: "Hi, I need a Delhi Airport taxi from Sri Ganganagar",
    image: airport,
    alt: "Passenger jet at an airport gate at sunset",
    position: "50% 60%",
  },
  {
    id: "4-dham",
    tab: "4 Dham",
    kicker: "Pilgrimage · The four sacred dhams",
    title: "4 Dham Yatra,",
    accent: "Badrinath to Rameswaram.",
    text: "Badrinath, Dwarka, Jagannath Puri and Rameswaram. Plan the full yatra or one dham at a time, with a comfortable vehicle and a driver you can trust.",
    stops: ["Badrinath", "Dwarka", "Jagannath Puri", "Rameswaram"],
    badge: "Your dates, your pace",
    cta: "Plan 4 Dham Yatra",
    enquiry: "4 Dham Yatra",
    whatsapp: "Hi, I'd like to plan a 4 Dham Yatra",
    image: puri,
    alt: "Jagannath Temple in Puri decorated with flowers, one of the four dhams",
    position: "50% 45%",
  },
  {
    id: "kashmir",
    tab: "Kashmir",
    kicker: "Hill holiday · Jammu & Kashmir",
    title: "Kashmir,",
    accent: "Sonmarg & Gulmarg.",
    text: "Shikara rides on Dal Lake, the Gulmarg gondola and Sonmarg's glaciers, in one unhurried road trip from Sri Ganganagar with your own vehicle.",
    stops: ["Srinagar", "Dal Lake", "Gulmarg", "Sonmarg"],
    badge: "8–10 days",
    cta: "Plan Kashmir Trip",
    enquiry: "Kashmir Tour",
    whatsapp: "Hi, I'd like to plan a Kashmir, Sonmarg and Gulmarg trip",
    image: sonmarg,
    alt: "Horse grazing in a green meadow below the snow peaks of Sonmarg, Kashmir",
    position: "50% 45%",
  },
  {
    id: "manali-nainital",
    tab: "Manali · Nainital",
    kicker: "Hill holiday · Himachal & Uttarakhand",
    title: "Manali",
    accent: "& Nainital.",
    text: "Snow at Solang Valley, the drive through Atal Tunnel and boat rides on Naini Lake. Pick one hill escape or both, and travel at your own pace.",
    stops: ["Solang Valley", "Atal Tunnel", "Naini Lake", "Bhimtal"],
    badge: "5–7 days",
    cta: "Plan Hill Trip",
    enquiry: "Manali Tour",
    whatsapp: "Hi, I'd like to plan a Manali / Nainital trip",
    image: manali,
    alt: "Manali town below snow-covered Himalayan peaks",
    position: "50% 50%",
  },
  {
    id: "char-dham",
    tab: "Char Dham",
    kicker: "Pilgrimage · Uttarakhand",
    title: "Char Dham Yatra",
    accent: "in the Himalayas.",
    text: "Yamunotri, Gangotri, Kedarnath and Badrinath, with a hill-experienced driver and a vehicle suited to mountain roads and elderly travellers.",
    stops: ["Yamunotri", "Gangotri", "Kedarnath", "Badrinath"],
    badge: "12–14 days",
    cta: "Plan Char Dham Yatra",
    enquiry: "Char Dham Yatra",
    whatsapp: "Hi, I'd like to plan a Char Dham Yatra",
    image: kedarnath,
    alt: "Kedarnath Temple with snow mountains behind it",
    position: "50% 40%",
  },
  {
    id: "jyotirlinga",
    tab: "12 Jyotirlinga",
    kicker: "Pilgrimage · Shiva's holy shrines",
    title: "12 Jyotirlinga",
    accent: "Yatra.",
    text: "From Kashi Vishwanath to Mahakaleshwar and Somnath. Cover all twelve in practical regional circuits, or only the ones that matter most to you.",
    stops: ["Kashi Vishwanath", "Mahakaleshwar", "Omkareshwar", "Somnath"],
    badge: "Regional circuits",
    cta: "Plan Jyotirlinga Yatra",
    enquiry: "12 Jyotirlinga Yatra",
    whatsapp: "Hi, I'd like to plan a 12 Jyotirlinga Yatra",
    image: ghats,
    mobileImage: mahakal,
    alt: "Jyotirlinga temple towns: the ghats of Kashi (Varanasi) and Mahakaleshwar in Ujjain",
    position: "50% 50%",
  },
  {
    id: "ayodhya",
    tab: "Ayodhya",
    kicker: "Pilgrimage · Uttar Pradesh",
    title: "Ayodhya,",
    accent: "Ram Mandir darshan.",
    text: "Darshan at Shri Ram Janmabhoomi Mandir, Hanuman Garhi and the Saryu ghats at Ram ki Paidi, in a comfortable family vehicle all the way.",
    stops: ["Ram Janmabhoomi", "Hanuman Garhi", "Ram ki Paidi", "Saryu Aarti"],
    badge: "5–9 days",
    cta: "Plan Ayodhya Trip",
    enquiry: "Ayodhya Tour",
    whatsapp: "Hi, I'd like to plan an Ayodhya trip",
    image: ayodhya,
    alt: "Ram ki Paidi ghats on the Saryu river in Ayodhya",
    position: "50% 55%",
  },
  {
    id: "wedding",
    tab: "Wedding",
    kicker: "Weddings · Sri Ganganagar",
    title: "Wedding cars",
    accent: "for your big day.",
    text: "A decorated car for the couple, Tempo Travellers and Urbanias for the baraat and guests, and one coordinator for every pickup.",
    stops: ["Decorated couple car", "Baraat & guests", "On-time pickups"],
    badge: "Pre-book your dates",
    cta: "Book Wedding Cars",
    enquiry: "Wedding Transport",
    whatsapp: "Hi, I'd like to book cars for a wedding",
    image: wedding,
    alt: "Bride and groom in traditional Indian wedding attire",
    position: "50% 35%",
  },
];

import Link from "next/link";
import { ArrowRight, Camera, FileCheck2, MessageCircle, UserRound } from "@/components/ui/icons";
import urbania from "@/assets/images/fleet/urbania-ganganagar.webp";
import { pageMeta, serviceSchema } from "@/lib/seo";
import { whatsappUrl } from "@/lib/site";
import PageHero from "@/components/ui/PageHero";
import JsonLd from "@/components/ui/JsonLd";
import SectionHeading from "@/components/ui/SectionHeading";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import EnquiryTrigger from "@/components/enquiry/EnquiryTrigger";
import FleetCards from "@/components/sections/FleetCards";
import VehicleChooser from "@/components/sections/VehicleChooser";
import Faq from "@/components/sections/Faq";
import FinalCta from "@/components/sections/FinalCta";

export const metadata = pageMeta({
  title: "Our Fleet | Sedan, Innova, Tempo Traveller & Urbania",
  description:
    "See our vehicles in Sri Ganganagar, from 4-seat sedans and 7-seaters to Tempo Travellers, Force Urbania and group vehicles up to 26 seats.",
  path: "/fleet/",
  ogTitle: "Our Fleet - 4 to 26 Seater Vehicles",
});

const chooser = [
  { group: "1–3 people, light luggage", vehicle: "Sedan", why: "Comfortable and economical on highways", href: "/sedan-taxi/" },
  { group: "4 people + airport luggage", vehicle: "7-seater or Innova", why: "A sedan boot fills fast with 4 suitcases", href: "/innova-on-rent/" },
  { group: "5–7 people", vehicle: "Innova / 7-seater / Kia", why: "Three rows, room for elders", href: "/innova-on-rent/" },
  { group: "8–12 people", vehicle: "Force Urbania or Tempo Traveller", why: "One vehicle keeps the group together", href: "/force-urbania-on-rent/" },
  { group: "13–26 people", vehicle: "Larger Tempo Traveller / group vehicle", why: "Weddings, yatra groups, outings", href: "/tempo-traveller-on-rent/" },
];

const standard = [
  { icon: UserRound, title: "Driver included", text: "Every vehicle is chauffeur-driven. No self-drive." },
  { icon: FileCheck2, title: "Quote explained first", text: "Tolls, taxes and extras are spelled out before you confirm." },
  { icon: Camera, title: "See the exact vehicle", text: "Ask on WhatsApp for current photos before you book." },
  { icon: MessageCircle, title: "One number to call", text: "Before, during and after the trip." },
];

const fleetFaqs = [
  {
    q: "Which vehicle should I book for a family of 6 with luggage?",
    a: "Usually an Innova or another 7-seater. With heavy luggage, or 7 or more people, a Tempo Traveller or Force Urbania is more comfortable.",
  },
  {
    q: "Is a driver included in every booking?",
    a: "Yes. All our vehicles are chauffeur-driven.",
  },
  {
    q: "Can I see the exact vehicle before booking?",
    a: "Yes. Ask on WhatsApp and we'll send current photos of the vehicle for your date.",
  },
  {
    q: "Do you have vehicles for large groups?",
    a: "Yes, Tempo Travellers and group vehicles for up to 26 passengers. Tell us your group size and we'll confirm the configuration.",
  },
];

export default function FleetPage() {
  return (
    <>
      <JsonLd
        data={serviceSchema(
          "Car rental with driver in Sri Ganganagar",
          "Chauffeur-driven vehicle rental",
          "/fleet/",
          "Chauffeur-driven sedans, 7-seaters, Tempo Travellers and Force Urbania from Sri Ganganagar, for 4 to 26 passengers.",
        )}
      />
      <PageHero
        image={urbania}
        imageAlt="Our Force Urbania in Sri Ganganagar"
        crumbs={[{ label: "Fleet" }]}
        eyebrow="Car rental with driver"
        titleLead="Our Fleet:"
        titleAccent="4-Seater to 26-Seater Vehicles"
        text="Every vehicle comes with a driver, and every booking starts with one question: how many people and how many bags? Use the guide below, or just tell us your group and we'll recommend the right size."
      >
        <EnquiryTrigger subject="Group Travel" className="btn btn-primary group !px-7 !py-4">
          Help me choose
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
        </EnquiryTrigger>
        <a
          href={whatsappUrl("Hi, which vehicle do I need? Group size: __, bags: __")}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-glass !px-7 !py-4"
        >
          <WhatsAppIcon className="size-5" /> WhatsApp group size
        </a>
      </PageHero>

      {/* Chooser table + interactive chooser */}
      <section className="container-x mt-20 sm:mt-28">
        <SectionHeading
          eyebrow="Quick vehicle chooser"
          title={
            <>
              Match the vehicle to <span className="text-saffron-600">your group</span>
            </>
          }
          text="Going one size up is often cheaper than an uncomfortable 8-hour ride."
        />
        <div className="mt-10 grid gap-5 lg:grid-cols-[1fr_360px]">
          <div data-stagger className="overflow-hidden rounded-2xl border border-ink/5 bg-white">
            {chooser.map((c) => (
              <Link
                key={c.group}
                href={c.href}
                className="group grid gap-1 border-b border-ink/5 px-6 py-5 transition last:border-0 hover:bg-cream/70 sm:grid-cols-[1fr_1.2fr_auto] sm:items-center sm:gap-6"
              >
                <span className="text-sm font-medium text-ink/55">{c.group}</span>
                <span>
                  <span className="block font-semibold">{c.vehicle}</span>
                  <span className="block text-sm text-ink/55">{c.why}</span>
                </span>
                <span className="arrow-chip hidden size-10 place-items-center rounded-full bg-cream sm:grid">
                  <ArrowRight className="size-4" />
                </span>
              </Link>
            ))}
          </div>
          <VehicleChooser />
        </div>
      </section>

      {/* All vehicles */}
      <section className="container-x mt-20 sm:mt-28">
        <SectionHeading
          eyebrow="Vehicles"
          title={
            <>
              Every vehicle, <span className="text-saffron-600">chauffeur-driven</span>
            </>
          }
          text="Tap a vehicle for details, seating and pricing, or get a quote straight away."
        />
        <div className="mt-10">
          <FleetCards />
        </div>
      </section>

      {/* Standard with every booking */}
      <section className="container-x mt-20 sm:mt-28">
        <div className="rounded-2xl bg-ink p-7 text-white sm:p-12">
          <h2 data-reveal className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Standard with <span className="text-saffron-300">every booking</span>
          </h2>
          <div data-stagger className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {standard.map(({ icon: Icon, title, text }) => (
              <div
                key={title}
                className="group rounded-xl border border-white/10 bg-white/[0.04] p-6 transition duration-500 hover:border-saffron/40"
              >
                <span className="grid size-11 place-items-center rounded-2xl bg-saffron/15 text-saffron-300 transition duration-500 group-hover:bg-saffron group-hover:text-white">
                  <Icon className="size-5" />
                </span>
                <h3 className="mt-5 font-semibold">{title}</h3>
                <p className="mt-2 text-sm text-white/60">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Faq items={fleetFaqs} text="Seats, luggage and drivers: what people ask before choosing a vehicle." />
      <FinalCta marquee={false} />
    </>
  );
}

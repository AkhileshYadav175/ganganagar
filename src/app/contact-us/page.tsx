import Link from "next/link";
import { ArrowRight, Clock, Mail, MapPin, Phone, PlaneTakeoff } from "@/components/ui/icons";
import office from "@/assets/images/fleet/office.webp";
import { pageMeta } from "@/lib/seo";
import { site, telUrl, whatsappUrl } from "@/lib/site";
import PageHero from "@/components/ui/PageHero";
import MapEmbed from "@/components/ui/MapEmbed";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import ContactForm from "@/components/pages/ContactForm";
import EnquiryTrigger from "@/components/enquiry/EnquiryTrigger";
import FinalCta from "@/components/sections/FinalCta";

export const metadata = pageMeta({
  title: "Contact Us | Taxi Booking in Sri Ganganagar",
  description:
    "Call, WhatsApp or visit us in Sri Ganganagar to book a taxi, Delhi Airport transfer, tour or wedding vehicle. Phone, address and office hours.",
  path: "/contact-us/",
  ogTitle: "Contact Ganganagar Tour and Travels",
});

const channels = [
  {
    icon: Phone,
    label: "Call us",
    value: site.phoneDisplay,
    note: "Fastest for urgent bookings",
    href: telUrl,
    tone: "bg-saffron text-white",
  },
  {
    icon: WhatsAppIcon,
    label: "WhatsApp",
    value: "Chat with us",
    note: "Send your route & date",
    href: whatsappUrl("Hi, I'd like to book a taxi from Sri Ganganagar"),
    external: true,
    tone: "bg-whatsapp text-white",
  },
  {
    icon: Mail,
    label: "Email",
    value: site.email,
    note: "For group & wedding plans",
    href: `mailto:${site.email}`,
    tone: "bg-ink text-white",
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        image={office}
        imageAlt="Our office in Sri Ganganagar"
        imagePosition="50% 40%"
        crumbs={[{ label: "Contact Us" }]}
        eyebrow="Get in touch"
        titleLead="Contact"
        titleAccent={site.name}
        text="Booking a Delhi Airport transfer, an outstation taxi, a tour or wedding transport? Call or WhatsApp us with your route, date and number of travellers, and we'll come back with a clear quote."
      >
        <a href={telUrl} className="btn btn-primary !px-7 !py-4">
          <Phone className="size-4" /> Call {site.phoneDisplay}
        </a>
        <a
          href={whatsappUrl("Hi, I'd like to book a taxi from Sri Ganganagar")}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-whatsapp !px-7 !py-4"
        >
          <WhatsAppIcon className="size-5" /> WhatsApp
        </a>
      </PageHero>

      {/* Channels */}
      <section className="container-x relative z-10 -mt-10 sm:-mt-12">
        <div data-stagger className="grid gap-4 md:grid-cols-3">
          {channels.map(({ icon: Icon, label, value, note, href, external, tone }) => (
            <a
              key={label}
              href={href}
              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="group flex items-center gap-4 rounded-2xl bg-white p-5 shadow-sm transition duration-500 sm:p-6"
            >
              <span
                className={`grid size-14 shrink-0 place-items-center rounded-2xl transition duration-500 group-hover:rotate-[-8deg] ${tone}`}
              >
                <Icon className="size-6" />
              </span>
              <span className="min-w-0">
                <span className="block text-xs font-semibold text-ink/45">{label}</span>
                <span className="block truncate text-lg font-semibold">{value}</span>
                <span className="block text-sm text-ink/55">{note}</span>
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* Form + office */}
      <section className="container-x mt-16 sm:mt-24">
        <div className="grid gap-5 lg:grid-cols-[1.15fr_1fr]">
          <div data-reveal>
            <ContactForm />
          </div>

          <div className="grid gap-5">
            <div data-reveal className="rounded-2xl bg-ink p-7 text-white sm:p-9">
              <p className="eyebrow !text-saffron-300">Office</p>
              <h2 className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl">
                Visit us in <span className="text-saffron-300">Sri Ganganagar</span>
              </h2>
              <ul className="mt-6 space-y-4 text-sm text-white/75">
                <li className="flex gap-3">
                  <MapPin className="mt-0.5 size-5 shrink-0 text-saffron-300" />
                  <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                    {site.address}
                  </a>
                </li>
                <li className="flex gap-3">
                  <Clock className="mt-0.5 size-5 shrink-0 text-saffron-300" />
                  {site.hours}
                </li>
              </ul>
              <a
                href={site.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-light group mt-7 w-full sm:w-fit"
              >
                Get directions
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
            <div data-reveal>
              <MapEmbed className="h-[300px] lg:h-full lg:min-h-[280px]" />
            </div>
          </div>
        </div>
      </section>

      {/* Most booked */}
      <section className="container-x mt-16 sm:mt-24">
        <div
          data-reveal
          className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-saffron/25 bg-saffron/10 p-7 sm:p-10 md:flex-row md:items-center"
        >
          <div className="flex items-start gap-4">
            <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-saffron text-white">
              <PlaneTakeoff className="size-6" />
            </span>
            <div>
              <h2 className="text-2xl font-semibold tracking-tight">Flying from Delhi?</h2>
              <p className="mt-1 max-w-xl text-ink/65">
                Sri Ganganagar ↔ Delhi IGI Airport is our most-booked route. Share your flight time and terminal,
                and we&apos;ll plan the pickup with a buffer for traffic and fog.
              </p>
            </div>
          </div>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <EnquiryTrigger subject="Delhi Airport Drop" className="btn btn-dark">
              Book airport taxi
            </EnquiryTrigger>
            <Link href="/sri-ganganagar-to-delhi-airport-taxi/" className="btn btn-outline">
              Book your Sri Ganganagar to Delhi Airport taxi
            </Link>
          </div>
        </div>
      </section>

      <FinalCta marquee={false} />
    </>
  );
}

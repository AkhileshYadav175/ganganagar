import Link from "next/link";
import { ArrowRight, Clock, Phone, PlaneTakeoff, ShieldCheck } from "@/components/ui/icons";
import urbania from "@/assets/images/fleet/urbania-ganganagar.webp";
import { pageMeta } from "@/lib/seo";
import { site, telUrl, whatsappUrl } from "@/lib/site";
import PageHero from "@/components/ui/PageHero";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import BookingForm from "@/components/pages/BookingForm";

export const metadata = pageMeta({
  title: "Book a Taxi in Sri Ganganagar | Request a Quote",
  description:
    "Share your pickup, drop, date and group size to get a quote for a taxi, Delhi Airport transfer or group vehicle from Sri Ganganagar.",
  path: "/book-a-ride/",
  ogTitle: "Book a Ride from Sri Ganganagar",
});

const points = [
  { icon: ShieldCheck, title: "Nothing to pay now", text: "You get a quote first. Nothing is charged until you confirm." },
  { icon: Clock, title: "Pickup time planned for you", text: "For airport trips we work back from your flight time." },
  { icon: Phone, title: "Driver details before the trip", text: "Name, mobile number and vehicle number, shared in advance." },
];

export default function BookPage() {
  return (
    <>
      <PageHero
        image={urbania}
        imageAlt="Ganganagar Tour and Travels Force Urbania ready for a trip"
        imagePosition="30% 60%"
        crumbs={[{ label: "Book Your Ride" }]}
        eyebrow="Taxi booking in Sri Ganganagar"
        titleLead="Book Your"
        titleAccent="Ride"
        text="Fill this in and we'll send a quote with your vehicle suggestion. Nothing is charged until you confirm."
      />

      <section className="container-x mt-14 sm:mt-20">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-14">
          <BookingForm />

          <aside className="space-y-5 lg:sticky lg:top-28 lg:self-start">
            <ul className="grid gap-3 rounded-2xl bg-white p-6 shadow-sm">
              {points.map(({ icon: Icon, title, text }) => (
                <li key={title} className="flex gap-4">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-cream text-teal">
                    <Icon className="size-5" />
                  </span>
                  <span>
                    <span className="block font-semibold">{title}</span>
                    <span className="mt-0.5 block text-sm leading-relaxed text-ink/60">{text}</span>
                  </span>
                </li>
              ))}
            </ul>

            <div className="rounded-2xl bg-ink p-6 text-white">
              <p className="eyebrow !text-saffron-300">Most booked</p>
              <p className="mt-2 font-display text-lg font-semibold leading-snug">Flying from Delhi?</p>
              <p className="mt-1 text-sm text-white/65">
                Our Sri Ganganagar to Delhi Airport taxi is planned around your flight time.
              </p>
              <Link
                href="/sri-ganganagar-to-delhi-airport-taxi/"
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-saffron-300 hover:text-white"
              >
                <PlaneTakeoff className="size-4" /> Book your Delhi Airport taxi
                <ArrowRight className="size-4" />
              </Link>
            </div>

            <div className="grid gap-2.5">
              <a
                href={whatsappUrl("Hi, I'd like to book a ride from Sri Ganganagar")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp"
              >
                <WhatsAppIcon className="size-5" /> Send via WhatsApp instead
              </a>
              <a href={telUrl} className="btn btn-outline">
                <Phone className="size-4" /> Call {site.phoneDisplay}
              </a>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

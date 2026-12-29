import Image from "next/image";
import {
  ArrowRight,
  BadgeIndianRupee,
  Car,
  DoorOpen,
  PlaneLanding,
} from "@/components/ui/icons";
import kiaCarens from "@/assets/images/fleet/kia-carens.webp";
import Link from "next/link";
import EnquiryTrigger from "@/components/enquiry/EnquiryTrigger";

const facts = [
  { label: "Distance", value: "400–430 km" },
  { label: "Drive time", value: "7–8 hours" },
  { label: "Terminals", value: "T1, T2 and T3" },
  { label: "Pickup time", value: "Set by your flight" },
];

const features = [
  {
    icon: DoorOpen,
    title: "Door-to-door, private",
    text: "Pickup at your home in Sri Ganganagar, drop at your departure terminal.",
  },
  {
    icon: Car,
    title: "Sized for your luggage",
    text: "Sedan for couples, Innova for families, Traveller or Urbania for groups.",
  },
  {
    icon: PlaneLanding,
    title: "Airport pickups too",
    text: "Landing at IGI? Your driver will be waiting when you arrive.",
  },
  {
    icon: BadgeIndianRupee,
    title: "Clear quote first",
    text: "Tolls, state taxes and parking explained before you confirm.",
  },
];

const steps = [
  "Send your flight time and terminal",
  "We suggest a pickup time and share the fare",
  "Confirm on call or WhatsApp",
  "Driver picks you up from home",
];

export default function AirportSection() {
  return (
    <section id="airport" className="container-x mt-24 sm:mt-32">
      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-16">
        {/* Real photo from our fleet */}
        <div data-reveal className="relative order-2 aspect-[4/5] overflow-hidden rounded-2xl bg-sand sm:aspect-[4/3] lg:order-1 lg:aspect-[4/5]">
          <Image
            src={kiaCarens}
            alt="Kia Carens from the Ganganagar Tour and Travels fleet"
            fill
            placeholder="blur"
            sizes="(min-width: 1024px) 560px, 100vw"
            className="object-cover object-[50%_60%]"
          />
          <p className="absolute bottom-4 left-4 rounded-md bg-ink/85 px-3 py-1.5 text-sm font-semibold text-white">
            Sri Ganganagar → Delhi IGI Airport
          </p>
        </div>

        <div className="order-1 lg:order-2">
          <p data-reveal className="eyebrow">
            Our most-booked route
          </p>
          <h2 data-reveal className="h-display mt-3">
            Sri Ganganagar to Delhi Airport,{" "}
            <span className="text-saffron-600">timed around your flight</span>
          </h2>
          <p data-reveal className="mt-5 text-ink/70 sm:text-lg">
            The drive to Delhi&apos;s IGI Airport takes 7 to 8 hours before breaks. Tell us your
            departure time and terminal, and we&apos;ll suggest a pickup time with room for highway
            traffic, winter fog and check-in.
          </p>

          <dl data-reveal className="mt-8 grid grid-cols-2 border-t border-ink/10 sm:grid-cols-4">
            {facts.map((f) => (
              <div key={f.label} className="border-b border-ink/10 py-4 pr-4">
                <dt className="text-sm text-ink/55">{f.label}</dt>
                <dd className="mt-1 font-display font-semibold">{f.value}</dd>
              </div>
            ))}
          </dl>

          <div data-reveal className="mt-8 flex flex-col gap-3 sm:flex-row">
            <EnquiryTrigger subject="Delhi Airport Drop" className="btn btn-primary group">
              Book Delhi Airport Drop
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </EnquiryTrigger>
            <Link href="/sri-ganganagar-to-delhi-airport-taxi/" className="btn btn-outline">
              See Delhi Airport transfer details
            </Link>
          </div>
          <p data-reveal className="mt-4 text-sm text-ink/65">
            Arriving at Delhi?{" "}
            <Link href="/delhi-airport-to-sri-ganganagar-taxi/" className="font-semibold text-teal underline underline-offset-2">
              Book your pickup from IGI Airport
            </Link>
          </p>
        </div>
      </div>

      {/* How it works + what you get */}
      <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-ink/10 bg-ink/10 lg:grid-cols-[1fr_2fr]">
        <div className="bg-white p-6 sm:p-8">
          <h3 className="text-lg font-semibold">How booking works</h3>
          <ol className="mt-5 space-y-4">
            {steps.map((s, i) => (
              <li key={s} className="flex gap-3">
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-saffron text-sm font-bold text-white">
                  {i + 1}
                </span>
                <span className="pt-0.5 text-[15px] text-ink/80">{s}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="grid gap-px bg-ink/10 sm:grid-cols-2">
          {features.map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex gap-4 bg-white p-6">
              <Icon className="mt-0.5 size-6 shrink-0 text-saffron-600" />
              <div>
                <h3 className="font-semibold">{title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-ink/65">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import Image from "next/image";
import { ArrowUpRight, Baby, HeartHandshake, MessageCircle, Phone, Route, ShieldCheck, Sofa } from "@/components/ui/icons";
import travellerFront from "@/assets/images/fleet/traveller-front.webp";
import airport from "@/assets/images/hero/hero-airport.webp";
import { whyUs } from "@/lib/content";
import EnquiryTrigger from "@/components/enquiry/EnquiryTrigger";
import SectionHeading from "@/components/ui/SectionHeading";

const icons = [ShieldCheck, Sofa, Route, HeartHandshake, Baby, MessageCircle];

const stats = [
  { n: 26, suffix: "", label: "Seats in our largest vehicle" },
  { n: 3, suffix: "", label: "Delhi IGI terminals covered" },
  { n: 8, suffix: "+", label: "Popular hill & yatra trips" },
  { n: 4, suffix: "", label: "Simple steps to book" },
];

export default function WhyUs() {
  return (
    <section className="container-x mt-24 sm:mt-32">
      <SectionHeading
        eyebrow="Why choose us"
        title={
          <>
            Why travellers in Sri Ganganagar <span className="text-saffron-600">choose us</span>
          </>
        }
        text="Because we're based here, we know the early starts the Delhi route needs, the luggage families carry, and the patience long pilgrimages require."
      />

      <div data-stagger className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4 lg:gap-5">
        {/* Dark feature tile */}
        <div className="relative flex flex-col justify-between overflow-hidden rounded-2xl bg-ink p-7 text-white lg:row-span-2">
          <div>
            <span className="grid size-12 place-items-center rounded-2xl bg-saffron text-white">
              <Phone className="size-6" />
            </span>
            <h3 className="mt-6 text-2xl font-semibold leading-snug">
              One call reaches{" "}
              <span className="text-saffron-300">someone who knows your booking</span>
            </h3>
            <p className="mt-3 text-white/65">
              You&apos;ll have one number to call before, during and after the trip, and every quote is
              explained before you confirm.
            </p>
          </div>
          <EnquiryTrigger subject="Other" className="btn btn-light mt-8 w-full">
            Talk to us <ArrowUpRight className="size-4" />
          </EnquiryTrigger>
        </div>

        {/* Image tile */}
        <div className="card-zoom group relative min-h-[340px] overflow-hidden rounded-2xl lg:row-span-2">
          <Image
            src={travellerFront}
            alt="Our Tempo Traveller, chauffeur-driven from Sri Ganganagar"
            fill
            placeholder="blur"
            sizes="(min-width: 1024px) 480px, (min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-linear-to-t from-ink/85 to-transparent" />
          <span className="absolute left-1/2 top-5 -translate-x-1/2 rounded-full border border-white/30 bg-white/15 px-4 py-1.5 text-xs font-semibold text-white">
            Chauffeur-driven, always
          </span>
          <p className="absolute inset-x-6 bottom-6 text-lg font-semibold leading-snug text-white">
            Drivers who know the Delhi highway and the hill roads, with planned rest stops on long routes.
          </p>
        </div>

        {/* Reason tiles */}
        {whyUs.map((w, i) => {
          const Icon = icons[i];
          return (
            <div
              key={w.title}
              className="group rounded-2xl border border-ink/5 bg-white p-6 transition duration-500"
            >
              <span className="grid size-11 place-items-center rounded-2xl bg-cream text-ink transition duration-500 group-hover:rotate-[-8deg] group-hover:bg-saffron group-hover:text-white">
                <Icon className="size-5" />
              </span>
              <h3 className="mt-5 font-semibold">{w.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/60">{w.text}</p>
            </div>
          );
        })}

        {/* Wide image tile with airport callout */}
        <div className="card-zoom relative min-h-[220px] overflow-hidden rounded-2xl md:col-span-2">
          <Image
            src={airport}
            alt="Passenger jet at a Delhi Airport gate at sunset"
            fill
            placeholder="blur"
            sizes="(min-width: 1024px) 760px, 100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-linear-to-r from-ink/85 via-ink/40 to-transparent" />
          <div className="relative flex h-full flex-col justify-end p-6 text-white">
            <p className="text-sm font-semibold text-saffron-300">Our specialty</p>
            <p className="mt-2 max-w-xs text-lg font-semibold leading-snug">
              Delhi Airport transfers, timed around your flight and terminal.
            </p>
          </div>
        </div>
      </div>

      {/* Stats */}
      <dl data-stagger className="mt-14 grid grid-cols-2 gap-y-10 border-y border-ink/10 py-10 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="px-2 text-center">
            <dd className="text-[clamp(2.4rem,5vw,3.8rem)] font-semibold leading-none tracking-tight">
              <span data-count={s.n}>{s.n}</span>
              <span className="text-saffron-600">{s.suffix}</span>
            </dd>
            <dt className="mt-3 text-sm text-ink/55">{s.label}</dt>
          </div>
        ))}
      </dl>
    </section>
  );
}

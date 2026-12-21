import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Car,
  Clock,
  Heart,
  Lotus,
  MapPin,
  Mountain,
  Phone,
  PlaneTakeoff,
  Route,
} from "@/components/ui/icons";
import urbaniaLineup from "@/assets/images/fleet/urbania-lineup.jpg";
import office from "@/assets/images/fleet/office.jpg";
import urbania from "@/assets/images/fleet/urbania-ganganagar.jpg";
import { team } from "@/lib/content";
import { vehicleList } from "@/lib/vehicles";
import { pageMeta } from "@/lib/seo";
import { site, telUrl, whatsappUrl } from "@/lib/site";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import MapEmbed from "@/components/ui/MapEmbed";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import EnquiryTrigger from "@/components/enquiry/EnquiryTrigger";
import FinalCta from "@/components/sections/FinalCta";

export const metadata = pageMeta({
  title: "About Ganganagar Tour and Travels | Sri Ganganagar",
  description:
    "Meet the Sri Ganganagar team behind our airport transfers, outstation taxis, pilgrimages and group travel. How we work, our fleet and how to reach us.",
  path: "/about-us/",
  ogTitle: "About Ganganagar Tour and Travels",
});

const whatWeDo = [
  { icon: PlaneTakeoff, title: "Delhi Airport transfers", text: "Our specialty: pickups and drops at IGI Terminals 1, 2 and 3.", href: "/#airport" },
  { icon: Route, title: "Outstation taxis", text: "One-way and round trips across Rajasthan, Punjab, Haryana and Delhi.", enquiry: "Outstation Taxi" },
  { icon: Mountain, title: "Holiday road trips", text: "Kashmir (Gulmarg, Sonmarg), Manali and Nainital.", href: "/#tours" },
  { icon: Lotus, title: "Pilgrimages", text: "Char Dham, Ayodhya and the Jyotirlingas.", href: "/#tours" },
  { icon: Heart, title: "Wedding & event transport", text: "Cars and group vehicles for guests and functions.", enquiry: "Wedding Transport" },
  { icon: Car, title: "Customised trips", text: "Your route, your pace.", enquiry: "Customised Tour" },
];

const howWeWork = [
  {
    title: "We plan before we quote",
    text: "For airport runs we start from your flight time. For tours, from your group's needs: elders, children, luggage, rest days.",
  },
  {
    title: "Quotes are explained",
    text: "We tell you what's included (tolls, state taxes, parking, driver allowance) before you confirm.",
  },
  {
    title: "One point of contact",
    text: "You'll have a number to call before, during and after the trip.",
  },
  {
    title: "Drivers who know the roads",
    text: "The Delhi highway and the hill routes are regular work for our team, with planned rest stops on long drives.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        image={urbania}
        imageAlt="Rajasthan street scene, home of our Sri Ganganagar travel team"
        crumbs={[{ label: "About Us" }]}
        eyebrow="Our story"
        titleLead="About"
        titleAccent={site.name}
        text="We're a taxi and tour operator based in Sri Ganganagar, Rajasthan. Our job is simple to describe and hard to do well: get people from here to where they need to be (an airport terminal, a mountain temple, a wedding venue) safely, comfortably and on time."
      >
        <EnquiryTrigger subject="Other" className="btn btn-primary group !px-7 !py-4">
          Plan a trip with us
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
        </EnquiryTrigger>
        <a href={telUrl} className="btn btn-glass !px-7 !py-4">
          <Phone className="size-4" /> {site.phoneDisplay}
        </a>
      </PageHero>

      {/* Story */}
      <section className="container-x mt-20 sm:mt-28">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="relative h-[420px] sm:h-[520px]">
            <div data-reveal="scale" className="card-zoom absolute left-0 top-0 h-[80%] w-[70%] overflow-hidden rounded-2xl">
              <Image
                src={office}
                alt="Our office in Sri Ganganagar with a Tempo Traveller and Force Urbania outside"
                fill
                placeholder="blur"
                sizes="(min-width: 1024px) 480px, 80vw"
                className="object-cover"
              />
            </div>
            <div
              data-reveal="scale"
              className="card-zoom absolute bottom-0 right-0 h-[55%] w-[55%] overflow-hidden rounded-2xl border-[6px] border-cream"
            >
              <Image
                src={urbaniaLineup}
                alt="Our Force Urbania vans lined up for a group booking"
                fill
                placeholder="blur"
                sizes="(min-width: 1024px) 420px, 60vw"
                className="object-cover"
              />
            </div>
            <div className="absolute bottom-[50%] right-[6%] rounded-2xl bg-white px-4 py-3 shadow-xl">
              <p className="text-xs font-semibold text-ink/50">Most-booked</p>
              <p className="text-sm font-semibold">Sri Ganganagar → Delhi IGI</p>
            </div>
          </div>

          <div>
            <p data-reveal className="eyebrow">Where we started</p>
            <h2 data-reveal className="h-display mt-3">
              On this route, the car is <span className="text-saffron-600">only half the job</span>
            </h2>
            <div data-reveal className="mt-6 space-y-4 text-ink/70 sm:text-lg">
              <p>
                Most of our early trips were the same one: a family in Sri Ganganagar, a flight from Delhi, and a
                long night drive in between.
              </p>
              <p>
                We learned quickly that the other half is the planning: when to leave, where to stop, how much
                buffer the fog needs, which terminal to head for. That approach still shapes every booking we take,
                whether it&apos;s an airport drop or a ten-day yatra.
              </p>
            </div>
            <blockquote
              data-reveal
              className="mt-8 border-l-4 border-saffron pl-5 text-xl font-medium leading-relaxed text-ink"
            >
              &ldquo;{site.tagline}&rdquo;
            </blockquote>
          </div>
        </div>
      </section>

      {/* What we do */}
      <section className="container-x mt-20 sm:mt-28">
        <SectionHeading
          eyebrow="What we do"
          title={
            <>
              One operator for <span className="text-saffron-600">every kind of journey</span>
            </>
          }
          text="From one passenger with a flight to catch to a whole wedding party, all from Sri Ganganagar."
        />
        <div data-stagger className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {whatWeDo.map(({ icon: Icon, title, text, href, enquiry }) => {
            const inner = (
              <>
                <span className="flex items-start justify-between">
                  <span className="grid size-12 place-items-center rounded-2xl bg-cream text-ink transition duration-500 group-hover:rotate-[-8deg] group-hover:bg-saffron group-hover:text-white">
                    <Icon className="size-5" />
                  </span>
                  <span className="arrow-chip grid size-10 place-items-center rounded-full border border-ink/10">
                    <ArrowUpRight className="size-[18px]" />
                  </span>
                </span>
                <span className="mt-6 block text-lg font-semibold">{title}</span>
                <span className="mt-2 block text-sm leading-relaxed text-ink/60">{text}</span>
              </>
            );
            const cls =
              "group block rounded-2xl border border-ink/5 bg-white p-6 text-left transition duration-500";
            return href ? (
              <Link key={title} href={href} className={cls}>
                {inner}
              </Link>
            ) : (
              <EnquiryTrigger key={title} asCard subject={enquiry} className={`${cls} cursor-pointer`}>
                {inner}
              </EnquiryTrigger>
            );
          })}
        </div>
      </section>

      {/* How we work */}
      <section className="container-x mt-20 sm:mt-28">
        <div className="relative overflow-hidden rounded-2xl bg-ink px-6 py-14 text-white sm:px-12 sm:py-16">
          <SectionHeading
            light
            eyebrow="How we work"
            title={
              <>
                Four things we <span className="text-saffron-300">always do</span>
              </>
            }
          />
          <ol data-stagger className="relative mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {howWeWork.map((w, i) => (
              <li
                key={w.title}
                className="group rounded-xl border border-white/10 bg-white/[0.04] p-6 transition duration-500 hover:border-saffron/40 hover:bg-white/[0.07]"
              >
                <span className="font-display text-4xl font-bold text-saffron-300">0{i + 1}</span>
                <h3 className="mt-5 text-lg font-semibold">{w.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/60">{w.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Fleet strip */}
      <section className="container-x mt-20 sm:mt-28">
        <SectionHeading
          eyebrow="Our fleet"
          title={
            <>
              Vehicles from <span className="text-saffron-600">4 to 26 seats</span>
            </>
          }
          text="Sedans, 7-seaters, Toyota Innova, Kia, Tempo Traveller and Force Urbania. Every vehicle comes with a driver."
          action={
            <Link href="/fleet/" className="btn btn-dark group w-fit">
              See the full fleet
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          }
        />
        <div data-stagger className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {vehicleList.map((v) => (
            <Link
              key={v.slug}
              href={`/${v.slug}/`}
              className="card-zoom group relative aspect-[4/5] overflow-hidden rounded-2xl bg-ink text-white"
            >
              <Image
                src={v.image}
                alt={`${v.name} on rent in Sri Ganganagar`}
                fill
                placeholder="blur"
                sizes="(min-width: 1024px) 480px, 70vw"
                className="object-cover"
                style={{ objectPosition: v.imagePosition }}
              />
              <span className="absolute inset-0 bg-linear-to-t from-ink/90 via-ink/10 to-transparent" />
              <span className="arrow-chip absolute right-4 top-4 grid size-10 place-items-center rounded-full bg-white text-ink">
                <ArrowUpRight className="size-[18px]" />
              </span>
              <span className="absolute inset-x-5 bottom-5">
                <span className="block text-lg font-semibold sm:text-xl">{v.name}</span>
                <span className="block text-sm text-white/70">{v.specs[0].value}</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Team: only when real people are added in content.ts */}
      {team.length > 0 && (
        <section className="container-x mt-20 sm:mt-28">
          <SectionHeading
            eyebrow="Meet the team"
            title={
              <>
                The people <span className="text-saffron-600">behind your trip</span>
              </>
            }
          />
          <div data-stagger className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {team.map((m) => (
              <figure key={m.name} className="overflow-hidden rounded-2xl bg-white p-2.5">
                <div className="card-zoom relative aspect-[4/5] overflow-hidden rounded-xl">
                  <Image src={m.photo} alt={m.name} fill placeholder="blur" sizes="400px" className="object-cover" />
                </div>
                <figcaption className="px-3 pb-3 pt-4">
                  <span className="block text-lg font-semibold">{m.name}</span>
                  <span className="block text-sm text-saffron-600">{m.role}</span>
                  <span className="mt-2 block text-sm text-ink/60">{m.bio}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      {/* Where to find us */}
      <section className="container-x mt-20 sm:mt-28">
        <div className="grid gap-5 lg:grid-cols-[1fr_1.3fr]">
          <div data-reveal className="flex flex-col justify-between rounded-2xl bg-white p-7 sm:p-10">
            <div>
              <p className="eyebrow">Where to find us</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                Based in <span className="text-saffron-600">Sri Ganganagar</span>
              </h2>
              <p className="mt-4 text-ink/65">
                Sri Ganganagar (also written Shri Ganganagar or Sriganganagar; श्रीगंगानगर), Rajasthan.
              </p>
              <ul className="mt-8 space-y-4 text-sm">
                <li className="flex gap-3">
                  <MapPin className="mt-0.5 size-5 shrink-0 text-saffron-600" />
                  <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-saffron-600">
                    {site.address}
                  </a>
                </li>
                <li className="flex gap-3">
                  <Phone className="mt-0.5 size-5 shrink-0 text-saffron-600" />
                  <a href={telUrl} className="hover:text-saffron-600">
                    {site.phoneDisplay}
                  </a>
                </li>
                <li className="flex gap-3">
                  <Clock className="mt-0.5 size-5 shrink-0 text-saffron-600" />
                  {site.hours}
                </li>
              </ul>
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={whatsappUrl("Hi, I'd like to plan a trip from Sri Ganganagar")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp flex-1"
              >
                <WhatsAppIcon className="size-5" /> WhatsApp Us
              </a>
              <Link href="/contact-us/" className="btn btn-outline flex-1">
                Contact page
              </Link>
            </div>
          </div>
          <div data-reveal>
            <MapEmbed className="h-[360px] lg:h-full lg:min-h-[460px]" />
          </div>
        </div>
      </section>

      <FinalCta marquee={false} />
    </>
  );
}

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, BadgeIndianRupee, Camera, Check } from "@/components/ui/icons";
import { fleet } from "@/lib/content";
import { vehicles, type VehicleSlug } from "@/lib/vehicles";
import { serviceSchema } from "@/lib/seo";
import { whatsappUrl } from "@/lib/site";
import EnquiryTrigger from "@/components/enquiry/EnquiryTrigger";
import PageHero from "@/components/ui/PageHero";
import JsonLd from "@/components/ui/JsonLd";
import SectionHeading from "@/components/ui/SectionHeading";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import FleetCards from "@/components/sections/FleetCards";
import Faq from "@/components/sections/Faq";
import FinalCta from "@/components/sections/FinalCta";

export default function VehicleDetail({ slug }: { slug: VehicleSlug }) {
  const v = vehicles[slug];
  const path = `/${v.slug}/`;
  const related = v.related
    .map((r) => fleet.find((f) => f.href === `/${r}/`))
    .filter((f): f is (typeof fleet)[number] => Boolean(f));

  return (
    <>
      <JsonLd data={serviceSchema(`${v.titleLead} ${v.titleAccent}`, `${v.name} rental with driver`, path, v.metaDescription)} />

      <PageHero
        image={v.image}
        imagePosition={v.imagePosition}
        imageAlt={`${v.name} on rent with driver in Sri Ganganagar`}
        crumbs={[{ label: "Fleet", href: "/fleet/" }, { label: v.name }]}
        eyebrow="Chauffeur-driven · Local & outstation"
        titleLead={v.titleLead}
        titleAccent={v.titleAccent}
        text={v.heroText}
        aside={
          <dl className="grid w-full grid-cols-2 gap-px overflow-hidden rounded-xl border border-white/15 bg-white/15 lg:w-80">
            {v.specs.map((s) => (
              <div key={s.label} className="bg-ink/85 p-5">
                <dt className="text-xs font-medium text-white/60">{s.label}</dt>
                <dd className="mt-1 text-lg font-semibold">{s.value}</dd>
              </div>
            ))}
          </dl>
        }
      >
        <EnquiryTrigger subject={v.enquiry} context={v.name} className="btn btn-primary group !px-7 !py-4">
          Get {v.name} Quote
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
        </EnquiryTrigger>
        <a
          href={whatsappUrl(`Hi, I'd like a quote for a ${v.name} from Sri Ganganagar`)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-glass !px-7 !py-4"
        >
          <WhatsAppIcon className="size-5" /> WhatsApp your group size
        </a>
      </PageHero>

      {/* Overview: gallery + highlights */}
      <section className="container-x mt-20 sm:mt-28">
        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="grid grid-cols-2 gap-4">
            <div data-reveal="scale" className="card-zoom relative col-span-2 aspect-[16/10] overflow-hidden rounded-2xl">
              <Image src={v.image} alt={`${v.name} exterior`} fill placeholder="blur" sizes="(min-width: 1024px) 640px, 100vw" className="object-cover" style={{ objectPosition: v.imagePosition }} />
              <span className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full bg-white/90 px-3 py-1.5 text-xs font-semibold text-ink">
                <Camera className="size-3.5" /> Ask for photos of the exact vehicle
              </span>
            </div>
            {v.gallery.map((g) => (
              <div key={g.alt} data-reveal="scale" className="card-zoom relative aspect-square overflow-hidden rounded-xl">
                <Image src={g.src} alt={g.alt} fill placeholder="blur" sizes="(min-width: 1024px) 420px, 60vw" className="object-cover" />
              </div>
            ))}
          </div>

          <div className="lg:sticky lg:top-28">
            <p data-reveal className="eyebrow">Overview</p>
            <h2 data-reveal className="mt-3 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
              {v.highlightsTitle}
            </h2>
            <ul data-stagger className="mt-8 grid gap-3">
              {v.highlights.map((h) => (
                <li
                  key={h.title}
                  className="group flex gap-4 rounded-xl border border-ink/5 bg-white p-5 transition duration-500"
                >
                  <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-cream text-teal transition duration-500 group-hover:bg-saffron group-hover:text-white">
                    <Check className="size-5" />
                  </span>
                  <span>
                    <span className="block font-semibold">{h.title}</span>
                    <span className="mt-1 block text-sm leading-relaxed text-ink/60">{h.text}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Seating */}
      {v.seating && (
        <section className="container-x mt-20 sm:mt-28">
          <div className="rounded-2xl bg-white p-6 shadow-sm sm:p-10">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <h2 data-reveal className="text-3xl font-semibold tracking-tight sm:text-4xl">
                {v.seating.title}
              </h2>
              <p data-reveal className="max-w-lg text-sm text-ink/60">{v.seating.note}</p>
            </div>
            <div data-stagger className="mt-8 grid gap-3 md:grid-cols-3">
              {v.seating.rows.map((r, i) => (
                <EnquiryTrigger
                  key={r.config}
                  asCard
                  subject={v.enquiry}
                  context={r.config}
                  aria-label={`Enquire about ${r.config}`}
                  className="group cursor-pointer rounded-xl border border-ink/10 p-6 transition duration-500 hover:border-saffron hover:bg-saffron/5"
                >
                  <span className="font-display text-3xl font-bold text-saffron-600">0{i + 1}</span>
                  <span className="mt-4 block text-lg font-semibold">{r.config}</span>
                  <span className="mt-1 block text-sm text-ink/60">{r.use}</span>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold">
                    Check availability
                    <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </EnquiryTrigger>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Uses */}
      <section className="container-x mt-20 sm:mt-28">
        <SectionHeading
          eyebrow="Popular uses"
          title={
            <>
              Where our {v.name} <span className="text-saffron-600">goes</span>
            </>
          }
        />
        <div data-stagger className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {v.uses.map((u) => {
            const inner = (
              <>
                <span className="flex items-start justify-between gap-4">
                  <span className="text-lg font-semibold">{u.title}</span>
                  <span className="arrow-chip grid size-10 shrink-0 place-items-center rounded-full bg-cream">
                    <ArrowUpRight className="size-[18px]" />
                  </span>
                </span>
                <span className="mt-2 block text-sm leading-relaxed text-ink/60">{u.text}</span>
              </>
            );
            const cls =
              "group block rounded-2xl border border-ink/5 bg-white p-6 text-left transition duration-500";
            return u.href ? (
              <Link key={u.title} href={u.href} className={cls}>
                {inner}
              </Link>
            ) : (
              <EnquiryTrigger key={u.title} asCard subject={v.enquiry} context={`${v.name} for ${u.title}`} className={`${cls} cursor-pointer`}>
                {inner}
              </EnquiryTrigger>
            );
          })}
        </div>
      </section>

      {/* Pricing + compare */}
      <section className="container-x mt-20 sm:mt-28">
        <div className="grid gap-5 lg:grid-cols-[1.3fr_1fr]">
          <div data-reveal className="relative overflow-hidden rounded-2xl bg-ink p-7 text-white sm:p-10">
            <span className="grid size-12 place-items-center rounded-2xl bg-saffron">
              <BadgeIndianRupee className="size-6" />
            </span>
            <h2 className="mt-6 text-3xl font-semibold tracking-tight">
              How pricing <span className="text-saffron-300">works</span>
            </h2>
            <p className="mt-3 max-w-lg text-white/65">
              We don&apos;t publish one fixed fare, because no single number would be accurate for every trip.
              Your quote explains each part before you confirm:
            </p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {v.pricing.map((p) => (
                <li key={p} className="flex gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-white/80">
                  <Check className="mt-0.5 size-4 shrink-0 text-saffron-300" /> {p}
                </li>
              ))}
            </ul>
            <EnquiryTrigger subject={v.enquiry} context={`${v.name} price quote`} className="btn btn-primary mt-8">
              Get an exact quote
            </EnquiryTrigger>
          </div>

          {v.compare && (
            <div data-reveal className="flex flex-col justify-between rounded-2xl border border-ink/10 bg-sand/60 p-7 sm:p-10">
              <div>
                <p className="eyebrow">Compare</p>
                <h3 className="mt-3 text-2xl font-semibold tracking-tight">{v.compare.title}</h3>
                <p className="mt-3 text-ink/65">{v.compare.text}</p>
              </div>
              <Link href={v.compare.href} className="btn btn-dark group mt-8 w-fit">
                {v.compare.cta}
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          )}
        </div>
      </section>

      <Faq items={v.faqs} text={`What people ask before booking a ${v.name} in Sri Ganganagar.`} />

      {related.length > 0 && (
        <section className="container-x mt-24 sm:mt-32">
          <SectionHeading
            eyebrow="Other vehicles"
            title={
              <>
                You might <span className="text-saffron-600">also consider</span>
              </>
            }
            action={
              <Link href="/fleet/" className="btn btn-outline group w-fit">
                See the full fleet
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>
            }
          />
          <div className="mt-10">
            <FleetCards items={related} />
          </div>
        </section>
      )}

      <FinalCta marquee={false} />
    </>
  );
}

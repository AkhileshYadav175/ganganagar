import Link from "next/link";
import { ArrowRight, ArrowUpRight, Phone } from "@/components/ui/icons";
import type { ContentPage } from "@/lib/pages";
import { loadDoc, plain } from "@/lib/markdown";
import { delhiAirport, serviceSchema } from "@/lib/seo";
import { site, telUrl, whatsappUrl } from "@/lib/site";
import EnquiryTrigger from "@/components/enquiry/EnquiryTrigger";
import PageHero from "@/components/ui/PageHero";
import JsonLd from "@/components/ui/JsonLd";
import SectionHeading from "@/components/ui/SectionHeading";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import Faq from "@/components/sections/Faq";
import FinalCta from "@/components/sections/FinalCta";
import TripPlanner from "@/components/pages/TripPlanner";
import Markdown, { InlineNodes } from "./Markdown";
import TourCards from "./TourCards";

/** Splits the CSV H1 so its last part can be shown in colour (text stays identical). */
export function splitTitle(h1: string, accent?: string) {
  if (!accent || !h1.endsWith(accent) || accent === h1) return { lead: h1, accent: undefined };
  return { lead: h1.slice(0, -accent.length).trim(), accent };
}

/** Template for the service, tour, hub and legal pages built from src/content/pages/. */
export default function ContentPageView({ page }: { page: ContentPage }) {
  const doc = loadDoc("pages", page.slug);
  const path = `/${page.slug}/`;
  const title = splitTitle(page.h1, page.accent);

  return (
    <>
      {page.service && (
        <JsonLd
          data={serviceSchema(
            page.service.name,
            page.service.type,
            path,
            page.description,
            page.service.airport ? [delhiAirport] : [],
          )}
        />
      )}

      <PageHero
        image={page.image}
        imageAlt={page.imageAlt}
        imagePosition={page.imagePosition}
        crumbs={page.crumbs}
        eyebrow={page.eyebrow}
        titleLead={title.lead}
        titleAccent={title.accent}
        text={page.heroText}
        aside={
          page.facts && (
            <dl className="grid w-full grid-cols-2 gap-px overflow-hidden rounded-xl border border-white/15 bg-white/15 lg:w-80">
              {page.facts.map((f) => (
                <div key={f.label} className="bg-ink/85 p-5">
                  <dt className="text-xs font-medium text-white/60">{f.label}</dt>
                  <dd className="mt-1 font-semibold leading-snug sm:text-lg">{f.value}</dd>
                </div>
              ))}
            </dl>
          )
        }
      >
        {page.legal ? (
          <Link href="/contact-us/" className="btn btn-primary group !px-7 !py-4">
            {page.primaryCta}
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
        ) : page.primaryHref ? (
          <a href={page.primaryHref} className="btn btn-primary group !px-7 !py-4">
            {page.primaryCta}
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </a>
        ) : (
          <EnquiryTrigger subject={page.enquiry} context={page.h1} className="btn btn-primary group !px-7 !py-4">
            {page.primaryCta}
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </EnquiryTrigger>
        )}
        <a
          href={whatsappUrl(page.whatsappText)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-glass !px-7 !py-4"
        >
          <WhatsAppIcon className="size-5" /> {page.whatsappCta}
        </a>
      </PageHero>

      <section className="container-x mt-14 sm:mt-20">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-14 xl:grid-cols-[minmax(0,1fr)_330px] xl:gap-20">
          <article className="prose-site min-w-0 max-w-3xl">
            {page.legal && <p className="text-sm text-ink/55">Last updated: {page.updated ?? "29 December 2026"}</p>}
            <Markdown
              blocks={doc.blocks}
              directives={{
                cards: (arg) => <TourCards group={arg} />,
                planner: () => <TripPlanner />,
              }}
            />
          </article>

          <aside className="space-y-5 lg:sticky lg:top-28 lg:self-start">
            {!page.legal && (
              <div className="rounded-2xl bg-ink p-6 text-white sm:p-7">
                <p className="eyebrow !text-saffron-300">Free quote</p>
                <p className="mt-2 font-display text-xl font-semibold leading-snug">
                  Get a clear quote on WhatsApp
                </p>
                <p className="mt-2 text-sm leading-relaxed text-white/65">
                  Send your route, date and group size. We&apos;ll reply with a vehicle and a price that shows
                  what&apos;s included.
                </p>
                <div className="mt-5 grid gap-2.5">
                  <a
                    href={whatsappUrl(page.whatsappText)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-whatsapp"
                  >
                    <WhatsAppIcon className="size-5" /> WhatsApp us
                  </a>
                  <a href={telUrl} className="btn btn-glass">
                    <Phone className="size-4" /> Call {site.phoneDisplay}
                  </a>
                  <Link href="/book-a-ride/" className="mt-1 text-center text-sm font-semibold text-saffron-300 hover:text-white">
                    Or fill in the booking form →
                  </Link>
                </div>
              </div>
            )}

            {doc.toc.length >= 4 && (
              <nav aria-label="On this page" className="hidden rounded-2xl border border-ink/10 bg-white p-6 lg:block">
                <p className="text-xs font-semibold uppercase tracking-wider text-ink/50">On this page</p>
                <ol className="mt-4 space-y-2.5 text-sm">
                  {doc.toc.map((t) => (
                    <li key={t.id}>
                      <a href={`#${t.id}`} className="text-ink/70 transition hover:text-saffron-600">
                        {t.text}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            )}
          </aside>
        </div>
      </section>

      {doc.faqs.length > 0 && (
        <Faq
          items={doc.faqs.map((f) => ({
            q: f.q,
            a: f.a.map((p, i) => (
              <p key={i}>
                <InlineNodes nodes={p} />
              </p>
            )),
          }))}
          schema={doc.faqs.map((f) => ({ q: f.q, a: f.a.map(plain).join(" ") }))}
          text="What people usually ask us before they book. Can't see your question? Ask us on WhatsApp."
        />
      )}

      {page.related.length > 0 && (
        <section className="container-x mt-24 sm:mt-32">
          <SectionHeading
            eyebrow="Keep exploring"
            title={
              <>
                Related services <span className="text-saffron-600">&amp; guides</span>
              </>
            }
          />
          <ul data-stagger className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {page.related.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="group flex h-full flex-col rounded-2xl border border-ink/5 bg-white p-6 transition duration-500 hover:border-ink/15"
                >
                  <span className="flex items-start justify-between gap-4">
                    <span className="text-lg font-semibold leading-snug">{l.label}</span>
                    <span className="arrow-chip grid size-10 shrink-0 place-items-center rounded-full bg-cream">
                      <ArrowUpRight className="size-[18px]" />
                    </span>
                  </span>
                  <span className="mt-2 block text-sm leading-relaxed text-ink/60">{l.text}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <FinalCta
        marquee={false}
        title={page.cta.title}
        accent={page.cta.accent}
        text={page.cta.text}
        whatsappText={page.whatsappText}
      />
    </>
  );
}

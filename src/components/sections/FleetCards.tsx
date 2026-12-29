import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check, Users } from "@/components/ui/icons";
import { fleet, type Vehicle } from "@/lib/content";
import EnquiryTrigger from "@/components/enquiry/EnquiryTrigger";

/** On phones the full list starts with the Force Urbania (the user's request). */
const PHONE_FIRST = "/force-urbania-on-rent/";

/** Vehicle cards: photo + "Details" open the vehicle page, "Get Quote" opens the enquiry popup. */
export default function FleetCards({ items = fleet }: { items?: Vehicle[] }) {
  return (
    <div data-stagger className="grid gap-5 sm:grid-cols-2">
      {items.map((v, i) => {
        const wide = i === items.length - 1 && items.length % 2 === 1;
        return (
          <article
            key={v.name}
            className={`group flex flex-col overflow-hidden rounded-2xl border border-ink/5 bg-white p-2.5 shadow-sm transition duration-500 hover:-translate-y-1.5 ${
              wide ? "sm:col-span-2 sm:flex-row" : ""
            } ${items === fleet && v.href === PHONE_FIRST ? "max-sm:order-first" : ""}`}
          >
            <Link
              href={v.href}
              aria-label={`${v.name}: see details`}
              className={`card-zoom relative block aspect-[4/3] overflow-hidden rounded-xl bg-sand ${
                wide ? "sm:aspect-auto sm:w-1/2 sm:shrink-0" : ""
              }`}
            >
              <Image
                src={v.image}
                alt={`${v.name} on rent with driver in Sri Ganganagar`}
                fill
                placeholder="blur"
                sizes="(min-width: 1024px) 420px, (min-width: 640px) 50vw, 100vw"
                className="object-cover"
                style={{ objectPosition: v.position }}
              />
              <span className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold text-ink shadow-sm">
                <Users className="size-3.5 text-saffron-600" /> {v.seats}
                {/^\d|Up/.test(v.seats) ? " seats" : ""}
              </span>
            </Link>

            <div className={`flex flex-1 flex-col px-3 pb-3 pt-5 ${wide ? "sm:px-6 sm:pt-4" : ""}`}>
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-xl font-semibold tracking-tight">
                  <Link href={v.href} className="transition hover:text-saffron-600">
                    {v.name}
                  </Link>
                </h3>
                <Link
                  href={v.href}
                  aria-label={`Details for ${v.name}`}
                  className="arrow-chip grid size-10 shrink-0 place-items-center rounded-full bg-cream text-ink"
                >
                  <ArrowUpRight className="size-[18px]" />
                </Link>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-ink/65">{v.text}</p>
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {v.features.map((f) => (
                  <li
                    key={f}
                    className="flex items-center gap-1 rounded-full bg-cream px-2.5 py-1 text-[12px] font-medium text-ink/75"
                  >
                    <Check className="size-3 text-teal" /> {f}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-[13px] text-ink/55">
                <span className="font-semibold text-ink/80">Ideal for:</span> {v.idealFor}
              </p>
              <div className="mt-auto flex gap-2 pt-5">
                <EnquiryTrigger subject={v.enquiry} context={v.name} className="btn btn-dark flex-1 !py-3">
                  Get Quote
                </EnquiryTrigger>
                <Link href={v.href} className="btn btn-outline !py-3">
                  Details
                </Link>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}

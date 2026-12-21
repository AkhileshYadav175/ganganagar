import Image from "next/image";
import { ArrowUpRight } from "@/components/ui/icons";
import { services } from "@/lib/content";
import EnquiryTrigger from "@/components/enquiry/EnquiryTrigger";
import SectionHeading from "@/components/ui/SectionHeading";

const layout = [
  "sm:col-span-2 lg:row-span-2 min-h-[380px] lg:min-h-[560px]",
  "min-h-[270px]",
  "min-h-[270px]",
  "min-h-[270px]",
  "min-h-[270px]",
  "min-h-[270px]",
  "min-h-[270px]",
  "sm:col-span-2 min-h-[270px]",
];

export default function Services() {
  return (
    <section id="services" className="container-x mt-24 sm:mt-32">
      <SectionHeading
        eyebrow="What we do"
        title={
          <>
            Travel services <span className="text-saffron-600">from Sri Ganganagar</span>
          </>
        }
        text="Whether it's one passenger with a flight to catch or 26 guests heading to a wedding, we plan the vehicle and the timing around your trip."
      />

      <div data-stagger className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
        {services.map((s, i) => (
          <EnquiryTrigger
            key={s.title}
            asCard
            subject={s.enquiry}
            context={s.title}
            aria-label={`Enquire about ${s.title}`}
            className={`card-zoom group relative flex cursor-pointer flex-col justify-end overflow-hidden rounded-2xl bg-ink p-6 text-white shadow-sm transition-shadow duration-500 sm:p-7 ${layout[i]}`}
          >
            <Image
              src={s.image}
              alt={`${s.title} from Sri Ganganagar`}
              fill
              placeholder="blur"
              sizes={
                i === 0
                  ? "(min-width: 1024px) 900px, 100vw"
                  : i === layout.length - 1
                    ? "(min-width: 1024px) 680px, 100vw"
                    : "(min-width: 1024px) 480px, (min-width: 640px) 50vw, 100vw"
              }
              className="-z-0 object-cover"
            />
            <div className="absolute inset-0 bg-linear-to-t from-ink/95 via-ink/35 to-ink/5 transition-opacity duration-500 group-hover:from-ink" />

            <span className="absolute left-5 top-5 rounded-md bg-black/55 px-2.5 py-1 text-xs font-semibold">
              {s.tag}
            </span>
            <span className="arrow-chip absolute right-5 top-5 grid size-11 place-items-center rounded-full bg-white text-ink">
              <ArrowUpRight className="size-5" />
            </span>

            <div className="relative">
              <h3 className={`font-semibold tracking-tight ${i === 0 ? "text-3xl sm:text-4xl" : "text-xl"}`}>
                {s.title}
              </h3>
              <p
                className={`mt-2 text-sm leading-relaxed text-white/75 transition-all duration-500 ${
                  i === 0 ? "max-w-md sm:text-base" : "max-h-0 opacity-0 group-hover:max-h-32 group-hover:opacity-100 max-lg:max-h-32 max-lg:opacity-100"
                }`}
              >
                {s.text}
              </p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-saffron-300">
                Enquire now
                <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </div>
          </EnquiryTrigger>
        ))}
      </div>
    </section>
  );
}

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Phone } from "@/components/ui/icons";
import hawaMahal from "@/assets/images/hawa-mahal.webp";
import goldenTemple from "@/assets/images/golden-temple.webp";
import { bookingSteps } from "@/lib/content";
import { site, telUrl } from "@/lib/site";
import EnquiryTrigger from "@/components/enquiry/EnquiryTrigger";

export default function HowToBook() {
  return (
    <section className="container-x mt-24 sm:mt-32">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        {/* About (short) */}
        <div>
          <p data-reveal className="eyebrow">About us</p>
          <h2 data-reveal className="h-display mt-3">
            Your local travel partner <span className="text-saffron-600">in Sri Ganganagar</span>
          </h2>
          <p data-reveal className="mt-6 text-ink/70 sm:text-lg">
            {site.name} is a Sri Ganganagar-based taxi and tour operator. We drive locals to Delhi Airport,
            take families into the hills, carry pilgrims to the Char Dham and move entire wedding parties.
            Every trip is chauffeur-driven, every quote is explained, and one call reaches someone who knows
            your booking.
          </p>
          <Link
            data-reveal
            href="/about-us/"
            className="group mt-6 inline-flex items-center gap-2 font-semibold text-ink underline decoration-saffron decoration-2 underline-offset-4 transition hover:text-saffron-600"
          >
            Read our story
            <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>

          <div className="relative mt-10 h-[340px] sm:h-[400px]">
            <div
              data-reveal="scale"
              className="card-zoom absolute left-0 top-0 h-[85%] w-[62%] overflow-hidden rounded-2xl"
            >
              <Image
                src={hawaMahal}
                alt="Rajasthan street scene, home of our Sri Ganganagar travel team"
                fill
                placeholder="blur"
                sizes="(min-width: 1024px) 360px, 62vw"
                className="object-cover"
              />
            </div>
            <div
              data-reveal="scale"
              className="card-zoom absolute bottom-0 right-0 h-[62%] w-[52%] overflow-hidden rounded-2xl border-[6px] border-cream"
            >
              <Image
                src={goldenTemple}
                alt="Golden Temple, Amritsar, a popular trip from Sri Ganganagar"
                fill
                placeholder="blur"
                sizes="(min-width: 1024px) 300px, 52vw"
                className="object-cover"
              />
            </div>
            <div className="absolute left-[46%] top-[10%] rounded-2xl bg-white px-4 py-3 shadow-xl">
              <p className="text-2xl font-semibold leading-none">4–26</p>
              <p className="mt-1 text-xs text-ink/55">seats, one operator</p>
            </div>
          </div>
        </div>

        {/* Steps */}
        <div className="rounded-2xl bg-white p-6 shadow-sm sm:p-10">
          <p data-reveal className="eyebrow">How to book</p>
          <h2 data-reveal className="mt-3 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
            Book your ride in <span className="text-saffron-600">4 simple steps</span>
          </h2>

          <ol className="relative mt-10">
            <div className="absolute bottom-6 left-[22px] top-6 w-px bg-ink/10">
              <div data-draw="y" className="h-full w-full bg-saffron" />
            </div>
            {bookingSteps.map((s, i) => (
              <li key={s.title} data-reveal className="group relative flex gap-5 pb-8 last:pb-0">
                <span className="relative z-10 grid size-11 shrink-0 place-items-center rounded-full border border-ink/10 bg-cream text-sm font-bold transition duration-500 group-hover:scale-110 group-hover:border-saffron group-hover:bg-saffron group-hover:text-white">
                  0{i + 1}
                </span>
                <div className="pt-1.5">
                  <h3 className="text-lg font-semibold">{s.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-ink/60">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>

          <div data-reveal className="mt-10 flex flex-col gap-3 sm:flex-row">
            <EnquiryTrigger subject="Delhi Airport Drop" className="btn btn-dark group flex-1 !py-4">
              Start your booking
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </EnquiryTrigger>
            <a href={telUrl} className="btn btn-outline flex-1 !py-4">
              <Phone className="size-4" /> {site.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

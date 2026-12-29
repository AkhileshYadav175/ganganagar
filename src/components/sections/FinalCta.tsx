import Image from "next/image";
import { Phone } from "@/components/ui/icons";
import mountains from "@/assets/images/hero-himalaya.webp";
import { site, telUrl, whatsappUrl } from "@/lib/site";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

const marquee = [
  "Delhi Airport T1 · T2 · T3",
  "Char Dham Yatra",
  "Kashmir · Gulmarg · Sonmarg",
  "Manali & Atal Tunnel",
  "Nainital Lakes",
  "Ayodhya Darshan",
  "Wedding Transport",
  "Tempo Traveller & Urbania",
];

export default function FinalCta({
  marquee: showMarquee = true,
  id,
  title = "Tell us where and when.",
  accent = "We'll handle the road.",
  text = "Whether it's a 4 a.m. airport departure or a 10-day yatra, one message gets you a clear quote.",
  whatsappText = "Hi, I'd like to book a ride from Sri Ganganagar",
}: {
  marquee?: boolean;
  id?: string;
  title?: string;
  accent?: string;
  text?: string;
  whatsappText?: string;
}) {
  return (
    <section id={id} className="mt-24 sm:mt-32">
      {/* Marquee */}
      {showMarquee && (
      <div className="overflow-hidden border-y border-ink/10 py-5" aria-hidden>
        <div className="flex w-max animate-marquee gap-10 whitespace-nowrap text-2xl font-semibold tracking-tight text-ink/80 sm:text-4xl">
          {[...marquee, ...marquee].map((m, i) => (
            <span key={i} className="flex items-center gap-10">
              {m}
              <span className="size-2 self-center rounded-full bg-saffron" aria-hidden="true" />
            </span>
          ))}
        </div>
      </div>
      )}

      <div className={`container-x ${showMarquee ? "mt-16" : ""}`}>
        <div className="relative isolate overflow-hidden rounded-2xl px-6 py-20 text-center text-white sm:rounded-2xl sm:py-28">
          <Image
            src={mountains}
            alt=""
            fill
            placeholder="blur"
            sizes="(min-width: 1280px) 1520px, 125vw"
            data-parallax="0.2"
            className="-z-10 scale-125 object-cover"
          />
          <div className="absolute inset-0 -z-10 bg-ink/70" />

          <p data-reveal className="eyebrow !text-saffron-300">
            Ready when you are
          </p>
          <h2 data-reveal className="h-display mx-auto mt-6 max-w-3xl">
            {title} <span className="text-saffron-300">{accent}</span>
          </h2>
          <p data-reveal className="mx-auto mt-5 max-w-xl text-white/75 sm:text-lg">
            {text}
          </p>
          <div data-reveal className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a href={telUrl} className="btn btn-light !px-7 !py-4">
              <Phone className="size-4" /> Call {site.phoneDisplay}
            </a>
            <a
              href={whatsappUrl(whatsappText)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp !px-7 !py-4"
            >
              <WhatsAppIcon className="size-5" /> WhatsApp Us
            </a>
          </div>
          <p className="mt-6 text-sm text-white/60">
            Quotes on WhatsApp · Vehicles from 4 to 26 seats · Based in Sri Ganganagar
          </p>
        </div>
      </div>
    </section>
  );
}

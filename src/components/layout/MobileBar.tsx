import { Phone } from "@/components/ui/icons";
import { site, telUrl, whatsappUrl } from "@/lib/site";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

const btn =
  "group relative grid size-14 place-items-center rounded-full text-white shadow-[0_6px_16px_rgba(0,0,0,0.28)] transition-transform duration-200 active:scale-95 lg:hover:scale-110";
const tip =
  "pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-full bg-ink px-3 py-1.5 text-xs font-semibold opacity-0 transition group-hover:opacity-100 lg:block";

/** Round Call and WhatsApp buttons stacked at the bottom right, on every screen size. */
export default function MobileBar() {
  return (
    <div data-mobile-bar className="fixed bottom-4 right-4 z-40 flex flex-col gap-3 lg:bottom-6 lg:right-6">
      <a
        href={telUrl}
        aria-label={`Call ${site.phoneDisplay}`}
        className={`${btn} bg-[linear-gradient(180deg,#f2352b_0%,#d3150f_100%)]`}
      >
        <Phone className="size-6" />
        <span className={tip}>Call {site.phoneDisplay}</span>
      </a>
      <a
        href={whatsappUrl("Hi, I need a quote for a ride from Sri Ganganagar")}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className={`${btn} bg-[linear-gradient(180deg,#3ee07a_0%,#1fbf58_100%)]`}
      >
        <WhatsAppIcon className="size-8" />
        <span className={tip}>Quote on WhatsApp</span>
      </a>
    </div>
  );
}

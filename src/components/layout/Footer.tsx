import { Clock, Mail, MapPin, Phone } from "@/components/ui/icons";
import Link from "next/link";
import { site, telUrl, whatsappUrl } from "@/lib/site";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import Logo from "@/components/ui/Logo";
import Year from "@/components/ui/Year";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us/" },
  { label: "Our Services", href: "/services/" },
  { label: "Our Fleet", href: "/fleet/" },
  { label: "Tour Packages", href: "/tour-packages/" },
  { label: "Blog", href: "/blog/" },
  { label: "Contact Us", href: "/contact-us/" },
  { label: "Book Your Ride", href: "/book-a-ride/" },
];

/** Services column (06-Homepage-Content §13), each with its own page. */
const footerServices = [
  { label: "Sri Ganganagar to Delhi Airport Taxi", href: "/sri-ganganagar-to-delhi-airport-taxi/" },
  { label: "Delhi Airport to Sri Ganganagar", href: "/delhi-airport-to-sri-ganganagar-taxi/" },
  { label: "Sri Ganganagar to Delhi Taxi", href: "/sri-ganganagar-to-delhi-taxi/" },
  { label: "Outstation Taxi", href: "/outstation-taxi/" },
  { label: "Tempo Traveller on Rent", href: "/tempo-traveller-on-rent/" },
  { label: "Force Urbania on Rent", href: "/force-urbania-on-rent/" },
  { label: "Wedding Transport", href: "/wedding-car-rental/" },
  { label: "Char Dham Yatra", href: "/char-dham-yatra-package/" },
];

const linkCls = "group inline-flex items-center text-left text-white/75 transition hover:text-white";
const dash = (
  <span className="mr-0 h-px w-0 bg-saffron transition-all duration-300 group-hover:mr-2 group-hover:w-3" />
);

export default function Footer() {
  return (
    <footer className="mt-24 bg-ink pb-36 pt-16 text-white sm:mt-32 lg:pb-10">
      <div className="container-x">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1fr_1.2fr]">
          <div>
            <Logo light stacked />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/60">
              Taxi, tour and group travel from Sri Ganganagar (Shri Ganganagar / <span lang="hi">श्रीगंगानगर</span>), Rajasthan.
              Specialists in Delhi Airport transfers, pilgrimages, holiday road trips and wedding transport, with
              vehicles from 4 to 26 seats.
            </p>
            <a
              href={whatsappUrl("Hi, I need a quote for a ride from Sri Ganganagar")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp mt-6"
            >
              <WhatsAppIcon className="size-5" /> Chat on WhatsApp
            </a>
          </div>

          <nav aria-label="Quick links">
            <h3 className="text-sm font-semibold text-white/45">Quick links</h3>
            <ul className="mt-5 space-y-3 text-sm">
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={linkCls}>
                    {dash}
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="text-sm font-semibold text-white/45">Services</h3>
            <ul className="mt-5 space-y-3 text-sm">
              {footerServices.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={linkCls}>
                    {dash}
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <address className="not-italic">
            <h3 className="text-sm font-semibold text-white/45">Contact</h3>
            <ul className="mt-5 space-y-4 text-sm text-white/75">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-saffron" />
                <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                  {site.address}
                </a>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 size-4 shrink-0 text-saffron" />
                <a href={telUrl} className="hover:text-white">
                  {site.phoneDisplay}
                </a>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 size-4 shrink-0 text-saffron" />
                <a href={`mailto:${site.email}`} className="hover:text-white">
                  {site.email}
                </a>
              </li>
              <li className="flex gap-3">
                <Clock className="mt-0.5 size-4 shrink-0 text-saffron" />
                {site.hours}
              </li>
            </ul>
          </address>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/45 sm:flex-row sm:items-center">
          <p>
            © <Year /> {site.name}. All rights reserved.
          </p>
          <nav aria-label="Legal" className="flex gap-5">
            <Link href="/privacy-policy/" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms-and-cancellation/" className="hover:text-white">
              Terms &amp; Cancellation
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}

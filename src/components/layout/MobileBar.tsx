"use client";

import { FileText, Phone } from "@/components/ui/icons";
import { site, telUrl, whatsappUrl } from "@/lib/site";
import { useEnquiry } from "@/components/enquiry/EnquiryProvider";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

/** Sticky Call | WhatsApp | Get Quote bar on mobile, floating WhatsApp on desktop. */
export default function MobileBar() {
  const { open } = useEnquiry();
  const wa = whatsappUrl("Hi, I need a quote for a ride from Sri Ganganagar");

  return (
    <>
      <div className="fixed inset-x-3 bottom-3 z-40 grid grid-cols-3 gap-1 rounded-full border border-ink/5 bg-white/95 p-1.5 shadow-sm lg:hidden">
        <a href={telUrl} aria-label={`Call ${site.phoneDisplay}`} className="flex items-center justify-center gap-1.5 rounded-full py-3 text-sm font-semibold active:bg-ink/5">
          <Phone className="size-4" /> Call
        </a>
        <a
          href={wa}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 rounded-full bg-whatsapp py-3 text-sm font-semibold text-white"
        >
          <WhatsAppIcon className="size-4" /> WhatsApp
        </a>
        <button
          type="button"
          onClick={() => open()}
          className="flex items-center justify-center gap-1.5 rounded-full bg-ink py-3 text-sm font-semibold text-white"
        >
          <FileText className="size-4" /> Quote
        </button>
      </div>

      <a
        href={wa}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="group fixed bottom-6 right-6 z-40 hidden size-14 place-items-center rounded-full bg-whatsapp text-white shadow-sm transition hover:scale-110 lg:grid"
      >
        <WhatsAppIcon className="relative size-7" />
        <span className="pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded-full bg-ink px-3 py-1.5 text-xs font-semibold opacity-0 transition group-hover:opacity-100">
          Quote on WhatsApp
        </span>
      </a>
    </>
  );
}

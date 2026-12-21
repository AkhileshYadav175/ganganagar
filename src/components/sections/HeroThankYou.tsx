"use client";

import { useEffect, useRef } from "react";
import { ArrowLeft, Check, Phone } from "@/components/ui/icons";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { site, telUrl, whatsappUrl } from "@/lib/site";
import type { Lead } from "@/lib/leads";

const steps = [
  { title: "We call you", text: "Our team calls to confirm your trip details." },
  { title: "You get a clear quote", text: "Vehicle, fare, tolls and taxes explained." },
  { title: "Ride confirmed", text: "Driver's name and number shared before pickup." },
];

/** Thank-you screen shown inside the hero (same URL) after the call-back form. */
export default function HeroThankYou({ lead, onBack }: { lead: Lead; onBack: () => void }) {
  const heading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    heading.current?.focus({ preventScroll: true });
  }, []);

  const firstName = lead.name.split(" ")[0];
  const phone = `+91 ${lead.phone.slice(0, 5)} ${lead.phone.slice(5)}`;
  const message = [
    `Namaste ${site.name}! I requested a call back on your website.`,
    ``,
    `*Ref:* ${lead.id}`,
    `*Name:* ${lead.name}`,
    `*Mobile:* ${phone}`,
    `*Pickup address:* ${lead.address}`,
  ].join("\n");

  return (
    <div className="container-x flex min-h-[100svh] items-center pb-28 pt-28 sm:pt-32 lg:pb-16">
      <div className="w-full max-w-3xl animate-[fadeUp_.7s_var(--ease-expo)_both]">
        <span className="grid size-16 place-items-center rounded-full bg-whatsapp text-white shadow-lg shadow-black/20">
          <Check className="size-8" />
        </span>

        <p className="mt-7 font-display text-sm font-semibold text-saffron-300 sm:text-base">
          Request received · Ref. {lead.id}
        </p>
        <h2
          ref={heading}
          tabIndex={-1}
          className="mt-2 text-[clamp(2.2rem,5vw,4rem)] font-semibold leading-[1.1] outline-none"
        >
          Thank you, {firstName}!
        </h2>
        <p className="mt-4 max-w-xl text-white/80 sm:text-lg" role="status">
          We&apos;ve got your details. Our team will call you on <strong className="text-white">{phone}</strong>{" "}
          shortly to plan your pickup and share a quote.
        </p>

        {/* What they sent */}
        <dl className="mt-8 grid overflow-hidden rounded-xl bg-white text-ink sm:grid-cols-[1fr_1fr_1.4fr]">
          {[
            { label: "Name", value: lead.name },
            { label: "Mobile", value: phone },
            { label: "Pickup address", value: lead.address },
          ].map((f, i) => (
            <div key={f.label} className={`p-4 sm:p-5 ${i > 0 ? "border-t border-ink/10 sm:border-l sm:border-t-0" : ""}`}>
              <dt className="text-xs font-medium text-ink/50">{f.label}</dt>
              <dd className="mt-1 break-words font-semibold">{f.value}</dd>
            </div>
          ))}
        </dl>

        {/* What happens next */}
        <ol className="mt-8 grid gap-4 sm:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.title} className="flex gap-3">
              <span className="grid size-7 shrink-0 place-items-center rounded-full bg-saffron text-sm font-bold text-ink">
                {i + 1}
              </span>
              <span>
                <span className="block font-semibold">{s.title}</span>
                <span className="mt-0.5 block text-sm text-white/65">{s.text}</span>
              </span>
            </li>
          ))}
        </ol>

        <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a
            href={whatsappUrl(message)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-whatsapp !py-4 text-[15px]"
          >
            <WhatsAppIcon className="size-5" />
            Want it faster? Send on WhatsApp
          </a>
          <a href={telUrl} className="btn btn-light !py-4 text-[15px]">
            <Phone className="size-4" />
            Call {site.phoneDisplay}
          </a>
          <button type="button" onClick={onBack} className="btn btn-glass !py-4 text-[15px]">
            <ArrowLeft className="size-4" />
            Back to home
          </button>
        </div>
      </div>
    </div>
  );
}

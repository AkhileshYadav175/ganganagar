"use client";

import { useRef, useState } from "react";
import { CheckCircle2, Send } from "@/components/ui/icons";
import { whatsappUrl } from "@/lib/site";
import Field from "@/components/ui/Field";

const PHONE_RE = /^[6-9]\d{9}$/;

/** Trip planner on the customised tours page (12-Customized-Tour-Packages). Sent on WhatsApp. */
export default function TripPlanner() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);
  const started = useRef(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const get = (k: string) => String(d.get(k) ?? "").trim();
    const phone = get("phone").replace(/\D/g, "").replace(/^91(?=\d{10}$)/, "");

    const next: Record<string, string> = {};
    if (!get("destination")) next.destination = "Tell us where you'd like to go";
    if (!PHONE_RE.test(phone)) next.phone = "Please enter a 10-digit mobile number";
    setErrors(next);
    if (Object.keys(next).length) {
      e.currentTarget.querySelector<HTMLElement>(`[name="${Object.keys(next)[0]}"]`)?.focus();
      return;
    }

    const line = (label: string, v: string) => (v ? `*${label}:* ${v}` : "");
    const text = [
      "Hi, I'd like a customised trip plan. (Sent from your website)",
      "",
      line("Destination", get("destination")),
      line("Travel dates", get("dates")),
      line("Travellers", get("travellers")),
      line("Vehicle", get("vehicle")),
      line("Budget", get("budget")),
      line("Help with hotels/meals", get("extras")),
      line("Mobile", `+91 ${phone}`),
      line("Notes", get("notes")),
    ]
      .filter((l, i) => l || i === 1)
      .join("\n");

    window.dataLayer?.push({ event: "generate_lead", form: "trip_planner" });
    window.open(whatsappUrl(text), "_blank", "noopener,noreferrer");
    setSent(true);
  }

  if (sent) {
    return (
      <div className="flex min-h-[360px] flex-col items-center justify-center rounded-2xl border border-ink/10 bg-white p-8 text-center">
        <CheckCircle2 className="size-14 text-whatsapp" />
        <p className="mt-5 font-display text-2xl font-semibold">Your trip plan is in WhatsApp</p>
        <p className="mt-2 max-w-sm text-ink/65">Press send and we&apos;ll reply with a draft route and vehicle suggestion.</p>
        <button type="button" onClick={() => setSent(false)} className="btn btn-outline mt-7">
          Plan another trip
        </button>
      </div>
    );
  }

  return (
    <form
      noValidate
      onSubmit={onSubmit}
      onFocus={() => {
        if (started.current) return;
        started.current = true;
        window.dataLayer?.push({ event: "form_start", form: "trip_planner" });
      }}
      aria-label="Trip planner"
      className="grid gap-4 rounded-2xl border border-ink/10 bg-white p-6 sm:grid-cols-2 sm:p-8"
    >
      <Field label="Where would you like to go?" htmlFor="t-dest" error={errors.destination} wide>
        <input id="t-dest" name="destination" className="input" aria-invalid={Boolean(errors.destination)} placeholder="e.g. Manali and Shimla" />
      </Field>
      <Field label="Travel dates" htmlFor="t-dates">
        <input id="t-dates" name="dates" className="input" placeholder='From – To (or "flexible in May")' />
      </Field>
      <Field label="How many travellers?" htmlFor="t-pax">
        <input id="t-pax" name="travellers" className="input" placeholder="Adults / children / seniors" />
      </Field>
      <Field label="Vehicle preference" htmlFor="t-vehicle">
        <select id="t-vehicle" name="vehicle" className="input" defaultValue="Not sure">
          {["Not sure", "Sedan", "Innova", "Urbania", "Tempo Traveller"].map((v) => (
            <option key={v}>{v}</option>
          ))}
        </select>
      </Field>
      <Field label="Approximate budget (optional)" htmlFor="t-budget">
        <input id="t-budget" name="budget" className="input" placeholder="₹ per person or total" />
      </Field>
      <Field label="Need help with hotels/meals?" htmlFor="t-extras">
        <select id="t-extras" name="extras" className="input" defaultValue="Not sure">
          {["Yes", "No", "Not sure"].map((v) => (
            <option key={v}>{v}</option>
          ))}
        </select>
      </Field>
      <Field label="Mobile number" htmlFor="t-phone" error={errors.phone}>
        <div className="relative">
          <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sm text-ink/50">+91</span>
          <input
            id="t-phone"
            name="phone"
            type="tel"
            inputMode="numeric"
            autoComplete="tel-national"
            maxLength={14}
            aria-invalid={Boolean(errors.phone)}
            className="input !pl-12"
            placeholder="10-digit number"
          />
        </div>
      </Field>
      <Field label="Anything else?" htmlFor="t-notes" wide>
        <textarea
          id="t-notes"
          name="notes"
          rows={3}
          className="input resize-none"
          placeholder="e.g. two elders, need wheelchair-friendly stops"
        />
      </Field>
      <div className="grid gap-2 sm:col-span-2">
        <button type="submit" className="btn btn-whatsapp group !py-4">
          Send My Trip Plan
          <Send className="size-4 transition-transform group-hover:translate-x-1" />
        </button>
        <p className="text-center text-xs text-ink/55">We&apos;ll reply on WhatsApp. No obligation.</p>
      </div>
    </form>
  );
}

"use client";

import { useRef, useState } from "react";
import { CheckCircle2, Phone, Send } from "@/components/ui/icons";
import { site, telUrl, whatsappUrl } from "@/lib/site";
import Field from "@/components/ui/Field";

const PHONE_RE = /^[6-9]\d{9}$/;
const TRIP_TYPES = ["One-way", "Round trip", "Airport drop", "Airport pickup", "Tour", "Wedding"];
const VEHICLES = ["Suggest for me", "Sedan", "7-seater", "Innova", "Force Urbania", "Tempo Traveller", "20+ seats"];

/** Book Your Ride form (13-Contact-and-Booking-Content §B). The request is sent on WhatsApp. */
export default function BookingForm() {
  const [trip, setTrip] = useState(TRIP_TYPES[2]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState<string | null>(null);
  const started = useRef(false);
  const isAirport = trip.startsWith("Airport");

  function onStart() {
    if (started.current) return;
    started.current = true;
    window.dataLayer?.push({ event: "form_start", form: "booking" });
  }

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const get = (k: string) => String(d.get(k) ?? "").trim();
    const phone = get("phone").replace(/\D/g, "").replace(/^91(?=\d{10}$)/, "");
    const pickup = get("pickup");
    const drop = get("drop");
    const date = get("date");

    const next: Record<string, string> = {};
    if (!pickup) next.pickup = "Please enter a pickup location";
    if (!drop) next.drop = "Please enter a drop location";
    else if (pickup && pickup.toLowerCase() === drop.toLowerCase()) next.drop = "Drop location can't be the same as pickup";
    if (!date) next.date = "Please choose a travel date";
    else if (date < new Date().toLocaleDateString("en-CA")) next.date = "Please choose today or a later date";
    if (get("name").length < 2) next.name = "Please enter your name";
    if (!PHONE_RE.test(phone)) next.phone = "Please enter a 10-digit mobile number";
    setErrors(next);
    if (Object.keys(next).length) {
      e.currentTarget.querySelector<HTMLElement>(`[name="${Object.keys(next)[0]}"]`)?.focus();
      return;
    }

    const line = (label: string, v: string) => (v ? `*${label}:* ${v}` : "");
    const text = [
      "Hi, I'd like a quote. (Sent from your website's booking form)",
      "",
      line("Trip type", trip),
      line("Pickup", pickup),
      line("Drop", drop),
      line("Date", date.split("-").reverse().join("-")),
      line("Time", get("time")),
      line("Passengers", get("passengers")),
      line("Large bags", get("bags")),
      line("Vehicle", get("vehicle")),
      ...(isAirport
        ? [line("Flight", get("flight")), line("Flight time", get("flightTime")), line("Terminal", get("terminal")), line("Flight type", get("flightType"))]
        : []),
      "",
      line("Name", get("name")),
      line("Mobile", `+91 ${phone}`),
      d.get("sameWa") ? "" : "*WhatsApp:* different number, please call the mobile",
      line("Notes", get("notes")),
    ]
      .filter((l, i, a) => l || (a[i - 1] && a[i - 1] !== ""))
      .join("\n");

    window.dataLayer?.push({ event: "generate_lead", form: "booking", trip_type: trip });
    window.open(whatsappUrl(text), "_blank", "noopener,noreferrer");
    setSent(`+91 ${phone}`);
  }

  if (sent) {
    return (
      <div className="flex min-h-[460px] flex-col items-center justify-center rounded-2xl bg-white p-8 text-center">
        <CheckCircle2 className="size-14 text-whatsapp" />
        <h2 className="mt-5 text-2xl font-semibold">Request ready. Thank you!</h2>
        <p className="mt-2 max-w-sm text-ink/65">
          Your trip details are in WhatsApp. Press send, and we&apos;ll contact you on {sent} with your quote.
          For urgent trips, call {site.phoneDisplay}.
        </p>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <a href={telUrl} className="btn btn-dark">
            <Phone className="size-4" /> Call us
          </a>
          <button type="button" onClick={() => setSent(null)} className="btn btn-outline">
            Book another ride
          </button>
        </div>
      </div>
    );
  }

  const fs = "grid gap-4 sm:grid-cols-2";
  const legend = "mb-4 flex items-center gap-3 font-display text-lg font-semibold sm:col-span-2";
  const num = "grid size-7 place-items-center rounded-full bg-ink text-xs font-bold text-white";

  return (
    <form
      noValidate
      onSubmit={onSubmit}
      onFocus={onStart}
      className="grid gap-9 rounded-2xl bg-white p-6 shadow-sm sm:p-9"
      aria-label="Book your ride"
    >
      <h2 className="sr-only">Your trip details</h2>
      <fieldset className={fs}>
        <legend className={legend}>
          <span className={num}>1</span> Your trip
        </legend>
        <Field label="Trip type" htmlFor="b-trip" wide>
          <div id="b-trip" role="radiogroup" aria-label="Trip type" className="flex flex-wrap gap-2">
            {TRIP_TYPES.map((t) => (
              <label
                key={t}
                className="cursor-pointer rounded-full border border-ink/15 px-4 py-2 text-sm font-medium transition has-[:checked]:border-ink has-[:checked]:bg-ink has-[:checked]:text-white has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-saffron"
              >
                <input
                  type="radio"
                  name="trip"
                  value={t}
                  checked={trip === t}
                  onChange={() => setTrip(t)}
                  className="sr-only"
                />
                {t}
              </label>
            ))}
          </div>
        </Field>
        <Field label="Pickup location" htmlFor="b-pickup" error={errors.pickup}>
          <input
            id="b-pickup"
            name="pickup"
            className="input"
            aria-invalid={Boolean(errors.pickup)}
            placeholder={trip === "Airport pickup" ? "Delhi IGI Airport" : "e.g. Jawahar Nagar, Sri Ganganagar"}
          />
        </Field>
        <Field label="Drop location" htmlFor="b-drop" error={errors.drop}>
          <input
            id="b-drop"
            name="drop"
            className="input"
            aria-invalid={Boolean(errors.drop)}
            placeholder={trip === "Airport drop" ? "Delhi IGI Airport" : "City or full address"}
          />
        </Field>
        <Field label="Date" htmlFor="b-date" error={errors.date}>
          <input id="b-date" name="date" type="date" className="input" aria-invalid={Boolean(errors.date)} />
        </Field>
        <Field label="Pickup time (if known)" htmlFor="b-time">
          <input id="b-time" name="time" type="time" className="input" />
        </Field>
      </fieldset>

      <fieldset className={fs}>
        <legend className={legend}>
          <span className={num}>2</span> Your group
        </legend>
        <Field label="Passengers" htmlFor="b-pax">
          <input id="b-pax" name="passengers" type="number" min={1} max={60} inputMode="numeric" className="input" placeholder="e.g. 4" />
        </Field>
        <Field label="Large bags" htmlFor="b-bags">
          <input id="b-bags" name="bags" type="number" min={0} max={60} inputMode="numeric" className="input" placeholder="e.g. 3" />
        </Field>
        <Field label="Vehicle preference" htmlFor="b-vehicle" wide>
          <select id="b-vehicle" name="vehicle" className="input" defaultValue={VEHICLES[0]}>
            {VEHICLES.map((v) => (
              <option key={v}>{v}</option>
            ))}
          </select>
        </Field>
      </fieldset>

      {isAirport && (
        <fieldset className={fs}>
          <legend className={legend}>
            <span className={num}>3</span> Your flight
          </legend>
          <Field label="Flight number" htmlFor="b-flight">
            <input id="b-flight" name="flight" className="input uppercase" placeholder="e.g. AI 2802" />
          </Field>
          <Field label={trip === "Airport drop" ? "Departure time" : "Arrival time"} htmlFor="b-ftime">
            <input id="b-ftime" name="flightTime" type="time" className="input" />
          </Field>
          <Field label="Terminal" htmlFor="b-terminal">
            <select id="b-terminal" name="terminal" className="input" defaultValue="Not sure">
              {["T1", "T2", "T3", "Not sure"].map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </Field>
          <Field label="Domestic or international" htmlFor="b-ftype">
            <select id="b-ftype" name="flightType" className="input" defaultValue="Domestic">
              <option>Domestic</option>
              <option>International</option>
            </select>
          </Field>
        </fieldset>
      )}

      <fieldset className={fs}>
        <legend className={legend}>
          <span className={num}>{isAirport ? 4 : 3}</span> Your details
        </legend>
        <Field label="Name" htmlFor="b-name" error={errors.name}>
          <input id="b-name" name="name" autoComplete="name" className="input" aria-invalid={Boolean(errors.name)} placeholder="Full name" />
        </Field>
        <Field label="Mobile number" htmlFor="b-phone" error={errors.phone}>
          <div className="relative">
            <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sm text-ink/50">+91</span>
            <input
              id="b-phone"
              name="phone"
              type="tel"
              inputMode="numeric"
              autoComplete="tel-national"
              maxLength={14}
              aria-invalid={Boolean(errors.phone)}
              className="input !pl-12"
              placeholder="10-digit mobile"
            />
          </div>
        </Field>
        <label className="flex items-center gap-2.5 text-sm text-ink/70 sm:col-span-2">
          <input type="checkbox" name="sameWa" defaultChecked className="size-4 accent-[var(--color-saffron)]" />
          WhatsApp is on the same number
        </label>
        <Field label="Notes (optional)" htmlFor="b-notes" wide>
          <textarea
            id="b-notes"
            name="notes"
            rows={3}
            className="input resize-none"
            placeholder="Stops on the way, elders travelling, child seat…"
          />
        </Field>
      </fieldset>

      <div className="grid gap-3">
        <button type="submit" className="btn btn-whatsapp group !py-4 text-base">
          Get My Quote on WhatsApp
          <Send className="size-4 transition-transform group-hover:translate-x-1" />
        </button>
        <p className="text-center text-xs text-ink/55">
          Nothing is charged until you confirm. Prefer to talk?{" "}
          <a href={telUrl} className="font-semibold text-teal underline underline-offset-2">
            Call {site.phoneDisplay}
          </a>
        </p>
      </div>
    </form>
  );
}

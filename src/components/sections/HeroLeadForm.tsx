"use client";

import { useId, useState } from "react";
import { ArrowRight, MapPin, Phone, ShieldCheck, UserRound } from "@/components/ui/icons";
import { saveLead, type Lead } from "@/lib/leads";

type Errors = Partial<Record<"name" | "phone" | "address", string>>;

/** Call-back form on the right of the home hero (below the slide on phones). */
export default function HeroLeadForm({
  onDone,
  onActiveChange,
  className = "",
}: {
  onDone: (lead: Lead) => void;
  /** True while focus is inside the form (the hero pauses its slideshow). */
  onActiveChange?: (active: boolean) => void;
  className?: string;
}) {
  const uid = useId();
  const [errors, setErrors] = useState<Errors>({});
  const [busy, setBusy] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy) return;
    const form = e.currentTarget;
    const fd = new FormData(form);
    const name = String(fd.get("name") ?? "").trim().replace(/\s+/g, " ");
    const phone = String(fd.get("phone") ?? "").replace(/\D/g, "").slice(-10);
    const address = String(fd.get("address") ?? "").trim().replace(/\s+/g, " ");

    const next: Errors = {};
    if (name.length < 2) next.name = "Please enter your name";
    if (!/^[6-9]\d{9}$/.test(phone)) next.phone = "Enter a valid 10-digit mobile number";
    if (address.length < 5) next.address = "Please enter your pickup address";
    setErrors(next);

    const first = Object.keys(next)[0];
    if (first) {
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    setBusy(true);
    const lead = saveLead({ name, phone, address });
    window.dataLayer?.push({ event: "generate_lead", enquiry_type: "Hero call-back" });
    // Short pause so the button state is visible; the thank-you screen follows.
    window.setTimeout(() => {
      form.reset();
      setBusy(false);
      onDone(lead);
    }, 450);
  }

  const err = (k: keyof Errors) =>
    errors[k] ? (
      <p id={`${uid}-${k}-err`} className="mt-1.5 text-xs font-medium text-red-600">
        {errors[k]}
      </p>
    ) : null;

  return (
    <div
      onFocus={() => onActiveChange?.(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) onActiveChange?.(false);
      }}
      className={`rounded-xl bg-white p-6 text-ink shadow-2xl shadow-black/30 sm:p-7 ${className}`}
    >
      <h2 className="text-xl font-semibold sm:text-2xl">Book your ride</h2>
      <p className="mt-1.5 text-sm text-ink/60">
        Leave your details and our team will call you back with a quote.
      </p>

      <form noValidate onSubmit={onSubmit} className="mt-6 space-y-4">
        <div>
          <label htmlFor={`${uid}-name`} className="mb-1.5 block text-sm font-semibold">
            Full name
          </label>
          <div className="relative">
            <UserRound className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-ink/35" />
            <input
              id={`${uid}-name`}
              name="name"
              autoComplete="name"
              placeholder="e.g. Rahul Sharma"
              maxLength={60}
              className="input pl-10"
              aria-invalid={!!errors.name}
              aria-describedby={errors.name ? `${uid}-name-err` : undefined}
            />
          </div>
          {err("name")}
        </div>

        <div>
          <label htmlFor={`${uid}-phone`} className="mb-1.5 block text-sm font-semibold">
            Mobile number
          </label>
          <div className="flex">
            <span className="flex items-center gap-1.5 rounded-l-lg border border-r-0 border-ink/15 bg-cream px-3 text-sm font-medium text-ink/70">
              <Phone className="size-3.5 text-ink/40" />
              +91
            </span>
            <input
              id={`${uid}-phone`}
              name="phone"
              type="tel"
              inputMode="numeric"
              autoComplete="tel-national"
              placeholder="10-digit mobile number"
              maxLength={14}
              className="input rounded-l-none"
              aria-invalid={!!errors.phone}
              aria-describedby={errors.phone ? `${uid}-phone-err` : undefined}
            />
          </div>
          {err("phone")}
        </div>

        <div>
          <label htmlFor={`${uid}-address`} className="mb-1.5 block text-sm font-semibold">
            Pickup address
          </label>
          <div className="relative">
            <MapPin className="pointer-events-none absolute left-3.5 top-3.5 size-4 text-ink/35" />
            <textarea
              id={`${uid}-address`}
              name="address"
              rows={2}
              autoComplete="street-address"
              placeholder="House no., street, area, city"
              maxLength={200}
              className="input resize-none pl-10"
              aria-invalid={!!errors.address}
              aria-describedby={errors.address ? `${uid}-address-err` : undefined}
            />
          </div>
          {err("address")}
        </div>

        <button type="submit" disabled={busy} className="btn btn-primary group w-full !py-4 text-[15px] disabled:opacity-80">
          {busy ? (
            <>
              <span className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white" aria-hidden />
              Sending…
            </>
          ) : (
            <>
              Request a call back
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </>
          )}
        </button>

        <p className="flex items-center justify-center gap-1.5 text-xs text-ink/50">
          <ShieldCheck className="size-3.5 text-whatsapp" />
          No payment needed. We only call about your booking.
        </p>
      </form>
    </div>
  );
}

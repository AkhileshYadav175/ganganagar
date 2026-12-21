"use client";

import { useState } from "react";
import { CheckCircle2, Send } from "@/components/ui/icons";
import { enquiryTypes } from "@/lib/content";
import { whatsappUrl } from "@/lib/site";

const PHONE_RE = /^[6-9]\d{9}$/;

/** Contact page form: the message is sent to the business on WhatsApp. */
export default function ContactForm() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const phone = String(data.get("phone") ?? "").replace(/\D/g, "").replace(/^91(?=\d{10}$)/, "");
    const topic = String(data.get("topic") ?? "");
    const message = String(data.get("message") ?? "").trim();

    const next: Record<string, string> = {};
    if (name.length < 2) next.name = "Please enter your name";
    if (!PHONE_RE.test(phone)) next.phone = "Please enter a 10-digit mobile number";
    if (!message) next.message = "Tell us a little about your trip";
    setErrors(next);
    if (Object.keys(next).length) return;

    const text = [
      "Hi, I'm contacting you from your website.",
      "",
      `*Name:* ${name}`,
      `*Mobile:* +91 ${phone}`,
      `*About:* ${topic}`,
      `*Message:* ${message}`,
    ].join("\n");

    (window as unknown as { dataLayer?: unknown[] }).dataLayer?.push({ event: "generate_lead", form: "contact" });
    window.open(whatsappUrl(text), "_blank", "noopener,noreferrer");
    setSent(true);
    e.currentTarget.reset();
  }

  if (sent) {
    return (
      <div className="flex min-h-[420px] flex-col items-center justify-center rounded-2xl bg-white p-8 text-center">
        <CheckCircle2 className="size-14 text-whatsapp" />
        <h3 className="mt-5 text-2xl font-semibold">WhatsApp is opening…</h3>
        <p className="mt-2 max-w-sm text-ink/60">
          Your message is ready in WhatsApp. Just press send and we&apos;ll reply as soon as we can.
        </p>
        <button type="button" onClick={() => setSent(false)} className="btn btn-outline mt-7">
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={onSubmit} className="grid gap-4 rounded-2xl bg-white p-6 sm:grid-cols-2 sm:p-9">
      <div className="sm:col-span-2">
        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Send us a message</h2>
        <p className="mt-1.5 text-sm text-ink/60">It opens in WhatsApp, so you get a reply on your phone.</p>
      </div>

      <Field label="Your name" error={errors.name} htmlFor="c-name">
        <input id="c-name" name="name" autoComplete="name" className="input" placeholder="Full name" />
      </Field>

      <Field label="Mobile number" error={errors.phone} htmlFor="c-phone">
        <div className="relative">
          <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sm text-ink/50">+91</span>
          <input
            id="c-phone"
            name="phone"
            type="tel"
            inputMode="numeric"
            autoComplete="tel-national"
            maxLength={14}
            className="input !pl-12"
            placeholder="10-digit mobile"
          />
        </div>
      </Field>

      <Field label="What is it about?" htmlFor="c-topic" wide>
        <select id="c-topic" name="topic" className="input" defaultValue="Delhi Airport Drop">
          {enquiryTypes.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </Field>

      <Field label="Message" error={errors.message} htmlFor="c-message" wide>
        <textarea
          id="c-message"
          name="message"
          rows={4}
          className="input resize-none"
          placeholder="Pickup, destination, date, number of travellers…"
        />
      </Field>

      <button type="submit" className="btn btn-whatsapp group sm:col-span-2 !py-4">
        Send on WhatsApp
        <Send className="size-4 transition-transform group-hover:translate-x-1" />
      </button>
    </form>
  );
}

function Field({
  label,
  error,
  htmlFor,
  wide,
  children,
}: {
  label: string;
  error?: string;
  htmlFor: string;
  wide?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className={wide ? "sm:col-span-2" : ""}>
      <label htmlFor={htmlFor} className="mb-1.5 block text-xs font-semibold text-ink/50">
        {label}
      </label>
      {children}
      {error && (
        <p role="alert" className="mt-1.5 text-xs font-medium text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

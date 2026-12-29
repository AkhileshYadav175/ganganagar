"use client";

import { createContext, useCallback, useContext, useEffect, useId, useMemo, useRef, useState } from "react";
import { CheckCircle2, Phone, X } from "@/components/ui/icons";
import { site, telUrl, whatsappUrl } from "@/lib/site";
import { setScrollLocked } from "@/components/motion/SmoothScroll";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

type OpenOptions = { subject?: string; context?: string };
type EnquiryContextValue = { open: (opts?: OpenOptions) => void };

const EnquiryContext = createContext<EnquiryContextValue | null>(null);

export function useEnquiry() {
  const ctx = useContext(EnquiryContext);
  if (!ctx) throw new Error("useEnquiry must be used inside <EnquiryProvider>");
  return ctx;
}

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

export default function EnquiryProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setOpen] = useState(false);
  const [opts, setOpts] = useState<OpenOptions>({});
  // A fresh form on every open, but the same instance while closing (keeps the exit animation).
  const [nonce, setNonce] = useState(0);

  const open = useCallback((o: OpenOptions = {}) => {
    setOpts(o);
    setNonce((n) => n + 1);
    setOpen(true);
  }, []);
  const close = useCallback(() => setOpen(false), []);

  const value = useMemo(() => ({ open }), [open]);

  return (
    <EnquiryContext.Provider value={value}>
      {children}
      <EnquiryModal
        key={nonce}
        isOpen={isOpen}
        subject={opts.subject}
        context={opts.context}
        onClose={close}
      />
    </EnquiryContext.Provider>
  );
}

/* ------------------------------------------------------------------ */

function EnquiryModal({
  isOpen,
  subject,
  context,
  onClose,
}: {
  isOpen: boolean;
  subject?: string;
  context?: string;
  onClose: () => void;
}) {
  const id = useId();
  const dialogRef = useRef<HTMLDivElement>(null);
  const firstInput = useRef<HTMLInputElement>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sentUrl, setSentUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setScrollLocked(true);
    const t = window.setTimeout(() => firstInput.current?.focus(), 250);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && dialogRef.current) {
        const f = dialogRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
        );
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("keydown", onKey);
      setScrollLocked(false);
    };
  }, [isOpen, onClose]);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const name = String(fd.get("name") ?? "").trim();
    const phone = String(fd.get("phone") ?? "").replace(/\D/g, "").slice(-10);
    const message = String(fd.get("message") ?? "").trim();

    // Only name and mobile are required.
    const next: Record<string, string> = {};
    if (name.length < 2) next.name = "Please enter your name";
    if (!/^[6-9]\d{9}$/.test(phone)) next.phone = "Please enter a 10-digit mobile number";
    setErrors(next);
    if (Object.keys(next).length) {
      dialogRef.current?.querySelector<HTMLElement>(`[name="${Object.keys(next)[0]}"]`)?.focus();
      return;
    }

    // The button the visitor clicked (e.g. "Delhi Airport Drop") is added to
    // the message, so the business knows what the enquiry is about.
    const about = [subject, context].filter((v, i, a) => v && a.indexOf(v) === i).join(" · ");
    const lines = [
      `Namaste ${site.name}! I have an enquiry.`,
      ``,
      `*Name:* ${name}`,
      `*Mobile:* +91 ${phone}`,
      about && `*About:* ${about}`,
      message && `*Enquiry:* ${message}`,
    ].filter(Boolean);

    const url = whatsappUrl(lines.join("\n"));
    window.dataLayer?.push({ event: "generate_lead", form: "popup", enquiry_type: subject ?? "General" });
    window.open(url, "_blank", "noopener,noreferrer");
    setSentUrl(url);
  }

  return (
    <div
      className="modal-root fixed inset-0 z-[100] flex items-end justify-center p-0 sm:items-center sm:p-6"
      data-open={isOpen}
      aria-hidden={!isOpen}
    >
      <button
        type="button"
        aria-label="Close enquiry form"
        tabIndex={-1}
        onClick={onClose}
        className="modal-backdrop absolute inset-0 bg-ink/60"
      />

      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label="Enquiry form"
        data-lenis-prevent
        className="modal-panel relative max-h-[92dvh] w-full overflow-y-auto rounded-t-xl bg-white px-5 pb-6 pt-12 shadow-xl sm:max-w-md sm:rounded-xl sm:px-7 sm:pb-7"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-3 top-3 grid size-9 place-items-center rounded-md text-ink/60 transition hover:bg-ink/5 hover:text-ink"
        >
          <X className="size-5" />
        </button>

        {sentUrl ? (
          <div className="pb-2 pt-2 text-center">
            <CheckCircle2 className="mx-auto size-12 text-whatsapp" />
            <p className="mt-3 text-lg font-semibold text-ink">WhatsApp is opening…</p>
            <p className="mx-auto mt-1.5 max-w-xs text-sm text-ink/65">
              Your details are ready in WhatsApp. Just press send. Didn&apos;t open?
            </p>
            <div className="mt-5 grid gap-2.5">
              <a href={sentUrl} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
                <WhatsAppIcon className="size-5" /> Open WhatsApp
              </a>
              <a href={telUrl} className="btn btn-outline">
                <Phone className="size-4" /> Call {site.phoneDisplay}
              </a>
            </div>
          </div>
        ) : (
          <form onSubmit={onSubmit} noValidate className="grid gap-4">
            <Field label="Name" required error={errors.name} htmlFor={`${id}-name`}>
              <input
                ref={firstInput}
                id={`${id}-name`}
                name="name"
                autoComplete="name"
                placeholder="Your name"
                className="input"
                aria-required="true"
                aria-invalid={!!errors.name}
              />
            </Field>

            <Field label="Mobile number" required error={errors.phone} htmlFor={`${id}-phone`}>
              <div className="flex">
                <span className="grid place-items-center rounded-l-lg border border-r-0 border-ink/15 bg-ink/[0.03] px-3 text-sm text-ink/70">
                  +91
                </span>
                <input
                  id={`${id}-phone`}
                  name="phone"
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel-national"
                  maxLength={14}
                  placeholder="10-digit mobile number"
                  className="input rounded-l-none"
                  aria-required="true"
                  aria-invalid={!!errors.phone}
                />
              </div>
            </Field>

            <Field label="Enquiry" htmlFor={`${id}-message`}>
              <textarea
                id={`${id}-message`}
                name="message"
                rows={3}
                placeholder="Where and when do you want to travel? How many people?"
                className="input resize-none"
              />
            </Field>

            <button type="submit" className="btn btn-whatsapp mt-1 w-full">
              <WhatsAppIcon className="size-5" />
              Send on WhatsApp
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

function Field({
  label,
  required,
  error,
  htmlFor,
  children,
}: {
  label: string;
  required?: boolean;
  error?: string;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-1.5 block text-sm font-medium text-ink/80">
        {label}
        {required && (
          <span className="text-red-600" aria-hidden>
            {" "}
            *
          </span>
        )}
      </label>
      {children}
      {error && (
        <p role="alert" className="mt-1 text-xs font-medium text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from "react";
import { ArrowRight, CheckCircle2, Phone, X } from "@/components/ui/icons";
import { enquiryTypes } from "@/lib/content";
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

  const options = useMemo(() => {
    if (subject && !enquiryTypes.includes(subject)) return [subject, ...enquiryTypes];
    return enquiryTypes;
  }, [subject]);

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
    const enquiry = String(fd.get("enquiry") ?? "");
    const date = String(fd.get("date") ?? "");
    const people = String(fd.get("people") ?? "");
    const message = String(fd.get("message") ?? "").trim();

    const next: Record<string, string> = {};
    if (name.length < 2) next.name = "Please enter your name";
    if (!/^[6-9]\d{9}$/.test(phone)) next.phone = "Please enter a 10-digit mobile number";
    setErrors(next);
    if (Object.keys(next).length) return;

    const lines = [
      `Namaste ${site.name}! I have an enquiry.`,
      ``,
      `*Name:* ${name}`,
      `*Mobile:* +91 ${phone}`,
      `*Enquiry for:* ${enquiry}`,
      date && `*Travel date:* ${formatDate(date)}`,
      people && `*Passengers:* ${people}`,
      context && `*Interested in:* ${context}`,
      message && `*Details:* ${message}`,
    ].filter(Boolean);

    const url = whatsappUrl(lines.join("\n"));
    window.dataLayer?.push({ event: "generate_lead", enquiry_type: enquiry });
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
        aria-labelledby={`${id}-title`}
        data-lenis-prevent
        className="modal-panel relative max-h-[92dvh] w-full overflow-y-auto rounded-t-2xl bg-white shadow-2xl sm:max-w-lg sm:rounded-2xl"
      >
        {/* Header */}
        <div className="relative overflow-hidden bg-ink px-6 pb-6 pt-7 text-white sm:px-8">
          <p className="text-sm font-semibold text-saffron-300">
            Quick enquiry
          </p>
          <h2 id={`${id}-title`} className="mt-2 text-2xl font-semibold leading-tight sm:text-[28px]">
            {subject ? (
              <>
                {subject.replace(/^Interested in /, "")}{" "}
                <span className="text-saffron-300">enquiry</span>
              </>
            ) : (
              <>
                Tell us where <span className="text-saffron-300">and when</span>
              </>
            )}
          </h2>
          <p className="mt-2 text-sm text-white/70">
            Fill this in and we&apos;ll continue on WhatsApp with a clear quote.
          </p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="absolute right-4 top-4 grid size-10 place-items-center rounded-full bg-white/10 transition hover:bg-white/20"
          >
            <X className="size-5" />
          </button>
        </div>

        {sentUrl ? (
          <div className="px-6 py-10 text-center sm:px-8">
            <CheckCircle2 className="mx-auto size-14 text-emerald-500" />
            <h3 className="mt-4 text-xl font-semibold text-ink">Opening WhatsApp…</h3>
            <p className="mx-auto mt-2 max-w-sm text-sm text-ink/70">
              Your details are ready in a WhatsApp message. Just press send. Didn&apos;t open?
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
              <a href={sentUrl} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
                <WhatsAppIcon className="size-5" /> Open WhatsApp
              </a>
              <a href={telUrl} className="btn btn-outline">
                <Phone className="size-4" /> Call {site.phoneDisplay}
              </a>
            </div>
          </div>
        ) : (
          <form onSubmit={onSubmit} noValidate className="grid grid-cols-2 gap-x-3 gap-y-4 px-6 py-6 sm:gap-x-4 sm:px-8">
            <Field label="Your name" error={errors.name} className="col-span-2">
              <input
                ref={firstInput}
                name="name"
                autoComplete="name"
                placeholder="e.g. Rahul Sharma"
                className="input"
                aria-invalid={!!errors.name}
              />
            </Field>

            <Field label="Mobile number" error={errors.phone} className="col-span-2">
              <div className="flex">
                <span className="grid place-items-center rounded-l-lg border border-r-0 border-ink/15 bg-cream px-3 text-sm text-ink/70">
                  +91
                </span>
                <input
                  name="phone"
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel-national"
                  maxLength={14}
                  placeholder="10-digit mobile number"
                  className="input rounded-l-none"
                  aria-invalid={!!errors.phone}
                />
              </div>
            </Field>

            <Field label="Enquiry for" className="col-span-2">
              <select name="enquiry" defaultValue={subject ?? enquiryTypes[0]} className="input">
                {options.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            </Field>

            <Field label="Travel date (optional)">
              <input name="date" type="date" className="input" />
            </Field>

            <Field label="Passengers (optional)">
              <input name="people" type="number" min={1} max={60} placeholder="e.g. 4" className="input" />
            </Field>

            <Field label="Anything else? (optional)" className="col-span-2">
              <textarea
                name="message"
                rows={2}
                placeholder="Flight time, pickup area, luggage, elderly passengers…"
                className="input resize-none"
              />
            </Field>

            <button type="submit" className="btn btn-whatsapp group mt-1 w-full col-span-2">
              <WhatsAppIcon className="size-5" />
              Submit &amp; continue on WhatsApp
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </button>
            <p className="text-center text-xs text-ink/50 col-span-2">
              No payment needed to enquire. By submitting, you agree to be contacted about this enquiry.
            </p>
          </form>
        )}
      </div>
    </div>
  );
}

function Field({
  label,
  error,
  className = "",
  children,
}: {
  label: string;
  error?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1.5 block text-sm font-medium text-ink/80">{label}</span>
      {children}
      {error && <span className="mt-1 block text-xs font-medium text-red-600">{error}</span>}
    </label>
  );
}

function formatDate(iso: string) {
  const [y, m, d] = iso.split("-");
  return d && m && y ? `${d}/${m}/${y}` : iso;
}

"use client";

import { createContext, useCallback, useContext, useEffect, useId, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ArrowRight, Check, CheckCircle2, Phone, X } from "@/components/ui/icons";
import urbania from "@/assets/images/fleet/urbania-ganganagar.webp";
import Logo from "@/components/ui/Logo";
import { site, telUrl, whatsappUrl } from "@/lib/site";
import { setScrollLocked } from "@/components/motion/SmoothScroll";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

type OpenOptions = { subject?: string; context?: string; auto?: boolean };
type EnquiryContextValue = { open: (opts?: OpenOptions) => void };

const EnquiryContext = createContext<EnquiryContextValue | null>(null);

/** The popup opens by itself this long after the page loads and after every close. */
const AUTO_OPEN_MS = 15_000;
/** Set once the visitor has sent an enquiry: no more automatic popups this session. */
const SENT_KEY = "gg-enquiry-sent";
/** Pages that are already a booking form. */
const NO_AUTO_OPEN = ["/book-a-ride/", "/contact-us/"];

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
  const pathname = usePathname();

  // Auto-open every 15 s while the popup is closed. Waits another round if the
  // visitor is typing in a form, has the menu open or is on another tab.
  useEffect(() => {
    if (isOpen || NO_AUTO_OPEN.includes(pathname)) return;
    let timer = 0;
    const tick = () => {
      if (sessionStorage.getItem(SENT_KEY)) return;
      const busy =
        document.hidden ||
        document.documentElement.style.overflow === "hidden" ||
        document.activeElement?.matches("input, textarea, select");
      if (busy) timer = window.setTimeout(tick, AUTO_OPEN_MS);
      else open({ auto: true });
    };
    timer = window.setTimeout(tick, AUTO_OPEN_MS);
    return () => window.clearTimeout(timer);
  }, [isOpen, pathname, open]);

  const value = useMemo(() => ({ open }), [open]);

  return (
    <EnquiryContext.Provider value={value}>
      {children}
      <EnquiryModal
        key={nonce}
        isOpen={isOpen}
        opened={nonce > 0}
        auto={opts.auto}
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
  opened,
  auto,
  subject,
  context,
  onClose,
}: {
  isOpen: boolean;
  /** False until the first open, so the side photo isn't downloaded before it's needed. */
  opened: boolean;
  /** Opened by the timer: don't pull up the phone keyboard. */
  auto?: boolean;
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
    window.dataLayer?.push({ event: "popup_open", trigger: auto ? "auto" : "click" });
    const t = window.setTimeout(() => (auto ? dialogRef.current : firstInput.current)?.focus(), 250);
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
  }, [isOpen, auto, onClose]);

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
    try {
      sessionStorage.setItem(SENT_KEY, "1");
    } catch {}
    setSentUrl(url);
  }

  return (
    <div
      className="modal-root fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
      data-open={isOpen}
      aria-hidden={!isOpen}
    >
      <button
        type="button"
        aria-label="Close enquiry form"
        tabIndex={-1}
        onClick={onClose}
        className="modal-backdrop absolute inset-0 bg-ink/70"
      />

      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={`${id}-title`}
        tabIndex={-1}
        data-lenis-prevent
        className="modal-panel relative grid max-h-[calc(100dvh-2rem)] w-full max-w-[420px] overflow-y-auto rounded-2xl bg-cream shadow-2xl outline-none md:max-w-[780px] md:grid-cols-[320px_1fr]"
      >
        {/* Photo side (tablet and up) */}
        <aside className="relative hidden flex-col justify-between overflow-hidden bg-ink p-7 text-white md:flex">
          {opened && (
            <Image
              src={urbania}
              alt=""
              fill
              sizes="320px"
              className="object-cover"
              style={{ objectPosition: "35% center" }}
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/75 to-ink/30" />
          <div className="relative">
            <Logo light />
          </div>
          <div className="relative">
            <p className="font-display text-xl font-semibold leading-snug">
              Rides from Sri Ganganagar, <span className="text-saffron-300">planned around you</span>
            </p>
            <ul className="mt-5 space-y-3 text-sm text-white/80">
              {["Chauffeur-driven, 4 to 26 seats", "Delhi Airport drops at T1, T2 and T3", "Tours, yatras and wedding cars"].map(
                (t) => (
                  <li key={t} className="flex items-center gap-2.5">
                    <span className="grid size-5 shrink-0 place-items-center rounded-full bg-saffron text-white">
                      <Check className="size-3" />
                    </span>
                    {t}
                  </li>
                ),
              )}
            </ul>
          </div>
        </aside>

        <div className="relative p-6 sm:p-8">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="absolute right-3 top-3 grid size-10 place-items-center rounded-full bg-white text-ink/70 shadow-sm transition hover:text-ink"
          >
            <X className="size-5" />
          </button>

          {sentUrl ? (
            <div className="py-6 text-center">
              <CheckCircle2 className="mx-auto size-14 text-whatsapp" />
              <h2 id={`${id}-title`} className="mt-4 font-display text-2xl font-semibold tracking-tight text-ink">
                WhatsApp is opening…
              </h2>
              <p className="mx-auto mt-2 max-w-xs text-sm text-ink/65">
                Your details are ready in WhatsApp. Just press send. Didn&apos;t open?
              </p>
              <div className="mt-6 grid gap-2.5">
                <a href={sentUrl} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
                  <WhatsAppIcon className="size-5" /> Open WhatsApp
                </a>
                <a href={telUrl} className="btn btn-outline">
                  <Phone className="size-4" /> Call {site.phoneDisplay}
                </a>
              </div>
            </div>
          ) : (
            <>
              <p className="eyebrow pr-12">{subject ?? "Get a Quote"}</p>
              <h2 id={`${id}-title`} className="mt-2 pr-8 font-display text-2xl font-semibold tracking-tight text-ink sm:text-[1.7rem]">
                Tell us about <span className="text-saffron-600">your trip</span>
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink/60">
                Share your name and number. We&apos;ll reply on WhatsApp with the right vehicle and fare.
              </p>

              <form onSubmit={onSubmit} noValidate className="mt-6 grid gap-4">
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
                    <span className="grid place-items-center rounded-l-lg border border-r-0 border-ink/15 bg-white px-3 text-sm font-medium text-ink/70">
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

                {/* Same button as the hero: white sweeps over saffron, arrow swaps */}
                <button
                  type="submit"
                  className="hx-hover relative isolate mt-1 flex w-full items-center justify-between gap-3 overflow-hidden rounded-lg border border-saffron bg-saffron py-1.5 pl-5 pr-1.5 font-display text-[15px] font-semibold text-ink transition-transform duration-200 active:scale-[0.98]"
                >
                  <span aria-hidden className="hx-fill bg-white" />
                  <span className="flex items-center gap-2.5">
                    <WhatsAppIcon className="size-5" />
                    Send on WhatsApp
                  </span>
                  <span aria-hidden className="hx-arrow size-10 rounded-md bg-ink text-white">
                    <ArrowRight className="size-[18px]" />
                    <ArrowRight className="size-[18px]" />
                  </span>
                </button>
              </form>

              <p className="mt-4 text-center text-sm text-ink/55">
                Prefer to talk?{" "}
                <a href={telUrl} className="font-semibold text-ink underline-offset-4 hover:text-saffron-600 hover:underline">
                  Call {site.phoneDisplay}
                </a>
              </p>
            </>
          )}
        </div>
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
      <label htmlFor={htmlFor} className="mb-1.5 block text-xs font-semibold text-ink/60">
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

"use client";

import Image, { getImageProps } from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowLeft, ArrowRight, CalendarDays, MapPin, Pause, Play } from "@/components/ui/icons";
import { heroSlides, type HeroSlide } from "@/lib/heroSlides";
import { whatsappUrl } from "@/lib/site";
import { useEnquiry } from "@/components/enquiry/EnquiryProvider";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { scrollToHash } from "@/components/motion/SmoothScroll";
import type { Lead } from "@/lib/leads";
import HeroLeadForm from "./HeroLeadForm";
import HeroThankYou from "./HeroThankYou";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const N = heroSlides.length;
/** How long each slide stays on screen. */
const SLIDE_MS = 6000;
/** Slide change: background and text move together, in about one second. */
const MOVE = 1.05;
const EASE = "power4.inOut";
/** Photo settles from a slight zoom after each change, then stays still (no
 *  full-screen repaint every frame for the rest of the slide). */
const ZOOM = 2.4;

const pad = (n: number) => String(n + 1).padStart(2, "0");

/* prefers-reduced-motion, read without a setState-in-effect */
const reducedQuery = "(prefers-reduced-motion: reduce)";
function subscribeReduced(cb: () => void) {
  const mq = window.matchMedia(reducedQuery);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}
const getReduced = () => window.matchMedia(reducedQuery).matches;

function Words({ text, className = "" }: { text: string; className?: string }) {
  return (
    <>
      {text.split(" ").map((w, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.12em] align-bottom">
          <span className={`hs-word inline-block ${className}`}>{w}&nbsp;</span>
        </span>
      ))}
    </>
  );
}

/** Full-bleed slide photo. A slide can carry a portrait photo for phones. */
function SlideImage({ slide, first }: { slide: HeroSlide; first: boolean }) {
  const style = { objectPosition: slide.position };
  if (!slide.mobileImage) {
    return (
      <Image
        src={slide.image}
        alt={slide.alt}
        fill
        sizes="100vw"
        placeholder="blur"
        preload={first}
        loading="eager"
        fetchPriority={first ? "high" : "auto"}
        className="object-cover"
        style={style}
      />
    );
  }
  const {
    props: { srcSet: portrait },
  } = getImageProps({ src: slide.mobileImage, alt: slide.alt, sizes: "100vw" });
  const { props } = getImageProps({ src: slide.image, alt: slide.alt, sizes: "100vw", loading: "eager" });
  return (
    <picture>
      <source media="(orientation: portrait)" srcSet={portrait} sizes="100vw" />
      <img
        {...props}
        alt={slide.alt}
        className="absolute inset-0 size-full object-cover"
        style={{
          ...style,
          backgroundImage: `url("${slide.image.blurDataURL}")`,
          backgroundSize: "cover",
          backgroundPosition: slide.position,
        }}
      />
    </picture>
  );
}

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const bgRefs = useRef<(HTMLDivElement | null)[]>([]);
  const textRefs = useRef<(HTMLDivElement | null)[]>([]);
  const activeRef = useRef(0);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const zoomRef = useRef<gsap.core.Tween | null>(null);
  const swipe = useRef<{ x: number; y: number } | null>(null);

  const { open } = useEnquiry();
  const [active, setActive] = useState(0);
  /** Slides whose photo is in the DOM (current, next and previous are loaded ahead). */
  const [mounted, setMounted] = useState<number[]>([0]);
  const [userPaused, setUserPaused] = useState(false);
  /** Tab hidden or hero scrolled out of view */
  const [offscreen, setOffscreen] = useState(false);
  /** Set after the call-back form is sent: the hero shows the thank-you screen (same URL). */
  const [lead, setLead] = useState<Lead | null>(null);
  /** Someone is typing in the form: hold the current slide. */
  const [formActive, setFormActive] = useState(false);
  const reduced = useSyncExternalStore(subscribeReduced, getReduced, () => false);
  const playing = !userPaused && !offscreen && !reduced && !lead && !formActive;

  /* Intro on first load + scroll parallax */
  useGSAP(
    () => {
      const first = textRefs.current[0];
      const zoom = bgRefs.current[0]?.querySelector(".hs-zoom");
      if (!first || !zoom) return;
      const words = first.querySelectorAll(".hs-word");
      const fades = [...first.querySelectorAll(".hs-fade"), ...gsap.utils.toArray<Element>(".hero-fade")];

      if (window.matchMedia(reducedQuery).matches) {
        gsap.set(words, { y: 0, yPercent: 0 });
        gsap.set(fades, { opacity: 1, y: 0 });
        return;
      }

      zoomRef.current = gsap.fromTo(zoom, { scale: 1.16 }, { scale: 1, duration: ZOOM, ease: "expo.out" });
      gsap
        .timeline({ defaults: { ease: "expo.out" } })
        .to(words, { y: 0, duration: 1.2, stagger: 0.045 }, 0.15)
        .to(fades, { opacity: 1, y: 0, duration: 1, stagger: 0.08 }, 0.55);

      gsap.to(".hero-parallax", {
        yPercent: 18,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });
    },
    { scope: root },
  );

  /* Move to a slide. dir 1 = new slide comes in from the right. */
  function goTo(next: number, dir: 1 | -1) {
    const prev = activeRef.current;
    if (next === prev) return;
    tlRef.current?.progress(1).kill();
    zoomRef.current?.kill();
    activeRef.current = next;
    setActive(next);
    setMounted((m) => (m.includes(next) ? m : [...m, next]));

    const inBg = bgRefs.current[next];
    const outBg = bgRefs.current[prev];
    const inText = textRefs.current[next];
    const outText = textRefs.current[prev];
    if (!inBg || !outBg || !inText || !outText) return;
    const q = (el: Element, sel: string) => el.querySelectorAll(sel);

    if (reduced) {
      gsap.set([outBg, outText], { autoAlpha: 0 });
      gsap.set([inBg, inText], { autoAlpha: 1, xPercent: 0 });
      gsap.set(q(inText, ".hs-word"), { y: 0, yPercent: 0 });
      gsap.set(q(inText, ".hs-fade"), { opacity: 1, y: 0 });
      return;
    }

    gsap.set(outBg, { zIndex: 1 });
    gsap.set(inBg, { autoAlpha: 1, zIndex: 2, xPercent: 100 * dir });
    gsap.set(q(inBg, ".hs-move"), { xPercent: -55 * dir });
    gsap.set(q(inBg, ".hs-shade"), { opacity: 0 });

    zoomRef.current = gsap.fromTo(q(inBg, ".hs-zoom"), { scale: 1.14 }, { scale: 1, duration: ZOOM, ease: "expo.out" });

    tlRef.current = gsap
      .timeline({
        onComplete: () => {
          gsap.set(outBg, { autoAlpha: 0, zIndex: 0 });
          gsap.set(q(outBg, ".hs-move"), { xPercent: 0 });
          gsap.set(q(outBg, ".hs-shade"), { opacity: 0 });
        },
      })
      // Background: new photo slides in, old one drifts and darkens behind it
      .to(inBg, { xPercent: 0, duration: MOVE, ease: EASE }, 0)
      .to(q(inBg, ".hs-move"), { xPercent: 0, duration: MOVE, ease: EASE }, 0)
      .to(q(outBg, ".hs-move"), { xPercent: -30 * dir, duration: MOVE, ease: EASE }, 0)
      .to(q(outBg, ".hs-shade"), { opacity: 0.55, duration: MOVE, ease: EASE }, 0)
      // Text: old text leaves fast, new text rises in with the photo
      .to(q(outText, ".hs-word"), { yPercent: -110, duration: 0.42, ease: "power3.in", stagger: 0.012 }, 0)
      .to(q(outText, ".hs-fade"), { opacity: 0, y: -14, duration: 0.34, ease: "power2.in", stagger: 0.03 }, 0)
      .set(outText, { autoAlpha: 0 }, 0.5)
      .set(inText, { autoAlpha: 1 }, 0.3)
      .fromTo(
        q(inText, ".hs-word"),
        { y: 0, yPercent: 110 },
        { yPercent: 0, duration: 0.95, ease: "expo.out", stagger: 0.035 },
        0.38,
      )
      .fromTo(
        q(inText, ".hs-fade"),
        { opacity: 0, y: 22 },
        { opacity: 1, y: 0, duration: 0.85, ease: "expo.out", stagger: 0.07 },
        0.5,
      );
  }

  /* Stop running slide tweens if the page unmounts. */
  useEffect(
    () => () => {
      tlRef.current?.kill();
      zoomRef.current?.kill();
    },
    [],
  );

  const next = () => goTo((activeRef.current + 1) % N, 1);
  const prev = () => goTo((activeRef.current - 1 + N) % N, -1);
  const pick = (i: number) => goTo(i, i > activeRef.current ? 1 : -1);

  /* Load the next and previous photos once the page has loaded. */
  useEffect(() => {
    const ahead = [(active + 1) % N, (active - 1 + N) % N];
    const add = () => setMounted((m) => (ahead.every((i) => m.includes(i)) ? m : [...new Set([...m, ...ahead])]));
    if (document.readyState === "complete") {
      const t = window.setTimeout(add, 250);
      return () => window.clearTimeout(t);
    }
    window.addEventListener("load", add, { once: true });
    return () => window.removeEventListener("load", add);
  }, [active]);

  /* Pause autoplay when the tab is hidden or the hero is scrolled away. */
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let inView = true;
    const update = () => setOffscreen(!inView || document.hidden);
    const io = new IntersectionObserver(
      ([e]) => {
        inView = e.isIntersecting;
        update();
      },
      { threshold: 0.2 },
    );
    io.observe(el);
    document.addEventListener("visibilitychange", update);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  /* Thank-you screen: bring the top of the hero into view (the form sits lower on phones). */
  useEffect(() => {
    if (!lead) return;
    const el = root.current;
    if (el && el.getBoundingClientRect().top < -10) scrollToHash("#top");
  }, [lead]);

  const onPointerDown = (e: React.PointerEvent) => {
    if (lead) return;
    if ((e.target as HTMLElement).closest("a, button, input, select, textarea")) return;
    swipe.current = { x: e.clientX, y: e.clientY };
  };
  const onPointerUp = (e: React.PointerEvent) => {
    const s = swipe.current;
    swipe.current = null;
    if (!s) return;
    const dx = e.clientX - s.x;
    const dy = e.clientY - s.y;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      if (dx < 0) next();
      else prev();
    }
  };
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (lead || (e.target as HTMLElement).closest("input, select, textarea")) return;
    if (e.key === "ArrowRight") next();
    if (e.key === "ArrowLeft") prev();
  };

  return (
    <section ref={root} id="top" className="relative">
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label="Our tours and services"
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => {
          swipe.current = null;
        }}
        onKeyDown={onKeyDown}
        className="relative isolate touch-pan-y overflow-hidden bg-ink text-white"
      >
        <h1 className="sr-only">
          Taxi &amp; Tour Service in Sri Ganganagar: Delhi Airport Transfers, Char Dham, 4 Dham, 12 Jyotirlinga
          and Ayodhya Yatras, Kashmir, Manali and Nainital Tours, and Wedding Cars
        </h1>

        {/* Background photos */}
        <div className="hero-parallax absolute inset-0 -z-10" aria-hidden>
          {heroSlides.map((s, i) => (
            <div
              key={s.id}
              ref={(el) => {
                bgRefs.current[i] = el;
              }}
              className={`absolute inset-0 overflow-hidden bg-ink ${i === 0 ? "" : "invisible"}`}
            >
              <div className="hs-move absolute inset-0">
                <div className="hs-zoom absolute inset-0">
                  {(mounted.includes(i) || i === active) && <SlideImage slide={s} first={i === 0} />}
                </div>
              </div>
              <div className="hs-shade pointer-events-none absolute inset-0 bg-ink opacity-0" />
            </div>
          ))}
        </div>
        <div className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-r from-ink/85 via-ink/45 to-ink/5" />
        <div className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-b from-ink/65 via-transparent to-ink/90" />
        {lead && <div className="pointer-events-none absolute inset-0 -z-10 bg-ink/65" />}

        {lead && <HeroThankYou lead={lead} onBack={() => setLead(null)} />}

        {/* Slide text + call-back form; controls below. Phones: text, controls, then the form. */}
        <div
          className={`hero-content container-x grid min-h-[100svh] grid-cols-1 content-center gap-y-8 pb-28 pt-28 sm:pt-32 lg:grid-cols-[minmax(0,1fr)_380px] lg:grid-rows-[1fr_auto] lg:gap-x-12 lg:pb-10 xl:gap-x-20 ${
            lead ? "hidden" : ""
          }`}
        >
          {/* Slide text, stacked in one cell so the height never jumps */}
          <div className="grid lg:col-start-1 lg:row-start-1 lg:self-center">
            {heroSlides.map((s, i) => (
              <div
                key={s.id}
                ref={(el) => {
                  textRefs.current[i] = el;
                }}
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${N}: ${s.tab}`}
                aria-hidden={i !== active}
                inert={i !== active}
                className={`col-start-1 row-start-1 max-w-3xl self-center ${i === 0 ? "" : "invisible"}`}
              >
                <p className="hs-fade font-display text-sm font-semibold text-saffron-300 sm:text-base">
                  {s.kicker}
                </p>

                <h2 className="mt-3 text-[clamp(2.1rem,4.4vw,3.9rem)] font-semibold leading-[1.1] tracking-[-0.01em]">
                  <span className="sr-only">
                    {s.title} {s.accent}
                  </span>
                  <span aria-hidden>
                    <Words text={s.title} />
                    <br />
                    <Words text={s.accent} className="text-saffron-300" />
                  </span>
                </h2>

                <p className="hs-fade mt-5 line-clamp-3 max-w-xl text-[15px] leading-relaxed text-white/80 sm:line-clamp-none sm:text-lg">
                  {s.text}
                </p>

                <ul className="hs-fade mt-5 flex flex-wrap items-center gap-2 text-xs font-medium">
                  <li className="inline-flex items-center gap-1.5 rounded-md bg-saffron px-3 py-1.5 font-semibold text-ink">
                    <CalendarDays className="size-3.5" />
                    {s.badge}
                  </li>
                  {s.stops.map((stop, j) => (
                    <li
                      key={stop}
                      className={`items-center gap-1.5 rounded-md bg-black/35 px-3 py-1.5 ${
                        j > 0 ? "hidden sm:inline-flex" : "inline-flex"
                      }`}
                    >
                      <MapPin className="size-3 text-saffron-300" />
                      {stop}
                    </li>
                  ))}
                </ul>

                <div className="hs-fade mt-7 hidden items-center gap-3 lg:flex">
                  <button
                    type="button"
                    onClick={() => open({ subject: s.enquiry })}
                    className="btn btn-light group !px-6 !py-3.5 text-[15px] sm:!px-7 sm:!py-4"
                  >
                    {s.cta}
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                  </button>
                  <a
                    href={whatsappUrl(s.whatsapp)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="WhatsApp for a Quote"
                    className="btn btn-glass size-[52px] !p-0 text-[15px] sm:size-auto sm:!px-7 sm:!py-4"
                  >
                    <WhatsAppIcon className="size-5" />
                    <span className="hidden sm:inline">WhatsApp for a Quote</span>
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Controls: counter, progress tabs, arrows */}
          <div className="hero-fade flex items-center gap-3 sm:gap-6 lg:col-span-2 lg:row-start-2">
            <p className="hidden shrink-0 tabular-nums sm:block" aria-live="polite">
              <span className="text-3xl font-semibold">{pad(active)}</span>
              <span className="text-sm text-white/50"> / {pad(N - 1)}</span>
            </p>

            <div className="flex min-w-0 flex-1 gap-1.5 sm:gap-3">
              {heroSlides.map((s, i) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => pick(i)}
                  aria-label={`Show slide ${i + 1}: ${s.tab}`}
                  aria-current={i === active ? "true" : undefined}
                  className="group min-w-0 flex-1 py-3 text-left"
                >
                  <span className="relative block h-[3px] overflow-hidden rounded-full bg-white/20">
                    <span
                      key={i === active ? `on-${active}` : "off"}
                      onAnimationEnd={i === active && playing ? next : undefined}
                      className={`absolute inset-0 origin-left rounded-full bg-saffron ${
                        i === active ? (reduced ? "" : "hs-progress") : i < active ? "" : "scale-x-0"
                      }`}
                      style={
                        i === active && !reduced
                          ? { animationDuration: `${SLIDE_MS}ms`, animationPlayState: playing ? "running" : "paused" }
                          : undefined
                      }
                    />
                  </span>
                  <span
                    className={`mt-2.5 hidden truncate text-[13px] font-medium transition-colors lg:block ${
                      i === active ? "text-white" : "text-white/50 group-hover:text-white/90"
                    }`}
                  >
                    {s.tab}
                  </span>
                </button>
              ))}
            </div>

            <div className="flex shrink-0 items-center gap-2">
              {!reduced && (
                <button
                  type="button"
                  onClick={() => setUserPaused((p) => !p)}
                  aria-label={userPaused ? "Play slideshow" : "Pause slideshow"}
                  className="grid size-10 place-items-center rounded-full border border-white/25 bg-white/10 transition hover:bg-white/20"
                >
                  {userPaused ? <Play className="size-4" /> : <Pause className="size-4" />}
                </button>
              )}
              <button
                type="button"
                onClick={prev}
                aria-label="Previous slide"
                className="grid size-10 place-items-center rounded-full border border-white/25 bg-white/10 transition hover:bg-white/20 sm:size-11"
              >
                <ArrowLeft className="size-4" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next slide"
                className="grid size-10 place-items-center rounded-full bg-white text-ink transition hover:scale-105 sm:size-11"
              >
                <ArrowRight className="size-4" />
              </button>
            </div>
          </div>

          <HeroLeadForm
            onDone={setLead}
            onActiveChange={setFormActive}
            className="hero-fade lg:col-start-2 lg:row-start-1 lg:self-center"
          />
        </div>
      </div>
    </section>
  );
}

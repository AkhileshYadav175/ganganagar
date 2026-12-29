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
  /** True after the first slide change (the "Up next" card then keeps the old photo under its wipe) */
  const [moved, setMoved] = useState(false);
  /** True once a mouse is over the slide tabs: only then load their hover previews */
  const [peek, setPeek] = useState(false);
  /** Tab hidden or hero scrolled out of view */
  const [offscreen, setOffscreen] = useState(false);
  const reduced = useSyncExternalStore(subscribeReduced, getReduced, () => false);
  const playing = !userPaused && !offscreen && !reduced;

  /* First load: the first slide's text is in the HTML and shows at once (no
     entrance animation, so the page is readable from the first paint). Only the
     photo settles from a slight zoom. Plus the scroll parallax. */
  useGSAP(
    () => {
      const zoom = bgRefs.current[0]?.querySelector(".hs-zoom");
      if (!zoom || window.matchMedia(reducedQuery).matches) return;

      zoomRef.current = gsap.fromTo(zoom, { scale: 1.08 }, { scale: 1, duration: 1.6, ease: "expo.out" });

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
    setMoved(true);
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

  /* Fetch the next slide's photo ahead, once the page has loaded and the browser is idle.
     (Going back loads the previous photo on demand, behind its blur placeholder.) */
  useEffect(() => {
    const ahead = (active + 1) % N;
    const add = () => setMounted((m) => (m.includes(ahead) ? m : [...m, ahead]));
    let idle = 0;
    let timer = 0;
    const schedule = () => {
      if (typeof window.requestIdleCallback === "function") idle = window.requestIdleCallback(add, { timeout: 2000 });
      else timer = window.setTimeout(add, 300);
    };
    if (document.readyState === "complete") schedule();
    else window.addEventListener("load", schedule, { once: true });
    return () => {
      window.removeEventListener("load", schedule);
      if (idle) window.cancelIdleCallback(idle);
      window.clearTimeout(timer);
    };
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

  const onPointerDown = (e: React.PointerEvent) => {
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
    if ((e.target as HTMLElement).closest("input, select, textarea")) return;
    if (e.key === "ArrowRight") next();
    if (e.key === "ArrowLeft") prev();
  };

  const nextIdx = (active + 1) % N;
  const upNext = heroSlides[nextIdx];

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
        <h1 className="sr-only">Taxi &amp; Tour Service in Sri Ganganagar, with Dedicated Delhi Airport Transfers</h1>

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

        <div className="hero-content container-x flex min-h-[100svh] flex-col pb-36 pt-28 sm:pt-32 lg:pb-12">
          <div className="grid flex-1 items-center gap-10 xl:grid-cols-[1fr_auto]">
            {/* Slide text, stacked in one cell so the height never jumps */}
            <div className="grid">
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

                  <h2 className="mt-3 text-[clamp(2.1rem,5vw,4.25rem)] font-semibold leading-[1.1] tracking-[-0.01em]">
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

                  <div className="hs-fade mt-7 flex items-center gap-3">
                    {/* Main action: white sweeps over saffron, arrow swaps */}
                    <button
                      type="button"
                      onClick={() => open({ subject: s.enquiry })}
                      className="hx-hover relative isolate inline-flex items-center gap-3 overflow-hidden whitespace-nowrap rounded-lg border border-saffron bg-saffron py-1.5 pl-4 pr-1.5 font-display text-sm font-semibold text-ink transition-transform duration-200 active:scale-[0.97] sm:gap-5 sm:pl-6 sm:text-[15px]"
                    >
                      <span aria-hidden className="hx-fill bg-white" />
                      {s.cta}
                      <span aria-hidden className="hx-arrow size-10 rounded-md bg-ink text-white">
                        <ArrowRight className="size-[18px]" />
                        <ArrowRight className="size-[18px]" />
                      </span>
                    </button>
                    {/* WhatsApp: icon tile on phones, outlined with label from sm */}
                    <a
                      href={whatsappUrl(s.whatsapp)}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="WhatsApp for a Quote"
                      className="hx-hover relative isolate inline-flex size-[54px] shrink-0 items-center justify-center gap-3 overflow-hidden whitespace-nowrap rounded-lg bg-whatsapp font-display text-[15px] font-semibold text-white transition-[color,transform] duration-300 active:scale-[0.97] sm:size-auto sm:border sm:border-white/40 sm:bg-black/25 sm:py-1.5 sm:pl-1.5 sm:pr-5 sm:hover:text-ink"
                    >
                      <span aria-hidden className="hx-fill hidden bg-white sm:block" />
                      <span className="grid place-items-center rounded-md sm:size-10 sm:bg-whatsapp sm:text-white">
                        <WhatsAppIcon className="size-6 sm:size-5" />
                      </span>
                      <span className="hidden sm:inline">WhatsApp for a Quote</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>

            {/* Up next (large screens): the next photo wipes in with each slide change */}
            <button
              type="button"
              onClick={next}
              aria-label={`Next: ${upNext.title} ${upNext.accent}`}
              className="hx-hover group hidden w-[17.5rem] self-end text-left xl:block"
            >
              <span className="relative block aspect-[4/3] overflow-hidden rounded-lg bg-ink-2 ring-1 ring-white/15">
                {/* What the card showed before (the slide now on screen) stays under the wipe */}
                {moved && (
                  <Image src={heroSlides[active].image} alt="" fill sizes="280px" className="object-cover" />
                )}
                <span key={nextIdx} className="hx-wipe absolute inset-0 overflow-hidden">
                  <span className="absolute inset-0">
                    <Image
                      src={upNext.image}
                      alt=""
                      fill
                      sizes="280px"
                      className="object-cover transition-transform duration-700 ease-[var(--ease-expo)] group-hover:scale-105"
                    />
                  </span>
                </span>
                <span className="absolute inset-x-0 bottom-0 h-3/4 bg-linear-to-t from-ink/90 via-ink/40 to-transparent" />
                <span className="absolute inset-x-4 bottom-4 flex items-end gap-3">
                  <span key={`t-${nextIdx}`} className="hs-pop min-w-0 flex-1 [animation-delay:0.45s]">
                    <span className="block font-display text-xs font-semibold tabular-nums text-white/70">
                      Up next · {pad(nextIdx)} / {pad(N - 1)}
                    </span>
                    <span className="mt-1.5 block truncate font-display text-[15px] font-semibold">
                      {upNext.title.replace(/,$/, "")}
                    </span>
                    <span className="block truncate text-sm font-semibold text-saffron-300">{upNext.accent}</span>
                  </span>
                  <span aria-hidden className="hx-arrow size-9 shrink-0 rounded-md bg-white text-ink">
                    <ArrowRight className="size-4" />
                    <ArrowRight className="size-4" />
                  </span>
                </span>
              </span>
            </button>
          </div>

          {/* Slide navigator: counter, tabs with progress, arrows */}
          <div className="hero-fade mt-9 flex flex-wrap items-center gap-x-4 gap-y-3 border-t border-white/15 pt-4 lg:mt-12 lg:flex-nowrap lg:items-stretch lg:gap-x-8 lg:pt-0">
            {/* Counter: the digits roll like an odometer */}
            <div className="min-w-0 flex-1 lg:flex-none lg:pt-5">
              <p aria-live={playing ? "off" : "polite"} className="flex items-baseline gap-1.5 font-display tabular-nums">
                <span className="sr-only">
                  Slide {active + 1} of {N}: {heroSlides[active].tab}
                </span>
                <span aria-hidden className="relative block h-[1em] overflow-hidden text-[28px] font-semibold leading-none sm:text-[34px]">
                  <span
                    className="block transition-transform duration-700 ease-[var(--ease-expo)]"
                    style={{ transform: `translateY(${-active}em)` }}
                  >
                    {heroSlides.map((s, i) => (
                      <span key={s.id} className="block h-[1em]">
                        {pad(i)}
                      </span>
                    ))}
                  </span>
                </span>
                <span aria-hidden className="text-sm text-white/45">
                  / {pad(N - 1)}
                </span>
              </p>
              {/* Current slide name (phones and tablets; the tabs show it on large screens) */}
              <p aria-hidden className="mt-1.5 overflow-hidden lg:hidden">
                <span key={active} className="hx-roll block truncate font-display text-[13px] font-semibold text-saffron-300">
                  {heroSlides[active].tab}
                </span>
              </p>
            </div>

            {/* Tabs. Large screens: one thin line across, the active stretch fills in saffron,
                a highlight slides behind the active tab, and hovering shows the photo. */}
            <div
              className="relative order-last grid w-full grid-cols-8 gap-1.5 lg:order-none lg:w-auto lg:min-w-0 lg:flex-1 lg:gap-0"
              onPointerEnter={(e) => {
                if (e.pointerType === "mouse") setPeek(true);
              }}
            >
              <span
                aria-hidden
                className="absolute inset-y-0 left-0 hidden rounded-b-md bg-white/[0.07] transition-transform duration-700 ease-[var(--ease-expo)] lg:block"
                style={{ width: `${100 / N}%`, transform: `translateX(${active * 100}%)` }}
              />
              {heroSlides.map((s, i) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => pick(i)}
                  aria-label={`Show slide ${i + 1}: ${s.tab}`}
                  aria-current={i === active ? "true" : undefined}
                  className="group/tab relative min-w-0 py-2.5 text-left lg:flex lg:flex-col lg:justify-start lg:px-3 lg:pb-4 lg:pt-5"
                >
                  {/* Progress: own bar on phones, part of the top line on large screens */}
                  <span className="relative block h-[3px] overflow-hidden rounded-full bg-white/20 lg:absolute lg:inset-x-0 lg:-top-px lg:h-0.5 lg:rounded-none lg:bg-transparent">
                    <span
                      key={i === active ? `on-${active}` : "off"}
                      onAnimationEnd={i === active && playing ? next : undefined}
                      className={`absolute inset-0 origin-left ${
                        i === active
                          ? `bg-saffron ${reduced ? "" : "hs-progress"}`
                          : i < active
                            ? "bg-white/60"
                            : "scale-x-0"
                      }`}
                      style={
                        i === active && !reduced
                          ? { animationDuration: `${SLIDE_MS}ms`, animationPlayState: playing ? "running" : "paused" }
                          : undefined
                      }
                    />
                  </span>
                  <span className="hidden lg:block">
                    <span
                      className={`block font-display text-xs font-semibold tabular-nums transition-colors duration-300 ${
                        i === active ? "text-saffron-300" : "text-white/40"
                      }`}
                    >
                      {pad(i)}
                    </span>
                    <span
                      className={`mt-1 line-clamp-2 text-xs font-semibold leading-snug transition-colors duration-300 xl:text-[13px] ${
                        i === active ? "text-white" : "text-white/55 group-hover/tab:text-white"
                      }`}
                    >
                      {s.tab}
                    </span>
                  </span>
                  {/* Photo preview on hover (mouse only, mounted on first hover) */}
                  {peek && i !== active && (
                    <span
                      aria-hidden
                      className="pointer-events-none absolute bottom-full left-0 z-10 mb-3 hidden w-44 translate-y-2 opacity-0 transition duration-300 ease-[var(--ease-expo)] group-hover/tab:translate-y-0 group-hover/tab:opacity-100 lg:block"
                    >
                      <span className="relative block aspect-[16/10] overflow-hidden rounded-md bg-ink-2 shadow-lg ring-1 ring-white/20">
                        <Image src={s.image} alt="" fill sizes="176px" className="object-cover" />
                      </span>
                    </span>
                  )}
                </button>
              ))}
            </div>

            {/* Arrows: one joined group, the arrow swaps on hover and press */}
            <div className="flex shrink-0 self-center overflow-hidden rounded-lg border border-white/20 bg-black/25">
              {!reduced && (
                <button
                  type="button"
                  onClick={() => setUserPaused((p) => !p)}
                  aria-label={userPaused ? "Play slideshow" : "Pause slideshow"}
                  className="grid size-11 place-items-center transition-colors duration-300 hover:bg-white hover:text-ink active:bg-white/20"
                >
                  <span key={userPaused ? "play" : "pause"} className="hs-pop grid">
                    {userPaused ? <Play className="size-4" /> : <Pause className="size-4" />}
                  </span>
                </button>
              )}
              <button
                type="button"
                onClick={prev}
                aria-label="Previous slide"
                className="hx-hover grid size-11 place-items-center border-l border-white/20 transition-colors duration-300 hover:bg-white hover:text-ink active:bg-white/20"
              >
                <span aria-hidden className="hx-arrow" data-dir="prev">
                  <ArrowLeft className="size-[18px]" />
                  <ArrowLeft className="size-[18px]" />
                </span>
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next slide"
                className="hx-hover grid size-11 place-items-center bg-saffron text-ink transition-colors duration-300 hover:bg-white active:bg-saffron-600"
              >
                <span aria-hidden className="hx-arrow">
                  <ArrowRight className="size-[18px]" />
                  <ArrowRight className="size-[18px]" />
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

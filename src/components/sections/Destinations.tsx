"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Car, Lotus, Mountain } from "@/components/ui/icons";
import { destinations } from "@/lib/content";
import SectionHeading from "@/components/ui/SectionHeading";

const N = destinations.length;

/** Shortest signed distance between two indexes on a ring. */
function offsetOf(i: number, active: number) {
  let d = i - active;
  if (d > N / 2) d -= N;
  if (d < -N / 2) d += N;
  return d;
}

export default function Destinations() {
  const [active, setActive] = useState(2);
  const [paused, setPaused] = useState(false);
  /** Only autoplay while the carousel is on screen (saves work while scrolling). */
  const [inView, setInView] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  /** Finger / mouse drag: the cards follow the pointer, then settle on the nearest card. */
  const drag = useRef<{ x: number; y: number; dx: number; moved: boolean; id: number } | null>(null);
  const resumeTimer = useRef(0);
  const [vp, setVp] = useState({ w: 1200, h: 900 });

  const go = useCallback((dir: number) => setActive((a) => (a + dir + N) % N), []);

  useEffect(() => {
    const onResize = () => setVp({ w: window.innerWidth, h: window.innerHeight });
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Gentle autoplay, paused on hover / interaction / hidden tab.
  useEffect(() => {
    if (paused || !inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      if (!document.hidden) go(1);
    }, 5000);
    return () => window.clearInterval(id);
  }, [paused, inView, go, active]);

  useEffect(() => () => window.clearTimeout(resumeTimer.current), []);

  const setDrag = (px: number, dragging: boolean) => {
    const el = trackRef.current;
    if (!el) return;
    el.style.setProperty("--drag", `${px}px`);
    el.dataset.dragging = String(dragging);
  };

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Card size follows the screen height, so heading, cards and arrows fit on one screen.
  const phone = vp.w < 640;
  const cardH = Math.round(phone ? Math.min(400, Math.max(330, vp.h - 330)) : Math.min(440, Math.max(320, vp.h - 420)));
  const cardW = Math.round(Math.min(cardH * 0.74, vp.w * 0.72));
  /** Distance of the 1st and 2nd card on each side from the centre (side cards tuck behind). */
  const slot = [0, cardW * 0.8, cardW * 1.45];
  const gap = slot[1];

  const endDrag = (cancelled: boolean) => {
    const d = drag.current;
    if (!d) return;
    if (d.moved && !cancelled) {
      // Settle on the card closest to where it was let go (a short flick moves one card).
      let steps = Math.round(-d.dx / gap);
      if (steps === 0 && Math.abs(d.dx) > 40) steps = d.dx < 0 ? 1 : -1;
      steps = Math.max(-2, Math.min(2, steps));
      if (steps) go(steps);
    }
    setDrag(0, false);
    // Keep `moved` until the click that follows a drag has been ignored.
    window.setTimeout(() => (drag.current = null), 0);
    window.clearTimeout(resumeTimer.current);
    resumeTimer.current = window.setTimeout(() => setPaused(false), 1500);
  };

  return (
    <section ref={sectionRef} id="tours" className="mt-24 overflow-hidden sm:mt-32">
      <div className="container-x">
        <SectionHeading
          align="center"
          eyebrow="Your journey"
          title={
            <>
              Discover our most <span className="text-saffron-600">popular trips</span>
            </>
          }
        />
      </div>

      {/* Coverflow */}
      <div
        ref={trackRef}
        data-reveal
        className="group/cf relative mt-8 select-none sm:mt-10"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => {
          if (!drag.current) setPaused(false);
        }}
        onPointerDown={(e) => {
          if (e.pointerType === "mouse" && e.button !== 0) return;
          drag.current = { x: e.clientX, y: e.clientY, dx: 0, moved: false, id: e.pointerId };
          window.clearTimeout(resumeTimer.current);
          setPaused(true);
        }}
        onPointerMove={(e) => {
          const d = drag.current;
          if (!d || d.id !== e.pointerId) return;
          const dx = e.clientX - d.x;
          if (!d.moved) {
            if (Math.abs(dx) < 8 || Math.abs(dx) < Math.abs(e.clientY - d.y)) return;
            d.moved = true;
            e.currentTarget.setPointerCapture(e.pointerId);
          }
          // Past one card the pull gets heavier, so it never runs away from the finger.
          const lim = gap * 1.2;
          d.dx = Math.abs(dx) > lim ? Math.sign(dx) * (lim + (Math.abs(dx) - lim) * 0.35) : dx;
          setDrag(d.dx, true);
        }}
        onPointerUp={() => endDrag(false)}
        onPointerCancel={() => endDrag(true)}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(1);
          if (e.key === "ArrowLeft") go(-1);
        }}
        role="region"
        aria-roledescription="carousel"
        aria-label="Popular trips from Sri Ganganagar"
        style={{ touchAction: "pan-y", height: cardH }}
      >
        {destinations.map((d, i) => {
          const off = offsetOf(i, active);
          const abs = Math.abs(off);
          const visible = abs <= 2;
          const isActive = off === 0;
          const x = Math.sign(off) * (slot[Math.min(abs, 2)] + (abs > 2 ? cardW : 0));
          return (
            <article
              key={d.name}
              aria-hidden={!visible}
              className="absolute left-1/2 top-0 overflow-hidden rounded-2xl bg-ink text-white shadow-[0_30px_50px_-24px_rgba(11,26,43,0.65),0_10px_20px_-12px_rgba(11,26,43,0.4)] transition-[transform,opacity] duration-[650ms] ease-[cubic-bezier(0.25,1,0.5,1)] group-data-[dragging=true]/cf:transition-none"
              style={{
                width: cardW,
                height: cardH,
                marginLeft: -cardW / 2,
                // 2D only (no 3D tilt or filters): cheap for phones to animate.
                transform: `translate3d(calc(${x}px + var(--drag, 0px)), 0, 0) scale(${
                  isActive ? 1 : abs === 1 ? 0.86 : 0.74
                })`,
                opacity: visible ? 1 : 0,
                zIndex: 10 - abs,
                pointerEvents: visible ? "auto" : "none",
              }}
              onClick={() => {
                if (drag.current?.moved) return;
                if (!isActive) setActive(i);
              }}
            >
              {/* Photos only for cards on screen, plus the next one in line */}
              {(visible || abs === 3) && (
                <Image
                    src={d.image}
                    alt={`${d.name} trip from Sri Ganganagar`}
                    fill
                    placeholder="blur"
                    sizes="(min-width: 640px) 330px, 72vw"
                    draggable={false}
                    className="object-cover"
                />
              )}
              {/* Frosted lower half, edge to edge: the photo's tiny blurred preview, faded in with a
                  mask. Reads as a blur but costs nothing while the cards move. */}
              <div
                aria-hidden
                className="absolute inset-0"
                style={{
                  backgroundImage: `url("${d.image.blurDataURL}")`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  maskImage: "linear-gradient(to bottom, transparent 42%, #000 62%)",
                  WebkitMaskImage: "linear-gradient(to bottom, transparent 42%, #000 62%)",
                }}
              />
              <div className="absolute inset-0 bg-linear-to-b from-transparent from-45% to-black/45" />
              {/* Side cards sit a little darker than the one in front */}
              <div
                className={`absolute inset-0 bg-ink transition-opacity duration-500 ${isActive ? "opacity-0" : "opacity-15"}`}
              />

              <div className="absolute inset-x-0 bottom-0 p-1.5">
                <div className="px-2.5 pb-3">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="truncate text-[21px] font-medium tracking-[-0.01em]">{d.name}</h3>
                    <span className="shrink-0 rounded-full bg-black/80 px-3 py-1 text-[11px] font-semibold">
                      {d.days}
                    </span>
                  </div>
                  <p className="mt-1.5 line-clamp-3 text-[12.5px] leading-snug text-white/85">{d.text}</p>
                  <div className="mt-3 flex flex-wrap gap-1.5 text-[11px] font-medium">
                    <span className="inline-flex items-center gap-1 rounded-full bg-black/40 px-3 py-1 text-white/90">
                      {d.kind === "Hills" ? <Mountain className="size-3" /> : <Lotus className="size-3" />}
                      {d.kind === "Hills" ? "Hill trip" : "Pilgrimage"}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-black/40 px-3 py-1 text-white/90">
                      <Car className="size-3" /> Private cab
                    </span>
                  </div>
                </div>
                <Link
                  href={d.href}
                  tabIndex={visible ? 0 : -1}
                  draggable={false}
                  aria-label={`Explore the ${d.name} tour from Sri Ganganagar`}
                  onClick={(e) => {
                    e.stopPropagation();
                    if (drag.current?.moved) e.preventDefault();
                  }}
                  className="grid h-10 w-full place-items-center rounded-full bg-white text-sm font-medium text-ink transition-colors duration-200 hover:bg-saffron hover:text-white"
                >
                  Explore
                </Link>
              </div>
            </article>
          );
        })}
      </div>

      <div className="container-x mt-6 flex items-center justify-center gap-5 sm:mt-8">
        <button
          type="button"
          onClick={() => go(-1)}
          aria-label="Previous trip"
          className="grid size-11 place-items-center rounded-full border border-ink/15 text-ink/50 transition-colors hover:border-ink hover:text-ink"
        >
          <ArrowLeft className="size-[18px]" />
        </button>
        <Link
          href="/customized-tour-packages/"
          className="text-sm font-semibold text-ink transition-colors hover:text-saffron-600"
        >
          Plan a Custom Trip
        </Link>
        <button
          type="button"
          onClick={() => go(1)}
          aria-label="Next trip"
          className="grid size-11 place-items-center rounded-full border border-ink text-ink transition-colors hover:bg-ink hover:text-white"
        >
          <ArrowRight className="size-[18px]" />
        </button>
      </div>
    </section>
  );
}

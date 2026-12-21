"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, CalendarDays, Lotus, Mountain } from "@/components/ui/icons";
import { destinations } from "@/lib/content";
import { useEnquiry } from "@/components/enquiry/EnquiryProvider";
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
  const { open } = useEnquiry();
  const [active, setActive] = useState(2);
  const [filter, setFilter] = useState<"All" | "Hills" | "Pilgrimage">("All");
  const [paused, setPaused] = useState(false);
  /** Only autoplay while the carousel is on screen (saves work while scrolling). */
  const [inView, setInView] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const drag = useRef<{ x: number; moved: boolean } | null>(null);
  const [vw, setVw] = useState(1200);

  const go = useCallback((dir: number) => setActive((a) => (a + dir + N) % N), []);

  useEffect(() => {
    const onResize = () => setVw(window.innerWidth);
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
    }, 4500);
    return () => window.clearInterval(id);
  }, [paused, inView, go]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const pickFilter = (f: typeof filter) => {
    setFilter(f);
    if (f !== "All") {
      const idx = destinations.findIndex((d) => d.kind === f);
      if (idx >= 0) setActive(idx);
    }
  };

  // Card geometry depends on screen width.
  const cardW = vw < 640 ? Math.min(vw * 0.72, 300) : vw < 1024 ? 300 : 340;
  const gap = vw < 640 ? cardW * 0.62 : cardW * 0.78;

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
          text="Destinations our customers often ask us to plan. Every trip can be adjusted to your dates, group size and pace."
        />

        <div data-reveal className="mt-8 flex justify-center">
          <div className="inline-flex gap-1 rounded-full border border-ink/10 bg-white p-1 text-sm font-medium shadow-sm">
            {(["All", "Hills", "Pilgrimage"] as const).map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => pickFilter(f)}
                className={`rounded-full px-4 py-2 transition ${
                  filter === f ? "bg-ink text-white" : "text-ink/70 hover:bg-ink/5"
                }`}
              >
                {f === "Hills" ? "Hill trips" : f === "Pilgrimage" ? "Pilgrimages" : "All"}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Coverflow */}
      <div
        data-reveal
        className="relative mt-10 h-[470px] select-none [perspective:1400px] sm:h-[520px]"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onPointerDown={(e) => {
          drag.current = { x: e.clientX, moved: false };
          setPaused(true);
        }}
        onPointerMove={(e) => {
          if (drag.current && Math.abs(e.clientX - drag.current.x) > 8) drag.current.moved = true;
        }}
        onPointerUp={(e) => {
          if (!drag.current) return;
          const dx = e.clientX - drag.current.x;
          if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
          window.setTimeout(() => (drag.current = null), 0);
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(1);
          if (e.key === "ArrowLeft") go(-1);
        }}
        role="region"
        aria-roledescription="carousel"
        aria-label="Popular trips from Sri Ganganagar"
        style={{ touchAction: "pan-y" }}
      >
        {destinations.map((d, i) => {
          const off = offsetOf(i, active);
          const abs = Math.abs(off);
          const visible = abs <= 2;
          const dim = filter !== "All" && d.kind !== filter;
          const isActive = off === 0;
          return (
            <article
              key={d.name}
              aria-hidden={!visible}
              className="absolute left-1/2 top-0 overflow-hidden rounded-2xl bg-ink text-white shadow-sm transition-[transform,opacity,filter] duration-700 ease-[var(--ease-expo)] will-change-transform"
              style={{
                width: cardW,
                height: vw < 640 ? 430 : 480,
                marginLeft: -cardW / 2,
                transform: `translateX(${off * gap}px) translateZ(${-abs * 140}px) rotateY(${off * -14}deg) scale(${isActive ? 1 : 0.92})`,
                opacity: visible ? (dim ? 0.35 : abs === 2 ? 0.55 : 1) : 0,
                zIndex: 10 - abs,
                filter: isActive ? "none" : "saturate(0.85)",
                pointerEvents: visible ? "auto" : "none",
              }}
              onClick={() => {
                if (drag.current?.moved) return;
                if (isActive) open({ subject: d.enquiry, context: `${d.name} trip` });
                else setActive(i);
              }}
            >
              <Image
                src={d.image}
                alt={`${d.name} trip from Sri Ganganagar`}
                fill
                placeholder="blur"
                sizes="(min-width: 1024px) 760px, 660px"
                draggable={false}
                className={`object-cover transition-transform duration-[1.4s] ease-[var(--ease-expo)] ${
                  isActive ? "scale-100" : "scale-110"
                }`}
              />
              <div className="absolute inset-0 bg-linear-to-t from-ink via-ink/30 to-transparent" />

              <div className="absolute left-4 right-4 top-4 flex items-center justify-between">
                <span className="flex items-center gap-1.5 rounded-md bg-black/55 px-2.5 py-1 text-xs font-semibold">
                  {d.kind === "Hills" ? <Mountain className="size-3.5" /> : <Lotus className="size-3.5" />}
                  {d.kind}
                </span>
                <span className="flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-semibold text-ink">
                  <CalendarDays className="size-3.5" /> {d.days}
                </span>
              </div>

              <div className="absolute inset-x-0 bottom-0 p-5">
                <h3 className="text-2xl font-semibold tracking-tight">{d.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/75">{d.text}</p>
                <button
                  type="button"
                  tabIndex={visible ? 0 : -1}
                  onClick={(e) => {
                    e.stopPropagation();
                    open({ subject: d.enquiry, context: `${d.name} trip` });
                  }}
                  className={`btn mt-4 w-full bg-white text-ink transition-all duration-500 hover:bg-saffron hover:text-white ${
                    isActive ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
                  }`}
                >
                  {d.cta}
                </button>
              </div>
            </article>
          );
        })}
      </div>

      <div className="container-x mt-8 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={() => go(-1)}
          aria-label="Previous trip"
          className="grid size-12 place-items-center rounded-full border border-ink/15 bg-white transition hover:-translate-x-0.5 hover:border-ink hover:bg-ink hover:text-white"
        >
          <ArrowLeft className="size-5" />
        </button>
        <div className="flex gap-1.5" aria-hidden>
          {destinations.map((d, i) => (
            <span
              key={d.name}
              className={`h-1.5 rounded-full transition-all duration-500 ${
                i === active ? "w-8 bg-saffron" : "w-1.5 bg-ink/20"
              }`}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={() => go(1)}
          aria-label="Next trip"
          className="grid size-12 place-items-center rounded-full border border-ink/15 bg-white transition hover:translate-x-0.5 hover:border-ink hover:bg-ink hover:text-white"
        >
          <ArrowRight className="size-5" />
        </button>
      </div>
      <p className="mt-6 text-center text-sm text-ink/60">
        Can&apos;t see your destination?{" "}
        <button
          type="button"
          onClick={() => open({ subject: "Customised Tour" })}
          className="font-semibold text-ink underline decoration-saffron decoration-2 underline-offset-4 transition hover:text-saffron-600"
        >
          Plan a customised trip
        </button>
      </p>
    </section>
  );
}

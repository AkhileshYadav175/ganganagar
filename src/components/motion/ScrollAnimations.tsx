"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * One place for all scroll-driven animation, so section components can stay
 * server components and just add data attributes:
 *
 *  data-reveal / ="scale"      → fades/slides in when it enters the viewport
 *  data-stagger                → its direct children animate in one after another
 *  data-parallax="0.15"        → moves at a different speed while scrolling
 *  data-count="26"             → number counts up from 0
 *  data-draw / data-draw="y"   → scaleX/scaleY 0 → 1, scrubbed (progress lines)
 *
 * Initial hidden states live in globals.css under `.js`, so nothing flashes.
 * Elements are set up once (marked with data-anim) and new ones are picked up
 * after every client-side page change and whenever content is added.
 */

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function setup() {
  const fresh = <T extends HTMLElement>(sel: string) =>
    gsap.utils.toArray<T>(sel).filter((el) => {
      if (el.dataset.anim) return false;
      el.dataset.anim = "1";
      return true;
    });

  fresh("[data-reveal]").forEach((el) => {
    gsap.to(el, {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: 1.1,
      ease: "expo.out",
      scrollTrigger: { trigger: el, start: "top 90%", once: true },
    });
  });

  fresh("[data-stagger]").forEach((group) => {
    gsap.to(group.children, {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: 0.9,
      ease: "expo.out",
      stagger: 0.08,
      scrollTrigger: { trigger: group, start: "top 88%", once: true },
    });
  });

  fresh("[data-parallax]").forEach((el) => {
    const speed = Number(el.dataset.parallax ?? 0.15);
    gsap.fromTo(
      el,
      { yPercent: -speed * 50 },
      {
        yPercent: speed * 50,
        ease: "none",
        scrollTrigger: {
          trigger: el.parentElement ?? el,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      },
    );
  });

  fresh("[data-count]").forEach((el) => {
    const target = Number(el.dataset.count);
    const obj = { v: 0 };
    gsap.to(obj, {
      v: target,
      duration: 1.6,
      ease: "power3.out",
      scrollTrigger: { trigger: el, start: "top 92%", once: true },
      onUpdate: () => {
        el.textContent = Math.round(obj.v).toString();
      },
    });
  });

  fresh("[data-draw]").forEach((el) => {
    const prop = el.dataset.draw === "y" ? "scaleY" : "scaleX";
    gsap.fromTo(
      el,
      { [prop]: 0 },
      {
        [prop]: 1,
        ease: "none",
        scrollTrigger: {
          trigger: el.parentElement ?? el,
          start: "top 75%",
          end: "bottom 60%",
          scrub: 0.6,
        },
      },
    );
  });
}

/** Kill triggers whose elements left the page (after navigation). */
function cleanup() {
  ScrollTrigger.getAll().forEach((t) => {
    const el = t.trigger as Element | undefined;
    if (el && !el.isConnected) t.kill();
  });
}

export default function ScrollAnimations() {
  const pathname = usePathname();

  // Watch for content added later (streamed / client-rendered sections).
  useEffect(() => {
    (window as Window & { __gsapReady?: boolean }).__gsapReady = true;
    if (reduced()) {
      document.documentElement.classList.remove("js");
      return;
    }
    let raf = 0;
    const mo = new MutationObserver(() => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        if (document.querySelector("[data-reveal]:not([data-anim]),[data-stagger]:not([data-anim]),[data-parallax]:not([data-anim]),[data-count]:not([data-anim]),[data-draw]:not([data-anim])")) {
          setup();
          ScrollTrigger.refresh();
        }
      });
    });
    mo.observe(document.body, { childList: true, subtree: true });
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad, { once: true });
    return () => {
      mo.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("load", onLoad);
    };
  }, []);

  // Endless CSS loops (the marquee) only run while on screen.
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>(".animate-marquee");
    if (!els.length) return;
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) (e.target as HTMLElement).style.animationPlayState = e.isIntersecting ? "running" : "paused";
    });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  // Every page (first load and each client-side navigation).
  useEffect(() => {
    if (reduced()) return;
    cleanup();
    setup();
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
  }, [pathname]);

  return null;
}

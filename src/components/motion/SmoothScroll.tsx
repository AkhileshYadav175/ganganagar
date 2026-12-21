"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

let lenisInstance: Lenis | null = null;

/** Pause / resume smooth scrolling (used by popups). */
export function setScrollLocked(locked: boolean) {
  if (locked) {
    lenisInstance?.stop();
    document.documentElement.style.overflow = "hidden";
  } else {
    lenisInstance?.start();
    document.documentElement.style.overflow = "";
  }
}

export function scrollToHash(hash: string) {
  // Next keeps visited routes in a hidden <Activity>, so pick the copy that is actually on screen.
  let els: Element[] = [];
  try {
    els = [...document.querySelectorAll(hash)];
  } catch {
    return;
  }
  const el = els.find((e) => e.getClientRects().length > 0);
  if (!el) return;
  if (lenisInstance) {
    // After a client navigation the page height has changed: re-measure, or the
    // target gets clamped to the previous page's scroll limit.
    lenisInstance.resize();
    lenisInstance.scrollTo(el as HTMLElement, { offset: -80 });
  }
  else el.scrollIntoView({ behavior: "smooth" });
}

export default function SmoothScroll() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const lenis = new Lenis({
      lerp: 0.1,
      wheelMultiplier: 1,
      smoothWheel: true,
      syncTouch: false, // phones keep their native, compositor-driven scroll
      anchors: { offset: -80 },
    });
    lenisInstance = lenis;

    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisInstance = null;
    };
  }, []);

  // After a client-side page change: jump to the top, or to the #section in the URL.
  const pathname = usePathname();
  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      const id = window.setTimeout(() => scrollToHash(hash), 80);
      return () => window.clearTimeout(id);
    }
    lenisInstance?.resize();
    lenisInstance?.scrollTo(0, { immediate: true, force: true });
  }, [pathname]);

  return null;
}

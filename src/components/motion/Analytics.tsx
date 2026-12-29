"use client";

import { useEffect } from "react";

/**
 * Sends click_call / click_whatsapp events to the dataLayer
 * (18-Technical-SEO-Checklist §11). Google Tag Manager picks them up once
 * NEXT_PUBLIC_GTM_ID is set; without it they are simply ignored.
 */
export default function Analytics() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a) return;
      const href = a.getAttribute("href") ?? "";
      const event = href.startsWith("tel:")
        ? "click_call"
        : /^https:\/\/(wa\.me|api\.whatsapp\.com)\//.test(href)
          ? "click_whatsapp"
          : href.includes("maps.google") || href.includes("google.com/maps")
            ? "click_directions"
            : null;
      if (!event) return;
      const position = a.closest("header")
        ? "header"
        : a.closest("footer")
          ? "footer"
          : a.closest("[data-mobile-bar]")
            ? "sticky"
            : a.closest("main > section:first-child, main > div > section:first-child")
              ? "hero"
              : "body";
      (window.dataLayer ??= []).push({ event, page: location.pathname, cta_position: position });
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);
  return null;
}

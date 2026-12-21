"use client";

import { useId, useState } from "react";
import { MapPin } from "@/components/ui/icons";
import { site } from "@/lib/site";

/** Click-to-load Google Map, so the heavy iframe never slows the first paint. */
export default function MapEmbed({ className = "" }: { className?: string }) {
  const [loaded, setLoaded] = useState(false);
  // Unique per instance: hidden routes stay in the DOM, and url(#id) would resolve to a hidden copy.
  const gridId = `map-grid-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;

  return (
    <div className={`relative overflow-hidden rounded-2xl bg-sand ${className}`}>
      {loaded ? (
        <iframe
          title={`${site.name} on Google Maps`}
          src={site.mapsEmbed}
          className="absolute inset-0 size-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={() => setLoaded(true)}
          className="group absolute inset-0 grid place-items-center"
          aria-label="Load Google Map"
        >
          {/* Stylised map background */}
          <svg className="absolute inset-0 size-full text-ink/[0.07]" aria-hidden>
            <defs>
              <pattern id={gridId} width="44" height="44" patternUnits="userSpaceOnUse">
                <path d="M44 0H0v44" fill="none" stroke="currentColor" strokeWidth="1.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill={`url(#${gridId})`} />
            <path d="M-20 260 C 120 180, 220 330, 380 220 S 620 120, 900 200" fill="none" stroke="currentColor" strokeWidth="14" />
            <path d="M160 -20 C 200 140, 120 260, 220 420" fill="none" stroke="currentColor" strokeWidth="10" />
          </svg>
          <span className="relative flex flex-col items-center gap-3">
            <span className="relative grid size-16 place-items-center rounded-full bg-saffron text-white shadow-sm transition duration-500 group-hover:-translate-y-1 group-hover:scale-110">
              <MapPin className="relative size-7" />
            </span>
            <span className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink shadow-md transition group-hover:bg-ink group-hover:text-white">
              Show on Google Maps
            </span>
          </span>
        </button>
      )}
    </div>
  );
}

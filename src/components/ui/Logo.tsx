"use client";
// Client component on purpose: the Footer (a server component) then sends only a
// reference in the RSC payload instead of a second copy of the path data.

import { monogramNavy, monogramOrange, viewBoxes, wordmark } from "./logoPaths";

const ORANGE = "#FF6C04";

/**
 * Brand logo. Navy parts use currentColor so they turn white on dark backgrounds;
 * the orange swoosh stays orange.
 * - default: mark + wordmark side by side (navbar)
 * - stacked: the full logo as supplied, mark above the wordmark (footer)
 */
export default function Logo({ light = false, stacked = false }: { light?: boolean; stacked?: boolean }) {
  const color = `transition-colors duration-300 ${light ? "text-white" : "text-[#001D3D]"}`;

  const mark = (
    <>
      {monogramNavy.map((d) => (
        <path key={d.length} fill="currentColor" d={d} />
      ))}
      <path fill={ORANGE} fillRule="evenodd" d={monogramOrange} />
    </>
  );

  if (stacked) {
    return (
      <svg viewBox={viewBoxes.stacked} width="969" height="599" className={`h-auto w-52 ${color}`} role="img" aria-label="Ganganagar Tour and Travels">
        {mark}
        <path fill="currentColor" fillRule="evenodd" d={wordmark} />
      </svg>
    );
  }

  return (
    <span className={`flex items-center gap-2 sm:gap-2.5 lg:gap-2 xl:gap-2.5 ${color}`}>
      <svg viewBox={viewBoxes.monogram} width="504" height="381" className="h-9 w-auto sm:h-10 lg:h-9 xl:h-11" aria-hidden>
        {mark}
      </svg>
      <svg viewBox={viewBoxes.wordmark} width="969" height="194" className="h-[30px] w-auto sm:h-[33px] lg:h-7 xl:h-9" aria-hidden>
        <path fill="currentColor" fillRule="evenodd" d={wordmark} />
      </svg>
    </span>
  );
}

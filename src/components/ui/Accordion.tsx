"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { Plus } from "@/components/ui/icons";

/** FAQ accordion. Answers stay in the HTML (good for SEO); only height animates. */
export type AccordionItem = { q: string; a: React.ReactNode; link?: { href: string; label: string } };

export default function Accordion({ items }: { items: AccordionItem[] }) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const id = useId();

  return (
    <div data-stagger className="divide-y divide-ink/10 border-y border-ink/10">
      {items.map((f, i) => {
        const isOpen = openIdx === i;
        return (
          <div key={f.q}>
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`${id}-${i}`}
                onClick={() => setOpenIdx(isOpen ? null : i)}
                className="group flex w-full items-center justify-between gap-6 py-6 text-left"
              >
                <span className="text-[17px] font-semibold transition-colors group-hover:text-saffron-600 sm:text-lg">
                  {f.q}
                </span>
                <span
                  className={`grid size-10 shrink-0 place-items-center rounded-full border transition duration-500 ease-[var(--ease-expo)] ${
                    isOpen ? "rotate-45 border-saffron bg-saffron text-white" : "border-ink/15 group-hover:border-ink"
                  }`}
                >
                  <Plus className="size-5" />
                </span>
              </button>
            </h3>
            <div
              id={`${id}-${i}`}
              role="region"
              className={`grid transition-[grid-template-rows] duration-500 ease-[var(--ease-expo)] ${
                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
              }`}
            >
              <div className="overflow-hidden">
                {typeof f.a === "string" ? (
                  <p className="max-w-2xl pb-6 pr-12 leading-relaxed text-ink/65">
                    {f.a}
                    {f.link && (
                      <>
                        {" "}
                        <Link href={f.link.href} className="font-semibold text-teal underline underline-offset-2">
                          {f.link.label}
                        </Link>
                      </>
                    )}
                  </p>
                ) : (
                  <div className="max-w-2xl space-y-3 pb-6 pr-12 leading-relaxed text-ink/65 [&_a]:font-semibold [&_a]:text-teal [&_a]:underline [&_a]:underline-offset-2">
                    {f.a}
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

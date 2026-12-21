import Link from "next/link";
import { ChevronRight } from "@/components/ui/icons";
import { site } from "@/lib/site";
import JsonLd from "./JsonLd";

export type Crumb = { label: string; href?: string };

/** Visible breadcrumb + BreadcrumbList schema (18-Technical-SEO-Checklist §9.3). */
export default function Breadcrumbs({ items }: { items: Crumb[] }) {
  const all: Crumb[] = [{ label: "Home", href: "/" }, ...items];
  return (
    <>
      <nav aria-label="Breadcrumb">
        <ol className="flex flex-wrap items-center gap-1.5 text-sm text-white/60">
          {all.map((c, i) => (
            <li key={c.label} className="flex items-center gap-1.5">
              {i > 0 && <ChevronRight className="size-3.5 text-white/35" aria-hidden />}
              {c.href && i < all.length - 1 ? (
                <Link href={c.href} className="transition hover:text-white">
                  {c.label}
                </Link>
              ) : (
                <span aria-current="page" className="font-medium text-white">
                  {c.label}
                </span>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: all.map((c, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: c.label,
            ...(c.href && i < all.length - 1 ? { item: `${site.url}${c.href}` } : {}),
          })),
        }}
      />
    </>
  );
}

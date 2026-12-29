"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, Phone, X } from "@/components/ui/icons";
import { navLinks } from "@/lib/content";
import { site, telUrl } from "@/lib/site";
import { useEnquiry } from "@/components/enquiry/EnquiryProvider";
import { scrollToHash, setScrollLocked } from "@/components/motion/SmoothScroll";
import Logo from "@/components/ui/Logo";

export default function Navbar() {
  const { open } = useEnquiry();
  const [solid, setSolid] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  const isActive = ({ href, match }: (typeof navLinks)[number]) =>
    !href.includes("#") && [href, ...(match ?? [])].some((m) => pathname.startsWith(m));

  /** On the home page, "/#section" links scroll smoothly instead of navigating. */
  const onNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    setMenuOpen(false);
    if (href.startsWith("/#") && pathname === "/") {
      e.preventDefault();
      history.replaceState(null, "", href);
      scrollToHash(href.slice(1));
    }
  };

  // Close the mobile menu after any navigation.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setMenuOpen(false);
  }

  // White bar once the page is scrolled. The bar always stays in place: hiding it
  // on scroll direction made it flicker on phones (tiny direction changes while
  // scrolling kept toggling it).
  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        setSolid(window.scrollY > 40);
        ticking = false;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setScrollLocked(menuOpen);
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,color] duration-300 ${
          solid ? "bg-white text-ink shadow-sm" : "bg-transparent text-white"
        }`}
      >
        <div className="container-x">
          <nav aria-label="Main" className="flex items-center justify-between gap-4 py-3">
            <Link href="/" aria-label={`${site.name} home`} className="shrink-0">
              <Logo light={!solid} />
            </Link>

            {/* Desktop links */}
            <ul className="hidden items-center lg:flex">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    onClick={(e) => onNavClick(e, l.href)}
                    aria-current={isActive(l) ? "page" : undefined}
                    className={`relative block whitespace-nowrap px-2.5 py-2 text-[15px] font-medium transition-colors xl:px-4 ${
                      isActive(l) ? "text-saffron" : "hover:text-saffron"
                    }`}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-2">
              <a
                href={telUrl}
                aria-label={`Call ${site.phoneDisplay}`}
                className={`hidden items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition md:inline-flex ${
                  solid ? "hover:bg-ink/5" : "hover:bg-white/10"
                }`}
              >
                <Phone className="size-4" />
                <span className="hidden xl:inline">{site.phoneDisplay}</span>
                <span className="lg:hidden">Call</span>
              </a>
              <button
                type="button"
                onClick={() => open({ subject: "Delhi Airport Drop" })}
                className="btn btn-primary hidden !px-5 !py-2.5 sm:inline-flex"
              >
                Get a Quote
                <ArrowUpRight className="size-4" />
              </button>
              <button
                type="button"
                onClick={() => setMenuOpen((v) => !v)}
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                aria-expanded={menuOpen}
                className={`grid size-11 place-items-center rounded-lg transition lg:hidden ${
                  solid ? "bg-ink text-white" : "bg-white text-ink"
                }`}
              >
                {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
              </button>
            </div>
          </nav>
        </div>
      </header>

      {/* Mobile menu */}
      <div
        data-open={menuOpen}
        className="group/menu fixed inset-0 z-40 flex flex-col bg-ink px-6 pb-10 pt-28 text-white invisible opacity-0 transition-[opacity,visibility] duration-300 data-[open=true]:visible data-[open=true]:opacity-100 lg:hidden"
        aria-hidden={!menuOpen}
      >
        <ul className="flex flex-1 flex-col gap-1">
          {navLinks.map((l, i) => (
            <li
              key={l.href}
              className="translate-y-6 opacity-0 transition-all duration-700 ease-[var(--ease-expo)] group-data-[open=true]/menu:translate-y-0 group-data-[open=true]/menu:opacity-100"
              style={{ transitionDelay: menuOpen ? `${150 + i * 60}ms` : "0ms" }}
            >
              <Link
                href={l.href}
                tabIndex={menuOpen ? 0 : -1}
                onClick={(e) => onNavClick(e, l.href)}
                className={`flex items-center justify-between border-b border-white/10 py-3.5 text-[1.75rem] font-semibold tracking-tight ${
                  isActive(l) ? "text-saffron-300" : ""
                }`}
              >
                {l.label}
                <ArrowUpRight className="size-6 text-saffron" />
              </Link>
            </li>
          ))}
        </ul>
        <div
          className="grid gap-3 opacity-0 transition-opacity delay-300 duration-500 group-data-[open=true]/menu:opacity-100"
        >
          <button
            type="button"
            tabIndex={menuOpen ? 0 : -1}
            onClick={() => {
              setMenuOpen(false);
              open({ subject: "Delhi Airport Drop" });
            }}
            className="btn btn-primary w-full"
          >
            Get a Quote
          </button>
          <a href={telUrl} tabIndex={menuOpen ? 0 : -1} className="btn btn-glass w-full">
            <Phone className="size-4" /> Call {site.phoneDisplay}
          </a>
        </div>
      </div>
    </>
  );
}

import Link from "next/link";
import { ArrowRight, Car, Mountain, Phone, PlaneTakeoff } from "@/components/ui/icons";

export const metadata = {
  title: "Page not found | Ganganagar Tour and Travels",
  robots: { index: false },
};

const links = [
  { href: "/sri-ganganagar-to-delhi-airport-taxi/", label: "Delhi Airport taxi", icon: PlaneTakeoff },
  { href: "/fleet/", label: "Our fleet", icon: Car },
  { href: "/tour-packages/", label: "Tour packages", icon: Mountain },
  { href: "/contact-us/", label: "Contact us", icon: Phone },
];

export default function NotFound() {
  return (
    <section className="container-x flex min-h-[80svh] flex-col items-center justify-center pb-16 pt-36 text-center">
      <p className="font-display text-[clamp(6rem,20vw,12rem)] font-bold leading-none text-saffron">404</p>
      <h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">This road doesn&apos;t go anywhere</h1>
      <p className="mt-3 max-w-md text-ink/60">
        The page you were looking for has moved or never existed. Try one of these instead:
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        {links.map(({ href, label, icon: Icon }) => (
          <Link key={href} href={href} className="btn btn-outline">
            <Icon className="size-4" /> {label}
          </Link>
        ))}
      </div>
      <Link href="/" className="btn btn-dark group mt-6">
        Back to home <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
      </Link>
    </section>
  );
}

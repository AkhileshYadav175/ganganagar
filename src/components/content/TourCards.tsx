import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "@/components/ui/icons";
import { destinations } from "@/lib/content";

const groups: Record<string, string[]> = {
  hills: ["Kashmir", "Manali", "Nainital"],
  pilgrimage: ["Char Dham", "Ayodhya", "12 Jyotirlinga"],
};

/** Destination cards on the tour hub (`:::cards hills` / `:::cards pilgrimage`). */
export default function TourCards({ group = "hills" }: { group?: string }) {
  const items = (groups[group] ?? []).map((n) => destinations.find((d) => d.name === n)!).filter(Boolean);
  return (
    <ul className="my-8 grid gap-4 sm:grid-cols-3">
      {items.map((d) => (
        <li key={d.name}>
          <Link
            href={d.href}
            className="card-zoom group relative flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-2xl bg-ink p-5 text-white"
          >
            <Image
              src={d.image}
              alt={`${d.name} tour from Sri Ganganagar`}
              fill
              placeholder="blur"
              sizes="(min-width: 1024px) 260px, (min-width: 640px) 33vw, 100vw"
              className="object-cover"
            />
            <span className="absolute inset-0 bg-linear-to-t from-ink/90 via-ink/30 to-transparent" />
            <span className="arrow-chip absolute right-4 top-4 grid size-10 place-items-center rounded-full bg-white text-ink">
              <ArrowUpRight className="size-[18px]" />
            </span>
            <span className="relative">
              <span className="block font-display text-xl font-semibold">{d.name}</span>
              <span className="mt-1 block text-sm text-white/75">{d.days}</span>
              <span className="mt-2 line-clamp-2 block text-[13px] leading-snug text-white/70">{d.text}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

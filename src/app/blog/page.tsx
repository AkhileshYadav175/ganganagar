import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "@/components/ui/icons";
import travelMap from "@/assets/images/travel-map.webp";
import { formatDate, getPosts } from "@/lib/blog";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";
import PageHero from "@/components/ui/PageHero";
import JsonLd from "@/components/ui/JsonLd";
import FinalCta from "@/components/sections/FinalCta";

export const metadata = pageMeta({
  title: "Travel Guides from Sri Ganganagar | Ganganagar Tour Blog",
  description:
    "Practical guides for travellers from Sri Ganganagar: Delhi Airport planning, vehicle choice, Char Dham, Kashmir and more.",
  path: "/blog/",
  ogTitle: "Travel Guides from Sri Ganganagar",
});

export default function BlogIndex() {
  const posts = getPosts();
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Blog",
          "@id": `${site.url}/blog/#blog`,
          name: "Travel Guides from Sri Ganganagar",
          url: `${site.url}/blog/`,
          publisher: { "@id": `${site.url}/#business` },
          inLanguage: "en-IN",
          blogPost: posts.map((p) => ({ "@id": `${site.url}/blog/${p.slug}/#article` })),
        }}
      />
      <PageHero
        image={travelMap}
        imageAlt="Road map, notebook and camera laid out for planning a trip"
        crumbs={[{ label: "Blog" }]}
        eyebrow="Travel guides"
        titleLead="Travel Guides"
        titleAccent="from Sri Ganganagar"
        text="Practical, honest guides for people travelling from Sri Ganganagar: reaching Delhi Airport on time, choosing the right vehicle, and planning pilgrimages and hill trips by road."
      />

      <section className="container-x mt-16 sm:mt-24">
        <ul data-stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((p) => (
            <li key={p.slug}>
              <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-sm">
                <div className="card-zoom relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={p.image}
                    alt={p.imageAlt}
                    fill
                    placeholder="blur"
                    sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                    className="object-cover"
                    style={{ objectPosition: p.imagePosition }}
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-ink">
                    {p.topic}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs font-medium text-ink/50">
                    <time dateTime={p.updated ?? p.published}>{formatDate(p.updated ?? p.published)}</time> ·{" "}
                    {p.minutes} min read
                  </p>
                  <h2 className="mt-2 text-xl font-semibold leading-snug tracking-tight">
                    <Link href={`/blog/${p.slug}/`} className="after:absolute after:inset-0">
                      {p.h1}
                    </Link>
                  </h2>
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-ink/60">{p.description}</p>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-saffron-600">
                    Read the guide
                    <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </section>

      <FinalCta marquee={false} />
    </>
  );
}

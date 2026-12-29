import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, Phone } from "@/components/ui/icons";
import { formatDate, getPost, getPosts } from "@/lib/blog";
import { blogPostingSchema, pageMeta } from "@/lib/seo";
import { site, telUrl, whatsappUrl } from "@/lib/site";
import PageHero from "@/components/ui/PageHero";
import JsonLd from "@/components/ui/JsonLd";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import Markdown from "@/components/content/Markdown";
import FinalCta from "@/components/sections/FinalCta";

export const dynamicParams = false;

export function generateStaticParams() {
  return getPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">) {
  const post = getPost((await params).slug);
  if (!post) return {};
  return pageMeta({
    title: post.title,
    description: post.description,
    path: `/blog/${post.slug}/`,
    ogTitle: post.ogTitle,
    article: { published: post.published, modified: post.updated },
  });
}

export default async function BlogPost({ params }: PageProps<"/blog/[slug]">) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  const path = `/blog/${post.slug}/`;
  const related = post.related.map((s) => getPost(s)).filter((p) => p !== undefined);
  const wa = `Hi, I read your guide "${post.h1}" and I'd like a quote`;

  return (
    <>
      <JsonLd
        data={blogPostingSchema({
          headline: post.h1,
          description: post.description,
          path,
          published: post.published,
          modified: post.updated,
          image: post.image.src,
          wordCount: post.words,
        })}
      />

      <PageHero
        image={post.image}
        imageAlt={post.imageAlt}
        imagePosition={post.imagePosition}
        crumbs={[{ label: "Blog", href: "/blog/" }, { label: post.crumb }]}
        eyebrow={`${post.topic} guide · ${post.minutes} min read`}
        titleLead={post.h1}
        text={post.description}
      >
        <p className="text-sm text-white/70">
          By {site.author || site.name} · Published <time dateTime={post.published}>{formatDate(post.published)}</time>
          {post.updated && post.updated !== post.published && (
            <>
              {" "}
              · Updated <time dateTime={post.updated}>{formatDate(post.updated)}</time>
            </>
          )}
        </p>
      </PageHero>

      <section className="container-x mt-14 sm:mt-20">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-14 xl:grid-cols-[minmax(0,1fr)_330px] xl:gap-20">
          <article className="prose-site min-w-0 max-w-3xl">
            <Markdown blocks={post.doc.blocks} />
            <div className="not-prose mt-12 rounded-2xl border border-ink/10 bg-white p-6 sm:p-8">
              <p className="eyebrow">Ready to travel?</p>
              <p className="mt-2 font-display text-2xl font-semibold leading-snug">
                <Link href={post.target.href} className="hover:text-saffron-600">
                  {post.target.label}
                </Link>
              </p>
              <p className="mt-2 text-ink/65">
                Share your date, pickup point and group size, and we&apos;ll reply with a vehicle and a clear quote.
              </p>
              <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                <Link href={post.target.href} className="btn btn-dark group">
                  See the service details
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link href="/book-a-ride/" className="btn btn-outline">
                  Book a ride
                </Link>
              </div>
            </div>
          </article>

          <aside className="space-y-5 lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-2xl bg-ink p-6 text-white sm:p-7">
              <p className="eyebrow !text-saffron-300">Need a vehicle?</p>
              <p className="mt-2 font-display text-xl font-semibold leading-snug">Get a quote on WhatsApp</p>
              <p className="mt-2 text-sm leading-relaxed text-white/65">
                Tell us where, when and how many. We plan the timing and the vehicle around your trip.
              </p>
              <div className="mt-5 grid gap-2.5">
                <a href={whatsappUrl(wa)} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
                  <WhatsAppIcon className="size-5" /> WhatsApp us
                </a>
                <a href={telUrl} className="btn btn-glass">
                  <Phone className="size-4" /> Call {site.phoneDisplay}
                </a>
              </div>
            </div>
            {post.doc.toc.length >= 4 && (
              <nav aria-label="In this guide" className="hidden rounded-2xl border border-ink/10 bg-white p-6 lg:block">
                <p className="text-xs font-semibold uppercase tracking-wider text-ink/50">In this guide</p>
                <ol className="mt-4 space-y-2.5 text-sm">
                  {post.doc.toc.map((t) => (
                    <li key={t.id}>
                      <a href={`#${t.id}`} className="text-ink/70 transition hover:text-saffron-600">
                        {t.text}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            )}
          </aside>
        </div>
      </section>

      {related.length > 0 && (
        <section className="container-x mt-24 sm:mt-32">
          <p className="eyebrow">Keep reading</p>
          <h2 className="h-display mt-3">
            Related <span className="text-saffron-600">guides</span>
          </h2>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2">
            {related.map((p) => (
              <li key={p.slug}>
                <Link href={`/blog/${p.slug}/`} className="group flex gap-5 rounded-2xl bg-white p-4 shadow-sm">
                  <span className="card-zoom relative aspect-square w-28 shrink-0 overflow-hidden rounded-xl sm:w-36">
                    <Image
                      src={p.image}
                      alt=""
                      fill
                      placeholder="blur"
                      sizes="144px"
                      className="object-cover"
                      style={{ objectPosition: p.imagePosition }}
                    />
                  </span>
                  <span className="flex flex-col justify-center">
                    <span className="text-xs font-medium text-ink/50">
                      {p.topic} · {p.minutes} min read
                    </span>
                    <span className="mt-1 text-lg font-semibold leading-snug">{p.h1}</span>
                    <span className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-saffron-600">
                      Read <ArrowUpRight className="size-4" />
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <FinalCta marquee={false} whatsappText={wa} />
    </>
  );
}

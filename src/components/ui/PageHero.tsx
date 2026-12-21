import Image, { type StaticImageData } from "next/image";
import Breadcrumbs, { type Crumb } from "./Breadcrumbs";

/** Banner at the top of every inner page (image, breadcrumb, H1, actions). */
export default function PageHero({
  image,
  imageAlt,
  imagePosition,
  crumbs,
  eyebrow,
  titleLead,
  titleAccent,
  text,
  children,
  aside,
}: {
  image: StaticImageData;
  imageAlt: string;
  /** CSS object-position for the photo */
  imagePosition?: string;
  crumbs: Crumb[];
  eyebrow?: string;
  titleLead: string;
  titleAccent?: string;
  text?: string;
  children?: React.ReactNode;
  aside?: React.ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-ink text-white">
      <Image
        src={image}
        alt={imageAlt}
        fill
        preload
        placeholder="blur"
        sizes="100vw"
        className="-z-10 animate-[heroZoom_2.4s_var(--ease-expo)] object-cover"
        style={{ objectPosition: imagePosition }}
      />
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-ink/90 via-ink/70 to-ink/30" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-linear-to-t from-ink/80 to-transparent" />

      <div className="container-x grid items-end gap-10 pb-16 pt-32 sm:pb-20 sm:pt-40 lg:grid-cols-[1fr_auto]">
        <div className="max-w-3xl">
          <div data-reveal>
            <Breadcrumbs items={crumbs} />
          </div>
          {eyebrow && (
            <p data-reveal className="eyebrow mt-6 !text-saffron-300">
              {eyebrow}
            </p>
          )}
          <h1
            data-reveal
            className="mt-5 text-[clamp(2.3rem,5.6vw,4.6rem)] font-semibold leading-[1] tracking-[-0.035em]"
          >
            {titleLead}
            {titleAccent && (
              <>
                {" "}
                <span className="text-saffron-300">{titleAccent}</span>
              </>
            )}
          </h1>
          {text && (
            <p data-reveal className="mt-6 max-w-2xl text-base text-white/75 sm:text-lg">
              {text}
            </p>
          )}
          {children && (
            <div data-reveal className="mt-8 flex flex-col gap-3 sm:flex-row">
              {children}
            </div>
          )}
        </div>
        {aside && <div data-reveal="scale">{aside}</div>}
      </div>
    </section>
  );
}

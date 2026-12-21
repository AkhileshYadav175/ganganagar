"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Play, Star, X } from "@/components/ui/icons";
import { videoReviews, type VideoReview } from "@/lib/content";
import { site } from "@/lib/site";
import { setScrollLocked } from "@/components/motion/SmoothScroll";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Reviews() {
  const track = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState<VideoReview | null>(null);
  const close = useCallback(() => setPlaying(null), []);

  const scroll = (dir: number) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-card]");
    el.scrollBy({ left: dir * ((card?.offsetWidth ?? 300) + 20), behavior: "smooth" });
  };

  return (
    <section id="reviews" className="mt-24 sm:mt-32">
      <div className="container-x">
        <SectionHeading
          eyebrow="On the road"
          title={
            <>
              Real videos from <span className="text-saffron-600">our trips</span>
            </>
          }
          text="Short videos of our own Force Urbania on recent group trips. Travelled with us recently? We'd be grateful for a Google review."
          action={
            <div className="flex flex-wrap items-center gap-3">
              <a href={site.reviewUrl} target="_blank" rel="noopener noreferrer" className="btn btn-dark">
                <Star className="size-4 fill-saffron text-saffron" /> Write a Review
              </a>
              <div className="flex gap-2">
                <button
                  type="button"
                  aria-label="Previous videos"
                  onClick={() => scroll(-1)}
                  className="grid size-12 place-items-center rounded-full border border-ink/15 bg-white transition hover:bg-ink hover:text-white"
                >
                  <ArrowLeft className="size-5" />
                </button>
                <button
                  type="button"
                  aria-label="Next videos"
                  onClick={() => scroll(1)}
                  className="grid size-12 place-items-center rounded-full border border-ink/15 bg-white transition hover:bg-ink hover:text-white"
                >
                  <ArrowRight className="size-5" />
                </button>
              </div>
            </div>
          }
        />
      </div>

      <div
        ref={track}
        className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-5 pb-6 sm:px-8 lg:px-[max(2rem,calc((100vw-80rem)/2+2rem))]"
      >
        <div data-stagger className="flex gap-5">
          {videoReviews.map((r, i) => (
            <button
              key={i}
              type="button"
              data-card
              onClick={() => setPlaying(r)}
              aria-label={`Play video: ${r.trip}`}
              className="card-zoom group relative aspect-[9/16] w-[68vw] max-w-[290px] shrink-0 snap-start overflow-hidden rounded-2xl bg-ink text-left text-white shadow-sm sm:w-[260px]"
            >
              <Image
                src={r.poster}
                alt=""
                fill
                placeholder="blur"
                sizes="(min-width: 640px) 300px, 70vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-linear-to-t from-ink/90 via-ink/10 to-ink/30" />

              <span className="absolute left-4 top-4 rounded-md bg-black/55 px-2.5 py-1 text-xs font-semibold">
                {r.video ? "Trip video" : "Video coming soon"}
              </span>

              <span className="absolute left-1/2 top-1/2 grid size-16 -translate-x-1/2 -translate-y-1/2 place-items-center">
                <span className="relative grid size-16 place-items-center rounded-full bg-white/90 text-ink transition duration-500 group-hover:scale-110 group-hover:bg-saffron group-hover:text-white">
                  <Play className="ml-1 size-6 fill-current" />
                </span>
              </span>

              <span className="absolute inset-x-4 bottom-4">
                <span className="block font-semibold">{r.name}</span>
                <span className="block text-sm text-white/70">{r.trip}</span>
              </span>
            </button>
          ))}
        </div>
      </div>

      <VideoLightbox review={playing} onClose={close} />
    </section>
  );
}

function VideoLightbox({ review, onClose }: { review: VideoReview | null; onClose: () => void }) {
  const isOpen = !!review;

  useEffect(() => {
    if (!isOpen) return;
    setScrollLocked(true);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      setScrollLocked(false);
    };
  }, [isOpen, onClose]);

  return (
    <div className="modal-root fixed inset-0 z-[100] grid place-items-center p-4" data-open={isOpen} aria-hidden={!isOpen}>
      <button
        type="button"
        tabIndex={-1}
        aria-label="Close video"
        onClick={onClose}
        className="modal-backdrop absolute inset-0 bg-ink/85"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={review ? `Video: ${review.trip}` : "Video"}
        className="modal-panel relative aspect-[9/16] h-[min(80dvh,720px)] max-w-full overflow-hidden rounded-2xl bg-black"
      >
        {review?.video ? (
          <video
            key={review.video}
            src={review.video}
            poster={review.poster.src}
            controls
            autoPlay
            playsInline
            className="size-full object-cover"
          />
        ) : review ? (
          <>
            <Image src={review.poster} alt="" fill placeholder="blur" sizes="400px" className="object-cover opacity-50" />
            <div className="relative grid size-full place-items-center p-8 text-center text-white">
              <div>
                <Play className="mx-auto size-10 text-saffron-300" />
                <p className="mt-4 text-xl font-semibold">Video coming soon</p>
                <p className="mt-2 text-sm text-white/70">{review.trip}</p>
              </div>
            </div>
          </>
        ) : null}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-3 top-3 grid size-10 place-items-center rounded-full bg-white/15 text-white transition hover:bg-white/30"
        >
          <X className="size-5" />
        </button>
      </div>
    </div>
  );
}

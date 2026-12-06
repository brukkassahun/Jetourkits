"use client";

import { useState, useCallback, useEffect } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";

export default function ProductGallery({ images, thumbnail, name }: { images: string[]; thumbnail?: string; name: string }) {
  const [active, setActive] = useState(0);
  const [lightbox, setLightbox] = useState(false);
  const [touchStart, setTouchStart] = useState<number | null>(null);

  // Build gallery: thumbnail first (if exists and not already in images), then images
  const galleryImages = thumbnail && !images.includes(thumbnail) ? [thumbnail, ...images] : images;

  const safeImages =
    galleryImages.length > 0
      ? galleryImages
      : ["/images/placeholder-product.webp"];

  const goNext = useCallback(() => {
    setActive((prev) => (prev + 1) % safeImages.length);
  }, [safeImages.length]);

  const goPrev = useCallback(() => {
    setActive((prev) => (prev - 1 + safeImages.length) % safeImages.length);
  }, [safeImages.length]);

  // Keyboard navigation in lightbox
  useEffect(() => {
    if (!lightbox) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(false);
      if (e.key === "ArrowRight") goNext();
      if (e.key === "ArrowLeft") goPrev();
    };
    window.addEventListener("keydown", handler);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handler);
      document.body.style.overflow = "";
    };
  }, [lightbox, goNext, goPrev]);

  // Touch swipe for mobile
  const onTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.touches[0].clientX);
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStart === null) return;
    const diff = touchStart - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      if (diff > 0) goNext();
      else goPrev();
    }
    setTouchStart(null);
  };

  const counter = (
    <span className="pointer-events-none absolute bottom-3 right-3 z-30 rounded-full bg-ink/80 px-3 py-1 font-sans text-[11px] font-bold uppercase tracking-wider text-cream backdrop-blur">
      {active + 1} / {safeImages.length}
    </span>
  );

  return (
    <div>
      {/* ─── Desktop: vertical thumbnails on left + main image on right ─── */}
      <div className="hidden sm:flex gap-3">
        {/* Thumbnail column */}
        {safeImages.length > 1 && (
          <div className="flex max-h-[600px] flex-col gap-2.5 overflow-y-auto w-20 shrink-0 scrollbar-thin">
            {safeImages.map((src, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                aria-label={`View image ${i + 1}`}
                className={`relative aspect-square shrink-0 overflow-hidden rounded-2xl border bg-paper transition-all ${
                  i === active ? "border-ink ring-2 ring-ink/10" : "border-line hover:border-ink/50"
                }`}
              >
                <Image src={src} alt="" fill sizes="80px" className="object-contain" />
              </button>
            ))}
          </div>
        )}

        {/* Main image */}
        <div className="relative flex-1 aspect-square overflow-hidden rounded-3xl border border-line bg-paper">
          {safeImages.map((src, i) => (
            <Image
              key={i}
              src={src}
              alt={`${name} — view ${i + 1}`}
              fill
              priority={i === 0}
              sizes="(max-width: 1024px) 100vw, 50vw"
              className={`object-contain transition-opacity duration-300 ${
                i === active ? "opacity-100" : "opacity-0"
              }`}
            />
          ))}

          {/* Expand button */}
          <button
            onClick={() => setLightbox(true)}
            aria-label="View fullscreen"
            className="absolute right-3 top-3 z-30 flex h-9 w-9 items-center justify-center rounded-full bg-ink/70 text-cream backdrop-blur transition-colors hover:bg-ink"
          >
            <Maximize2 className="h-4 w-4" strokeWidth={2} />
          </button>

          {/* Nav arrows (only if multiple images) */}
          {safeImages.length > 1 && (
            <>
              <button
                onClick={goPrev}
                aria-label="Previous image"
                className="absolute left-3 top-1/2 z-30 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-ink/70 text-cream backdrop-blur transition-colors hover:bg-ink"
              >
                <ChevronLeft className="h-5 w-5" strokeWidth={2} />
              </button>
              <button
                onClick={goNext}
                aria-label="Next image"
                className="absolute right-3 top-1/2 z-30 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-ink/70 text-cream backdrop-blur transition-colors hover:bg-ink"
              >
                <ChevronRight className="h-5 w-5" strokeWidth={2} />
              </button>
            </>
          )}

          {counter}
        </div>
      </div>

      {/* ─── Mobile: main image with horizontal thumbnails below ─── */}
      <div className="sm:hidden">
        <div
          className="relative aspect-square overflow-hidden rounded-3xl border border-line bg-paper"
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          {safeImages.map((src, i) => (
            <Image
              key={i}
              src={src}
              alt={`${name} — view ${i + 1}`}
              fill
              priority={i === 0}
              sizes="100vw"
              className={`object-contain transition-opacity duration-300 ${
                i === active ? "opacity-100" : "opacity-0"
              }`}
            />
          ))}

          {/* Expand button */}
          <button
            onClick={() => setLightbox(true)}
            aria-label="View fullscreen"
            className="absolute right-3 top-3 z-30 flex h-9 w-9 items-center justify-center rounded-full bg-ink/70 text-cream backdrop-blur transition-colors hover:bg-ink"
          >
            <Maximize2 className="h-4 w-4" strokeWidth={2} />
          </button>

          {/* Nav arrows (only if multiple images) */}
          {safeImages.length > 1 && (
            <>
              <button
                onClick={goPrev}
                aria-label="Previous image"
                className="absolute left-3 top-1/2 z-30 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-ink/70 text-cream backdrop-blur transition-colors hover:bg-ink"
              >
                <ChevronLeft className="h-5 w-5" strokeWidth={2} />
              </button>
              <button
                onClick={goNext}
                aria-label="Next image"
                className="absolute right-3 top-1/2 z-30 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-ink/70 text-cream backdrop-blur transition-colors hover:bg-ink"
              >
                <ChevronRight className="h-5 w-5" strokeWidth={2} />
              </button>
            </>
          )}

          {counter}
        </div>

        {/* Horizontal thumbnail strip */}
        {safeImages.length > 1 && (
          <div className="mt-3 flex gap-2.5 overflow-x-auto pb-1 scrollbar-thin">
            {safeImages.map((src, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                aria-label={`View image ${i + 1}`}
                className={`relative aspect-square h-16 w-16 shrink-0 overflow-hidden rounded-2xl border bg-paper transition-all ${
                  i === active ? "border-ink ring-2 ring-ink/10" : "border-line"
                }`}
              >
                <Image src={src} alt="" fill sizes="64px" className="object-contain" />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* ─── Fullscreen Lightbox ─── */}
      {lightbox && (
        <div
          className="fixed inset-0 z-[200] flex items-center justify-center bg-black/90 backdrop-blur-sm"
          onClick={() => setLightbox(false)}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          {/* Close button */}
          <button
            onClick={(e) => { e.stopPropagation(); setLightbox(false); }}
            aria-label="Close fullscreen"
            className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
          >
            <X className="h-5 w-5" strokeWidth={2} />
          </button>

          {/* Counter */}
          <span className="absolute top-5 left-1/2 z-10 -translate-x-1/2 rounded-full bg-white/10 px-4 py-1.5 font-sans text-xs font-bold uppercase tracking-wider text-white">
            {active + 1} / {safeImages.length}
          </span>

          {/* Image */}
          <div className="relative h-[85vh] w-[85vw]" onClick={(e) => e.stopPropagation()}>
            {safeImages.map((src, i) => (
              <Image
                key={i}
                src={src}
                alt={`${name} — view ${i + 1}`}
                fill
                sizes="85vw"
                className={`object-contain transition-opacity duration-200 ${
                  i === active ? "opacity-100" : "opacity-0"
                }`}
              />
            ))}
          </div>

          {/* Nav arrows */}
          {safeImages.length > 1 && (
            <>
              <button
                onClick={(e) => { e.stopPropagation(); goPrev(); }}
                aria-label="Previous image"
                className="absolute left-4 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
              >
                <ChevronLeft className="h-6 w-6" strokeWidth={2} />
              </button>
              <button
                onClick={(e) => { e.stopPropagation(); goNext(); }}
                aria-label="Next image"
                className="absolute right-4 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
              >
                <ChevronRight className="h-6 w-6" strokeWidth={2} />
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { GALLERY_CATEGORIES, GALLERY_ITEMS, type GalleryCategory } from "@/data/gallery";
import { MotionReveal } from "./MotionReveal";

export function GallerySection() {
  const [activeCategory, setActiveCategory] = useState<"Semua" | GalleryCategory>("Semua");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const closeLightboxBtnRef = useRef<HTMLButtonElement | null>(null);

  const visibleItems =
    activeCategory === "Semua"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  useEffect(() => {
    if (lightboxIndex === null) return;
    closeLightboxBtnRef.current?.focus();

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxIndex(null);
        lastTriggerRef.current?.focus();
      } else if (e.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleItems.length
        );
      } else if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + visibleItems.length) % visibleItems.length
        );
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [lightboxIndex, visibleItems.length]);

  const closeLightbox = () => {
    setLightboxIndex(null);
    lastTriggerRef.current?.focus();
  };

  const activeItem = lightboxIndex !== null ? visibleItems[lightboxIndex] : null;

  return (
    <section
      id="galeri"
      aria-labelledby="gallery-heading"
      className="bg-surface-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <MotionReveal className="flex flex-col justify-between gap-6 border-b border-emerald-deep/15 pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-bold tracking-widest text-gold-ink uppercase">
              Makkah, Madinah & Dokumentasi
            </p>
            <h2
              id="gallery-heading"
              className="mt-2 font-display text-3xl font-bold text-emerald-deep sm:text-4xl lg:text-[2.75rem]"
            >
              Galeri Perjalanan Umroh
            </h2>
          </div>

          <div role="tablist" aria-label="Filter kategori galeri" className="flex flex-wrap gap-2">
            {GALLERY_CATEGORIES.map((category) => {
              const selected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => {
                    setActiveCategory(category);
                    setLightboxIndex(null);
                  }}
                  className={`min-h-[44px] rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
                    selected
                      ? "bg-emerald-deep text-white"
                      : "border border-emerald-deep/20 bg-surface-offwhite text-emerald-deep hover:bg-emerald-soft/50"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </MotionReveal>

        {/* Masonry Grid */}
        <div className="mt-10 columns-1 gap-5 space-y-5 sm:columns-2 lg:columns-3">
          {visibleItems.map((item, idx) => (
            <div key={item.id} className="break-inside-avoid">
              <button
                type="button"
                onClick={(e) => {
                  lastTriggerRef.current = e.currentTarget;
                  setLightboxIndex(idx);
                }}
                aria-label={`Perbesar foto: ${item.title}`}
                className="group relative block w-full overflow-hidden rounded-xl border border-emerald-deep/15 bg-surface-offwhite text-left"
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  width={item.width}
                  height={item.height}
                  loading="lazy"
                  className="h-auto w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 flex flex-col justify-between bg-gradient-to-t from-[#042f24]/90 via-[#064E3B]/20 to-transparent p-4 opacity-95 transition-opacity sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100">
                  <div className="flex items-center justify-between">
                    <span className="rounded bg-emerald-deep/90 px-2.5 py-1 text-[11px] font-semibold text-gold-light">
                      {item.category}
                    </span>
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white/90 text-emerald-deep">
                      <Expand className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-white">{item.title}</h3>
                    <p className="mt-0.5 text-xs text-white/85">{item.caption}</p>
                  </div>
                </div>
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Accessible Lightbox Dialog */}
      {activeItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Pratinjau gambar: ${activeItem.title}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
          onClick={closeLightbox}
        >
          <div
            className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-xl border border-gold-accent/40 bg-emerald-deep text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/15 px-4 py-3 sm:px-6">
              <div>
                <p className="text-xs font-semibold text-gold-light">{activeItem.category}</p>
                <h3 className="font-display text-xl font-bold text-white">{activeItem.title}</h3>
              </div>
              <button
                ref={closeLightboxBtnRef}
                type="button"
                onClick={closeLightbox}
                aria-label="Tutup lightbox galeri"
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/25 text-white hover:bg-emerald-forest"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative flex flex-1 items-center justify-center bg-black/40 p-3 sm:p-6">
              <img
                src={activeItem.src}
                alt={activeItem.alt}
                width={activeItem.width}
                height={activeItem.height}
                className="max-h-[65vh] w-auto rounded object-contain"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/15 px-4 py-3 sm:px-6">
              <p className="text-xs text-white/90 sm:text-sm">{activeItem.caption}</p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex(
                      (lightboxIndex - 1 + visibleItems.length) % visibleItems.length
                    )
                  }
                  aria-label="Foto sebelumnya"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/25 hover:bg-emerald-forest"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <span className="px-2 text-xs font-semibold text-gold-light">
                  {lightboxIndex + 1} / {visibleItems.length}
                </span>
                <button
                  type="button"
                  onClick={() => setLightboxIndex((lightboxIndex + 1) % visibleItems.length)}
                  aria-label="Foto berikutnya"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/25 hover:bg-emerald-forest"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

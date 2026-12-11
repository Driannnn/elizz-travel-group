"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, MessageSquareQuote, Info, MessageCircle } from "lucide-react";
import { TESTIMONIAL_SLOTS } from "@/data/site";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { MotionReveal } from "./MotionReveal";

export function TestimonialSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const current = TESTIMONIAL_SLOTS[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + TESTIMONIAL_SLOTS.length) % TESTIMONIAL_SLOTS.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % TESTIMONIAL_SLOTS.length);
  };

  return (
    <section
      aria-labelledby="testimonials-heading"
      className="bg-surface-offwhite py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <MotionReveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-widest text-gold-ink uppercase">
              Suara & Kesan Perjalanan
            </p>
            <h2
              id="testimonials-heading"
              className="mt-2 font-display text-3xl font-bold text-emerald-deep sm:text-4xl lg:text-[2.75rem]"
            >
              Pengalaman Jamaah EL IZZ TRAVEL GROUP
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Testimoni sebelumnya"
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-emerald-deep/25 bg-white text-emerald-deep hover:bg-emerald-soft/60"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Testimoni berikutnya"
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-emerald-deep/25 bg-white text-emerald-deep hover:bg-emerald-soft/60"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </MotionReveal>

        {/* Honest Placeholder Slider Card */}
        <div className="mt-10 rounded-2xl border border-emerald-deep/20 bg-white p-6 shadow-xs sm:p-10">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-emerald-deep/10 pb-4">
            <span className="inline-flex items-center gap-1.5 rounded-md bg-emerald-soft px-3 py-1 text-xs font-bold text-emerald-deep">
              <Info className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{current.placeholderLabel}</span>
            </span>
            <span className="text-xs font-semibold text-gold-ink">{current.programTag}</span>
          </div>

          <div className="mt-6 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            {/* Avatar Monogram Placeholder */}
            <div className="flex items-center gap-4 lg:col-span-4 lg:flex-col lg:items-start">
              <div
                aria-label="Placeholder foto jamaah"
                className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border-2 border-gold-accent/50 bg-emerald-deep font-display text-2xl font-bold text-gold-light"
              >
                {current.avatarInitials}
              </div>
              <div>
                <p className="text-xs font-medium text-ink-dark/65">Identitas Jamaah (Placeholder)</p>
                <h3 className="mt-0.5 font-display text-xl font-bold text-emerald-deep">
                  {current.jamaahName}
                </h3>
                <p className="mt-0.5 text-sm font-medium text-ink-dark/80">{current.originCity}</p>
              </div>
            </div>

            {/* Quote Area */}
            <div className="lg:col-span-8">
              <MessageSquareQuote
                className="h-8 w-8 text-emerald-primary/40"
                aria-hidden="true"
              />
              <blockquote className="mt-3 text-base leading-relaxed text-ink-dark sm:text-lg">
                &ldquo;{current.quote}&rdquo;
              </blockquote>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-emerald-deep/10 pt-4">
                <div className="flex items-center gap-2" role="tablist" aria-label="Pilih slot testimoni">
                  {TESTIMONIAL_SLOTS.map((slot, idx) => (
                    <button
                      key={slot.id}
                      type="button"
                      role="tab"
                      aria-selected={idx === activeIndex}
                      aria-label={`Tampilkan ${slot.placeholderLabel}`}
                      onClick={() => setActiveIndex(idx)}
                      className={`h-2.5 rounded-full transition-all ${
                        idx === activeIndex ? "w-8 bg-emerald-deep" : "w-2.5 bg-emerald-deep/25"
                      }`}
                    />
                  ))}
                </div>

                <a
                  href={buildWhatsAppUrl(
                    "Assalamu'alaikum admin EL IZZ TRAVEL GROUP, saya alumni jamaah ingin membagikan testimoni resmi perjalanan Umroh."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-emerald-deep/25 px-4 py-2 text-xs font-semibold text-emerald-deep hover:bg-emerald-soft/50 sm:text-sm"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Kirim Testimoni Resmi Jamaah</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

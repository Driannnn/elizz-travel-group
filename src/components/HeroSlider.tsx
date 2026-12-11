"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useReducedMotion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  ShieldCheck,
  BookOpen,
  Compass,
  Users,
} from "lucide-react";
import { HERO_HIGHLIGHTS, HERO_SLIDES } from "@/data/site";
import { COMPANY_INFO } from "@/lib/whatsapp";
import { ConsultationModal } from "./ConsultationModal";

const HIGHLIGHT_ICONS = [ShieldCheck, BookOpen, Compass, Users];

export function HeroSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [consultOpen, setConsultOpen] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (isPaused || prefersReduced) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [isPaused, prefersReduced]);

  const currentSlide = HERO_SLIDES[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  return (
    <section
      id="beranda"
      aria-label="Sorotan utama perjalanan suci Umroh EL IZZ TRAVEL GROUP"
      className="relative w-full overflow-hidden bg-emerald-deep text-white"
    >
      {/* Background Image Slides */}
      <div className="relative min-h-[600px] w-full sm:min-h-[650px] lg:min-h-[700px]">
        {HERO_SLIDES.map((slide, index) => {
          const isActive = index === activeIndex;
          return (
            <div
              key={slide.id}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-opacity duration-700 ${
                isActive ? "z-0 opacity-100" : "pointer-events-none -z-10 opacity-0"
              }`}
            >
              <img
                src={slide.image}
                alt={slide.alt}
                width={slide.width}
                height={slide.height}
                loading={index === 0 ? "eager" : "lazy"}
                fetchPriority={index === 0 ? "high" : "auto"}
                className="h-full w-full object-cover object-center"
              />
            </div>
          );
        })}

        {/* Directional Dark Emerald Overlay for Guaranteed Text Contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-0 z-10 bg-gradient-to-r from-[#042f24]/92 via-[#064E3B]/78 to-[#042f24]/50"
        />
        <div
          aria-hidden="true"
          className="islamic-motif-band absolute inset-0 z-10 opacity-30"
        />

        {/* Hero Content Layer */}
        <div className="relative z-20 mx-auto flex min-h-[600px] max-w-7xl flex-col justify-between px-4 pt-12 pb-8 sm:min-h-[650px] sm:px-6 sm:pt-16 lg:min-h-[700px] lg:px-8">
          <div className="max-w-3xl">
            {/* Company Identity Block inside Hero */}
            <div className="mb-6 flex items-center gap-3.5 border-l-2 border-gold-accent pl-4">
              <img
                src="/images/brand/logo-elizz.png"
                alt="Lambang PT. EL IZZ TRAVEL GROUP"
                width={44}
                height={44}
                className="h-11 w-11 rounded bg-white/95 p-1 object-contain"
              />
              <div>
                <p className="text-xs font-bold tracking-widest text-gold-light uppercase sm:text-sm">
                  {COMPANY_INFO.legalName}
                </p>
                <p className="text-xs text-white/90">
                  {COMPANY_INFO.tagline} | Khusus Layanan Ibadah Umroh
                </p>
              </div>
            </div>

            <h1 className="font-display text-3xl leading-[1.15] font-bold text-white sm:text-5xl lg:text-[3.4rem]">
              Perjalanan Suci Menuju Baitullah Bersama EL IZZ TRAVEL GROUP
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg">
              Temukan ketenangan dalam beribadah melalui perjalanan Umroh yang nyaman, terencana,
              dan didampingi dengan pelayanan penuh amanah.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href="/#paket-umroh"
                className="inline-flex min-h-[48px] items-center justify-center rounded-lg bg-gold-accent px-6 py-3 text-sm font-bold text-ink-dark transition-colors hover:bg-gold-light sm:text-base"
              >
                Lihat Paket Umroh
              </Link>
              <button
                type="button"
                onClick={() => setConsultOpen(true)}
                className="inline-flex min-h-[48px] items-center justify-center rounded-lg border border-white/60 bg-emerald-deep/65 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-forest sm:text-base"
              >
                Konsultasi Sekarang
              </button>
            </div>
          </div>

          {/* Slide Navigation + Location Caption + 4 Highlights */}
          <div className="mt-10 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/20 pt-4">
              <div className="text-xs sm:text-sm">
                <span className="font-semibold text-gold-light">{currentSlide.location}: </span>
                <span className="text-white/90">{currentSlide.title}</span>
              </div>

              <div className="flex items-center gap-2 pr-14 sm:pr-0">
                <button
                  type="button"
                  onClick={() => setIsPaused((p) => !p)}
                  aria-label={isPaused ? "Lanjutkan putar slide otomatis" : "Jeda putar slide otomatis"}
                  aria-pressed={isPaused}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/30 bg-emerald-deep/75 text-white hover:bg-emerald-forest"
                >
                  {isPaused ? (
                    <Play className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Pause className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Slide sebelumnya"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/30 bg-emerald-deep/75 text-white hover:bg-emerald-forest"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <div className="flex items-center gap-1.5 px-1" role="tablist" aria-label="Pilih slide hero">
                  {HERO_SLIDES.map((s, idx) => (
                    <button
                      key={s.id}
                      type="button"
                      role="tab"
                      aria-selected={idx === activeIndex}
                      aria-label={`Tampilkan slide ${idx + 1}: ${s.title}`}
                      onClick={() => setActiveIndex(idx)}
                      className={`h-2.5 rounded-full transition-all ${
                        idx === activeIndex ? "w-7 bg-gold-accent" : "w-2.5 bg-white/45 hover:bg-white/75"
                      }`}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Slide berikutnya"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/30 bg-emerald-deep/75 text-white hover:bg-emerald-forest"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* 4 Hero Highlights Plinth */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {HERO_HIGHLIGHTS.map((label, idx) => {
                const Icon = HIGHLIGHT_ICONS[idx];
                return (
                  <div
                    key={label}
                    className="flex items-center gap-3 rounded-lg border border-white/20 bg-[#042f24]/80 px-4 py-3"
                  >
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-gold-accent/20 text-gold-light">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="text-sm font-semibold text-white">{label}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <ConsultationModal open={consultOpen} onClose={() => setConsultOpen(false)} />
    </section>
  );
}

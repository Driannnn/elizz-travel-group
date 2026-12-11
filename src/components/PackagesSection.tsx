"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Calendar,
  Clock,
  Building2,
  Plane,
  CheckCircle2,
  MessageCircle,
  Info,
} from "lucide-react";
import { PACKAGE_CATEGORIES, UMRAH_PACKAGES, type PackageCategory } from "@/data/packages";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { MotionReveal } from "./MotionReveal";

export function PackagesSection() {
  const [selectedCategory, setSelectedCategory] = useState<"Semua Paket" | PackageCategory>(
    "Semua Paket"
  );

  const filteredPackages =
    selectedCategory === "Semua Paket"
      ? UMRAH_PACKAGES
      : UMRAH_PACKAGES.filter((pkg) => pkg.category === selectedCategory);

  return (
    <section
      id="paket-umroh"
      aria-labelledby="packages-heading"
      className="bg-surface-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <MotionReveal className="flex flex-col justify-between gap-6 border-b border-emerald-deep/15 pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-widest text-gold-ink uppercase">
              Program Perjalanan Ibadah
            </p>
            <h2
              id="packages-heading"
              className="mt-2 font-display text-3xl font-bold text-emerald-deep sm:text-4xl lg:text-[2.75rem]"
            >
              Pilihan Paket Umroh
            </h2>
            <p className="mt-3 text-base text-ink-dark/85 sm:text-lg">
              Temukan perjalanan Umroh yang sesuai dengan kebutuhan dan rencana ibadah Anda.
            </p>
          </div>

          {/* Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter kategori paket Umroh"
            className="flex flex-wrap gap-2"
          >
            {PACKAGE_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`min-h-[44px] rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
                    active
                      ? "bg-emerald-deep text-white"
                      : "border border-emerald-deep/20 bg-surface-offwhite text-emerald-deep hover:bg-emerald-soft/60"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </MotionReveal>

        {/* Empty Filter State */}
        {filteredPackages.length === 0 ? (
          <div className="mt-10 rounded-xl border border-emerald-deep/15 bg-surface-offwhite p-10 text-center">
            <p className="font-display text-2xl font-bold text-emerald-deep">
              Belum ada paket tersedia untuk kategori {selectedCategory}
            </p>
            <p className="mt-2 text-sm text-ink-dark/80">
              Silakan tampilkan semua kategori atau hubungi admin untuk jadwal terbaru.
            </p>
            <button
              type="button"
              onClick={() => setSelectedCategory("Semua Paket")}
              className="mt-5 inline-flex min-h-[44px] items-center rounded-lg bg-emerald-deep px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-forest"
            >
              Tampilkan Semua Paket
            </button>
          </div>
        ) : (
          <div className="mt-10 space-y-8">
            {/* Featured Published Package Card when visible */}
            {filteredPackages
              .filter((p) => p.isOfficialPublished)
              .map((pkg) => (
                <article
                  key={pkg.slug}
                  className="overflow-hidden rounded-2xl border-2 border-gold-accent/60 bg-surface-offwhite shadow-md"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12">
                    <div className="relative lg:col-span-5">
                      <img
                        src={pkg.image}
                        alt={pkg.imageAlt}
                        width={pkg.imageWidth}
                        height={pkg.imageHeight}
                        loading="lazy"
                        className="h-64 w-full object-cover sm:h-80 lg:h-full"
                      />
                      <div className="absolute top-4 left-4 rounded-md bg-emerald-deep px-3 py-1.5 text-xs font-bold tracking-wide text-gold-light uppercase">
                        {pkg.statusLabel}
                      </div>
                    </div>

                    <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="rounded-md bg-emerald-soft px-3 py-1 text-xs font-bold text-emerald-deep">
                            {pkg.category}
                          </span>
                          <span className="text-xs font-semibold text-gold-ink">
                            {pkg.quotaNote}
                          </span>
                        </div>

                        <h3 className="mt-3 font-display text-2xl font-bold text-emerald-deep sm:text-3xl">
                          {pkg.name}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-ink-dark/85">
                          {pkg.summary}
                        </p>

                        <div className="mt-5 grid grid-cols-1 gap-3 border-y border-emerald-deep/15 py-4 text-sm sm:grid-cols-2">
                          <div className="flex items-start gap-2.5">
                            <Clock className="mt-0.5 h-4 w-4 shrink-0 text-emerald-primary" aria-hidden="true" />
                            <div>
                              <span className="block text-xs text-ink-dark/70">Durasi Perjalanan</span>
                              <span className="font-semibold text-ink-dark">{pkg.duration}</span>
                            </div>
                          </div>
                          <div className="flex items-start gap-2.5">
                            <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-emerald-primary" aria-hidden="true" />
                            <div>
                              <span className="block text-xs text-ink-dark/70">Keberangkatan</span>
                              <span className="font-semibold text-ink-dark">{pkg.departureDate}</span>
                            </div>
                          </div>
                          <div className="flex items-start gap-2.5">
                            <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-primary" aria-hidden="true" />
                            <div>
                              <span className="block text-xs text-ink-dark/70">Hotel Makkah & Madinah</span>
                              <span className="font-semibold text-ink-dark">
                                {pkg.hotelMakkah} / {pkg.hotelMadinah}
                              </span>
                            </div>
                          </div>
                          <div className="flex items-start gap-2.5">
                            <Plane className="mt-0.5 h-4 w-4 shrink-0 text-emerald-primary" aria-hidden="true" />
                            <div>
                              <span className="block text-xs text-ink-dark/70">Maskapai Penerbangan</span>
                              <span className="font-semibold text-ink-dark">{pkg.airline}</span>
                            </div>
                          </div>
                        </div>

                        <div className="mt-4">
                          <p className="text-xs font-bold text-emerald-deep uppercase">
                            Sorotan Fasilitas ({pkg.facilitiesIncluded.length} Item Resmi):
                          </p>
                          <div className="mt-2 grid grid-cols-1 gap-1.5 text-xs text-ink-dark/90 sm:grid-cols-2">
                            {pkg.facilitiesIncluded.slice(0, 6).map((item) => (
                              <div key={item} className="flex items-center gap-1.5">
                                <CheckCircle2
                                  className="h-3.5 w-3.5 shrink-0 text-emerald-primary"
                                  aria-hidden="true"
                                />
                                <span>{item}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="mt-6 flex flex-col justify-between gap-4 border-t border-emerald-deep/15 pt-5 sm:flex-row sm:items-center">
                        <div>
                          <span className="block text-xs font-semibold text-ink-dark/70">
                            Biaya Paket Resmi ({pkg.dpDisplay})
                          </span>
                          <span className="font-display text-3xl font-bold text-emerald-deep">
                            {pkg.priceDisplay}
                          </span>
                        </div>

                        <div className="flex flex-wrap gap-3">
                          <Link
                            href={`/paket/${pkg.slug}`}
                            className="inline-flex min-h-[48px] items-center justify-center rounded-lg border border-emerald-deep bg-white px-5 py-2.5 text-sm font-semibold text-emerald-deep transition-colors hover:bg-emerald-soft/50"
                          >
                            Detail Paket
                          </Link>
                          <a
                            href={buildWhatsAppUrl(
                              `Assalamu'alaikum, saya ingin berkonsultasi mengenai ${pkg.name} (${pkg.priceDisplay}).`
                            )}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-emerald-deep px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-forest"
                          >
                            <MessageCircle className="h-4 w-4" aria-hidden="true" />
                            <span>Konsultasi WhatsApp</span>
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              ))}

            {/* Simulation / Additional Category Grid */}
            {filteredPackages.some((p) => !p.isOfficialPublished) && (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {filteredPackages
                  .filter((p) => !p.isOfficialPublished)
                  .map((pkg) => (
                    <article
                      key={pkg.slug}
                      className="flex flex-col justify-between overflow-hidden rounded-xl border border-emerald-deep/15 bg-white"
                    >
                      <div>
                        <div className="relative">
                          <img
                            src={pkg.image}
                            alt={pkg.imageAlt}
                            width={pkg.imageWidth}
                            height={pkg.imageHeight}
                            loading="lazy"
                            className="aspect-[16/10] w-full object-cover"
                          />
                          <div className="absolute top-3 left-3 rounded bg-white/95 px-2.5 py-1 text-[11px] font-bold text-gold-ink">
                            {pkg.statusLabel}
                          </div>
                        </div>

                        <div className="p-6">
                          <span className="inline-block rounded bg-emerald-soft px-2.5 py-1 text-xs font-semibold text-emerald-deep">
                            {pkg.category}
                          </span>
                          <h3 className="mt-2.5 font-display text-2xl font-bold text-emerald-deep">
                            {pkg.name}
                          </h3>
                          <p className="mt-2 text-sm leading-relaxed text-ink-dark/80">
                            {pkg.summary}
                          </p>

                          <dl className="mt-4 space-y-2 border-t border-emerald-deep/10 pt-4 text-xs sm:text-sm">
                            <div className="flex justify-between gap-3">
                              <dt className="text-ink-dark/70">Durasi</dt>
                              <dd className="text-right font-medium text-ink-dark">{pkg.duration}</dd>
                            </div>
                            <div className="flex justify-between gap-3">
                              <dt className="text-ink-dark/70">Keberangkatan</dt>
                              <dd className="text-right font-medium text-ink-dark">
                                {pkg.departureDate}
                              </dd>
                            </div>
                            <div className="flex justify-between gap-3">
                              <dt className="text-ink-dark/70">Hotel Makkah</dt>
                              <dd className="text-right font-medium text-ink-dark">
                                {pkg.hotelMakkah}
                              </dd>
                            </div>
                            <div className="flex justify-between gap-3">
                              <dt className="text-ink-dark/70">Hotel Madinah</dt>
                              <dd className="text-right font-medium text-ink-dark">
                                {pkg.hotelMadinah}
                              </dd>
                            </div>
                            <div className="flex justify-between gap-3">
                              <dt className="text-ink-dark/70">Maskapai</dt>
                              <dd className="text-right font-medium text-ink-dark">{pkg.airline}</dd>
                            </div>
                          </dl>
                        </div>
                      </div>

                      <div className="border-t border-emerald-deep/10 bg-surface-offwhite p-6">
                        <p className="text-xs font-medium text-gold-ink">{pkg.dpDisplay}</p>
                        <p className="mt-0.5 text-base font-bold text-emerald-deep">
                          {pkg.priceDisplay}
                        </p>

                        <div className="mt-4 flex flex-wrap gap-2.5">
                          <Link
                            href={`/paket/${pkg.slug}`}
                            className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-lg border border-emerald-deep/30 bg-white px-4 py-2 text-sm font-semibold text-emerald-deep hover:bg-emerald-soft/40"
                          >
                            Detail Paket
                          </Link>
                          <a
                            href={buildWhatsAppUrl(
                              `Assalamu'alaikum, saya ingin menanyakan jadwal resmi untuk kategori ${pkg.category}.`
                            )}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-lg bg-emerald-deep px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-forest"
                          >
                            <MessageCircle className="h-4 w-4" aria-hidden="true" />
                            <span>Konsultasi WA</span>
                          </a>
                        </div>
                      </div>
                    </article>
                  ))}
              </div>
            )}
          </div>
        )}

        {/* Transparent Data Notice */}
        <div className="mt-8 flex items-start gap-3 rounded-xl border border-emerald-deep/15 bg-surface-offwhite p-4 text-xs leading-relaxed text-ink-dark/80 sm:text-sm">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-emerald-primary" aria-hidden="true" />
          <p>
            Keterangan resmi harga, hotel, maskapai, dan 19 fasilitas terverifikasi mengacu pada
            pamflet resmi <strong className="text-emerald-deep">Umroh Syawwal 2027</strong>. Kartu
            bertanda <strong className="text-gold-ink">[DATA SIMULASI / PLACEHOLDER]</strong>{" "}
            ditampilkan sebagai struktur layanan kategori sampai jadwal resmi periode bersangkutan
            diterbitkan.
          </p>
        </div>
      </div>
    </section>
  );
}

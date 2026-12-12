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
import { UMRAH_PACKAGES, type PackageCategory, type UmrahPackage } from "@/data/packages";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { MotionReveal } from "./MotionReveal";

interface PackagesSectionProps {
  packages?: UmrahPackage[];
}

export function PackagesSection({ packages = UMRAH_PACKAGES }: PackagesSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<"Semua Paket" | PackageCategory>(
    "Semua Paket"
  );
  const [activePamphletBySlug, setActivePamphletBySlug] = useState<Record<string, number>>({});

  const categories: Array<"Semua Paket" | PackageCategory> = [
    "Semua Paket",
    ...Array.from(new Set(packages.map((pkg) => pkg.category))),
  ];

  const activeCategory = categories.includes(selectedCategory)
    ? selectedCategory
    : "Semua Paket";

  const filteredPackages =
    activeCategory === "Semua Paket"
      ? packages
      : packages.filter((pkg) => pkg.category === activeCategory);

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
            {categories.map((category) => {
              const active = activeCategory === category;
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
              {packages.length === 0
                ? "Belum ada paket Umroh yang dipublikasikan"
                : `Belum ada paket tersedia untuk kategori ${activeCategory}`}
            </p>
            <p className="mt-2 text-sm text-ink-dark/80">
              {packages.length === 0
                ? "Tambahkan paket melalui halaman admin atau hubungi kami via WhatsApp untuk jadwal terbaru."
                : "Silakan tampilkan semua kategori atau hubungi admin untuk jadwal terbaru."}
            </p>
            {activeCategory !== "Semua Paket" && (
              <button
                type="button"
                onClick={() => setSelectedCategory("Semua Paket")}
                className="mt-5 inline-flex min-h-[44px] items-center rounded-lg bg-emerald-deep px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-forest"
              >
                Tampilkan Semua Paket
              </button>
            )}
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
            {filteredPackages.map((pkg) => {
              const pamphlets = pkg.pamphletImages?.length
                ? pkg.pamphletImages
                : [{ src: pkg.image, alt: pkg.imageAlt, label: "Pamflet Program" }];
              const activeIndex = activePamphletBySlug[pkg.slug] ?? 0;
              const activePamphlet = pamphlets[activeIndex] ?? pamphlets[0];

              return (
              <article
                key={pkg.slug}
                className={`flex flex-col justify-between overflow-hidden rounded-2xl bg-surface-offwhite shadow-sm ${
                  pkg.isOfficialPublished
                    ? "border-2 border-gold-accent/70 shadow-md"
                    : "border border-emerald-deep/15"
                }`}
              >
                <div>
                  <div className="border-b border-emerald-deep/10 bg-surface-offwhite p-4">
                    <img
                      src={activePamphlet.src}
                      alt={activePamphlet.alt}
                      width={pkg.imageWidth}
                      height={pkg.imageHeight}
                      loading="lazy"
                      className="mx-auto h-[440px] w-full rounded-lg object-contain sm:h-[520px]"
                    />
                    {pamphlets.length > 1 && (
                      <div
                        role="tablist"
                        aria-label={`Pilih tampilan pamflet ${pkg.name}`}
                        className="mt-3 flex justify-center gap-2"
                      >
                        {pamphlets.map((item, idx) => {
                          const isSelected = idx === activeIndex;
                          return (
                            <button
                              key={item.src}
                              type="button"
                              role="tab"
                              aria-selected={isSelected}
                              onClick={() =>
                                setActivePamphletBySlug((prev) => ({ ...prev, [pkg.slug]: idx }))
                              }
                              className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                                isSelected
                                  ? "bg-emerald-deep text-gold-light"
                                  : "border border-emerald-deep/20 bg-white text-emerald-deep hover:bg-emerald-soft/60"
                              }`}
                            >
                              {item.label}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  <div className="p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`rounded-md px-2.5 py-1 text-[11px] font-bold uppercase ${
                          pkg.isOfficialPublished
                            ? "bg-emerald-deep text-gold-light"
                            : "bg-white text-gold-ink border border-emerald-deep/15"
                        }`}
                      >
                        {pkg.statusLabel}
                      </span>
                      <span className="rounded bg-emerald-soft px-2.5 py-1 text-xs font-semibold text-emerald-deep">
                        {pkg.category}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-2xl font-bold text-emerald-deep">
                      {pkg.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-dark/85">{pkg.summary}</p>

                    <div className="mt-5 grid grid-cols-1 gap-3 border-y border-emerald-deep/15 py-4 text-sm sm:grid-cols-2">
                      <div className="flex items-start gap-2.5">
                        <Clock
                          className="mt-0.5 h-4 w-4 shrink-0 text-emerald-primary"
                          aria-hidden="true"
                        />
                        <div>
                          <span className="block text-xs text-ink-dark/70">Durasi</span>
                          <span className="font-semibold text-ink-dark">{pkg.duration}</span>
                        </div>
                      </div>
                      <div className="flex items-start gap-2.5">
                        <Calendar
                          className="mt-0.5 h-4 w-4 shrink-0 text-emerald-primary"
                          aria-hidden="true"
                        />
                        <div>
                          <span className="block text-xs text-ink-dark/70">Keberangkatan</span>
                          <span className="font-semibold text-ink-dark">{pkg.departureDate}</span>
                        </div>
                      </div>
                      <div className="flex items-start gap-2.5">
                        <Building2
                          className="mt-0.5 h-4 w-4 shrink-0 text-emerald-primary"
                          aria-hidden="true"
                        />
                        <div>
                          <span className="block text-xs text-ink-dark/70">Hotel Makkah & Madinah</span>
                          <span className="font-semibold text-ink-dark">
                            {pkg.hotelMakkah} / {pkg.hotelMadinah}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-start gap-2.5">
                        <Plane
                          className="mt-0.5 h-4 w-4 shrink-0 text-emerald-primary"
                          aria-hidden="true"
                        />
                        <div>
                          <span className="block text-xs text-ink-dark/70">Maskapai</span>
                          <span className="font-semibold text-ink-dark">{pkg.airline}</span>
                        </div>
                      </div>
                    </div>

                    {pkg.isOfficialPublished && (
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
                    )}
                  </div>
                </div>

                <div className="border-t border-emerald-deep/15 bg-white p-6">
                  <p className="text-xs font-semibold text-gold-ink">{pkg.dpDisplay}</p>
                  <p className="mt-0.5 font-display text-2xl font-bold text-emerald-deep">
                    {pkg.priceDisplay}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2.5">
                    <Link
                      href={`/paket/${pkg.slug}`}
                      className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-lg border border-emerald-deep bg-white px-4 py-2 text-sm font-semibold text-emerald-deep transition-colors hover:bg-emerald-soft/40"
                    >
                      Detail Paket
                    </Link>
                    <a
                      href={buildWhatsAppUrl(
                        `Assalamu'alaikum, saya ingin berkonsultasi mengenai ${pkg.name} (${pkg.priceDisplay}).`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-lg bg-emerald-deep px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-emerald-forest"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>Konsultasi WA</span>
                    </a>
                  </div>
                </div>
              </article>
              );
            })}
          </div>
        )}

        {/* Transparent Data Notice */}
        <div className="mt-8 flex items-start gap-3 rounded-xl border border-emerald-deep/15 bg-surface-offwhite p-4 text-xs leading-relaxed text-ink-dark/80 sm:text-sm">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-emerald-primary" aria-hidden="true" />
          <p>
            Keterangan harga, kuota, hotel, maskapai, dan rincian fasilitas mengacu pada pamflet
            resmi yang dipublikasikan PT. EL IZZ TRAVEL GROUP.
          </p>
        </div>
      </div>
    </section>
  );
}

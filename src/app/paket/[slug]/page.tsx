import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Calendar,
  Clock,
  Building2,
  Plane,
  Bus,
  UserCheck,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  MessageCircle,
  Landmark,
} from "lucide-react";
import { UMRAH_PACKAGES } from "@/data/packages";
import { COMPANY_INFO, buildWhatsAppUrl } from "@/lib/whatsapp";

interface PackagePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return UMRAH_PACKAGES.map((pkg) => ({ slug: pkg.slug }));
}

export async function generateMetadata({ params }: PackagePageProps): Promise<Metadata> {
  const { slug } = await params;
  const pkg = UMRAH_PACKAGES.find((item) => item.slug === slug);
  if (!pkg) {
    return { title: "Paket Tidak Ditemukan" };
  }
  return {
    title: pkg.name,
    description: pkg.summary,
  };
}

export default async function PackageDetailPage({ params }: PackagePageProps) {
  const { slug } = await params;
  const pkg = UMRAH_PACKAGES.find((item) => item.slug === slug);

  if (!pkg) {
    notFound();
  }

  return (
    <div className="bg-surface-white">
      {/* Top Banner */}
      <section className="islamic-motif-band bg-emerald-deep py-12 text-white sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/#paket-umroh"
            className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-gold-light hover:underline"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Kembali ke Daftar Paket Umroh</span>
          </Link>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <span className="rounded bg-gold-accent px-3 py-1 text-xs font-bold text-ink-dark uppercase">
              {pkg.statusLabel}
            </span>
            <span className="rounded border border-white/25 px-3 py-1 text-xs font-semibold text-white">
              {pkg.category}
            </span>
          </div>

          <h1 className="mt-4 font-display text-3xl font-bold text-white sm:text-5xl">
            {pkg.name}
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-white/90">{pkg.summary}</p>
        </div>
      </section>

      {/* Main Package Body */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Left Detailed Column */}
          <div className="space-y-10 lg:col-span-8">
            <div className="overflow-hidden rounded-2xl border border-emerald-deep/15 bg-surface-offwhite">
              <img
                src={pkg.image}
                alt={pkg.imageAlt}
                width={pkg.imageWidth}
                height={pkg.imageHeight}
                className="mx-auto max-h-[760px] w-full object-contain"
              />
            </div>

            {/* Technical Specs Grid */}
            <div className="grid grid-cols-1 gap-4 rounded-2xl border border-emerald-deep/15 bg-surface-offwhite p-6 sm:grid-cols-2">
              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-emerald-primary" aria-hidden="true" />
                <div>
                  <p className="text-xs text-ink-dark/70">Durasi Perjalanan</p>
                  <p className="font-semibold text-emerald-deep">{pkg.duration}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Calendar className="mt-0.5 h-5 w-5 shrink-0 text-emerald-primary" aria-hidden="true" />
                <div>
                  <p className="text-xs text-ink-dark/70">Jadwal Keberangkatan</p>
                  <p className="font-semibold text-emerald-deep">{pkg.departureDate}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Building2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-primary" aria-hidden="true" />
                <div>
                  <p className="text-xs text-ink-dark/70">Hotel Makkah</p>
                  <p className="font-semibold text-emerald-deep">{pkg.hotelMakkah}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Building2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-primary" aria-hidden="true" />
                <div>
                  <p className="text-xs text-ink-dark/70">Hotel Madinah</p>
                  <p className="font-semibold text-emerald-deep">{pkg.hotelMadinah}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Plane className="mt-0.5 h-5 w-5 shrink-0 text-emerald-primary" aria-hidden="true" />
                <div>
                  <p className="text-xs text-ink-dark/70">Maskapai Penerbangan</p>
                  <p className="font-semibold text-emerald-deep">{pkg.airline}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Bus className="mt-0.5 h-5 w-5 shrink-0 text-emerald-primary" aria-hidden="true" />
                <div>
                  <p className="text-xs text-ink-dark/70">Transportasi Darat</p>
                  <p className="font-semibold text-emerald-deep">{pkg.transport}</p>
                </div>
              </div>
              <div className="flex items-start gap-3 sm:col-span-2">
                <UserCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-primary" aria-hidden="true" />
                <div>
                  <p className="text-xs text-ink-dark/70">Pembimbing Ibadah</p>
                  <p className="font-semibold text-emerald-deep">{pkg.guideName}</p>
                </div>
              </div>
            </div>

            {/* Included & Not Included */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-emerald-deep/15 bg-white p-6">
                <h2 className="font-display text-2xl font-bold text-emerald-deep">
                  Paket Sudah Termasuk
                </h2>
                <ul className="mt-4 space-y-2.5 text-sm text-ink-dark/90">
                  {pkg.facilitiesIncluded.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-emerald-primary"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-6">
                <div className="rounded-2xl border border-emerald-deep/15 bg-surface-offwhite p-6">
                  <h2 className="font-display text-2xl font-bold text-emerald-deep">
                    Belum Termasuk
                  </h2>
                  <ul className="mt-4 space-y-2.5 text-sm text-ink-dark/90">
                    {pkg.notIncluded.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <XCircle
                          className="mt-0.5 h-4 w-4 shrink-0 text-gold-ink"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-gold-accent/45 bg-surface-offwhite p-6">
                  <h2 className="flex items-center gap-2 font-display text-xl font-bold text-emerald-deep">
                    <AlertTriangle className="h-5 w-5 text-gold-ink" aria-hidden="true" />
                    <span>Catatan Penting</span>
                  </h2>
                  <ul className="mt-3 space-y-2.5 text-xs leading-relaxed text-ink-dark/90 sm:text-sm">
                    {pkg.notes.map((note) => (
                      <li key={note}>{note}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Official Pamphlet Visuals when available */}
            {pkg.pamphletImages && pkg.pamphletImages.length > 0 && (
              <div>
                <h2 className="font-display text-2xl font-bold text-emerald-deep">
                  Dokumentasi Pamflet Resmi
                </h2>
                <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {pkg.pamphletImages.map((img) => (
                    <div
                      key={img.src}
                      className="overflow-hidden rounded-xl border border-emerald-deep/15 bg-surface-offwhite p-2"
                    >
                      <img
                        src={img.src}
                        alt={img.alt}
                        width={848}
                        height={1200}
                        loading="lazy"
                        className="h-auto w-full rounded-lg object-contain"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sticky Booking Sidebar */}
          <aside className="lg:col-span-4">
            <div className="sticky top-28 space-y-5 rounded-2xl border border-emerald-deep/20 bg-surface-offwhite p-6">
              <div>
                <p className="text-xs font-bold tracking-wider text-gold-ink uppercase">
                  Informasi Biaya Paket
                </p>
                <p className="mt-1 font-display text-3xl font-bold text-emerald-deep">
                  {pkg.priceDisplay}
                </p>
                <p className="mt-1 text-sm font-medium text-ink-dark/80">{pkg.dpDisplay}</p>
                <p className="mt-1 text-xs text-ink-dark/70">{pkg.quotaNote}</p>
              </div>

              <div className="space-y-3 border-t border-emerald-deep/15 pt-5">
                <a
                  href={buildWhatsAppUrl(
                    `Assalamu'alaikum ${COMPANY_INFO.brandName}, saya ingin berkonsultasi mengenai paket ${pkg.name}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-emerald-deep px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-forest"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Konsultasi WhatsApp Sekarang</span>
                </a>
                <Link
                  href="/#kontak"
                  className="inline-flex min-h-[44px] w-full items-center justify-center rounded-lg border border-emerald-deep/30 bg-white px-5 py-2.5 text-sm font-semibold text-emerald-deep hover:bg-emerald-soft/40"
                >
                  Isi Formulir Pertanyaan
                </Link>
              </div>

              <div className="rounded-xl bg-emerald-deep p-4 text-white">
                <div className="flex items-start gap-2.5">
                  <Landmark className="mt-0.5 h-4 w-4 shrink-0 text-gold-light" aria-hidden="true" />
                  <div className="text-xs leading-relaxed">
                    <p className="font-bold text-gold-light">Rekening Resmi Perusahaan</p>
                    <p className="mt-0.5 font-semibold">
                      {COMPANY_INFO.bankName} {COMPANY_INFO.bankAccount}
                    </p>
                    <p>a.n. {COMPANY_INFO.bankHolder}</p>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}

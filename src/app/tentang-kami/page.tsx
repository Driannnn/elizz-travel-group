import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Check, Landmark, MapPin, MessageCircle, Award } from "lucide-react";
import { ABOUT_CONTENT } from "@/data/site";
import { COMPANY_INFO, buildWhatsAppUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Tentang Kami",
  description:
    "Mengenal PT. EL IZZ TRAVEL GROUP (EL IZZ TRAVEL GROUP), biro perjalanan khusus Umroh yang amanah, profesional, dan sesuai tuntunan Al-Qur'an dan As-Sunnah.",
};

export default function TentangKamiPage() {
  return (
    <div className="bg-surface-white">
      {/* Header Banner */}
      <section className="islamic-motif-band bg-emerald-deep py-14 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-gold-light hover:underline"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Kembali ke Beranda</span>
          </Link>
          <p className="mt-4 text-xs font-bold tracking-widest text-gold-light uppercase">
            {COMPANY_INFO.legalName}
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold text-white sm:text-5xl">
            {ABOUT_CONTENT.title}
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-white/90 sm:text-lg">
            {ABOUT_CONTENT.description}
          </p>
        </div>
      </section>

      {/* Profile, Vision & Mission */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-8 lg:col-span-7">
            <div>
              <h2 className="font-display text-2xl font-bold text-emerald-deep sm:text-3xl">
                Profil & Fokus Layanan Khusus Umroh
              </h2>
              <p className="mt-3 text-base leading-relaxed text-ink-dark/90">
                {ABOUT_CONTENT.extendedProfile}
              </p>
            </div>

            <div className="rounded-2xl border border-gold-accent/40 bg-surface-offwhite p-6">
              <h2 className="font-display text-2xl font-bold text-emerald-deep">Visi Perusahaan</h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-dark/90 sm:text-base">
                {ABOUT_CONTENT.vision}
              </p>
            </div>

            <div>
              <h2 className="font-display text-2xl font-bold text-emerald-deep">Misi Perusahaan</h2>
              <ul className="mt-4 space-y-3">
                {ABOUT_CONTENT.mission.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-ink-dark/90 sm:text-base">
                    <Check
                      className="mt-1 h-4 w-4 shrink-0 text-emerald-primary"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-display text-2xl font-bold text-emerald-deep">
                Nilai Utama Pelayanan
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {ABOUT_CONTENT.values.map((val) => (
                  <div
                    key={val.name}
                    className="rounded-xl border border-emerald-deep/15 bg-surface-offwhite p-5"
                  >
                    <h3 className="font-display text-xl font-bold text-emerald-deep">{val.name}</h3>
                    <p className="mt-1.5 text-sm text-ink-dark/85">{val.note}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <aside className="space-y-6 lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-emerald-deep/15 bg-surface-offwhite p-2">
              <img
                src="/images/photos/madinah-greendome.jpg"
                alt="Kubah Hijau Masjid Nabawi di Madinah"
                width={1500}
                height={2250}
                className="aspect-[4/5] w-full rounded-xl object-cover"
              />
            </div>

            <div className="rounded-2xl border border-emerald-deep/15 bg-surface-offwhite p-6">
              <h2 className="font-display text-xl font-bold text-emerald-deep">
                Pembimbing Ibadah & Kantor Resmi
              </h2>
              <p className="mt-3 text-sm font-semibold text-ink-dark">
                {COMPANY_INFO.leadGuide.name}
              </p>
              <p className="text-xs text-ink-dark/80">{COMPANY_INFO.leadGuide.credential}</p>

              <div className="mt-4 flex items-start gap-2.5 border-t border-emerald-deep/10 pt-4 text-sm text-ink-dark/90">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-emerald-primary" aria-hidden="true" />
                <span>{COMPANY_INFO.address}</span>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {COMPANY_INFO.accreditations.map((badge) => (
                  <span
                    key={badge}
                    className="inline-flex items-center gap-1 rounded bg-white px-3 py-1 text-xs font-semibold text-emerald-deep"
                  >
                    <Award className="h-3.5 w-3.5 text-gold-ink" aria-hidden="true" />
                    <span>{badge}</span>
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-gold-accent/50 bg-emerald-deep p-6 text-white">
              <div className="flex items-start gap-3">
                <Landmark className="mt-0.5 h-5 w-5 shrink-0 text-gold-light" aria-hidden="true" />
                <div>
                  <p className="text-xs font-bold text-gold-light uppercase">
                    Rekening Pembayaran Resmi
                  </p>
                  <p className="mt-1 font-display text-xl font-bold">
                    {COMPANY_INFO.bankName} {COMPANY_INFO.bankAccount}
                  </p>
                  <p className="text-xs text-white/90">a.n. {COMPANY_INFO.bankHolder}</p>
                  <p className="mt-2 text-xs leading-relaxed text-white/80">
                    {COMPANY_INFO.paymentNotice}
                  </p>
                </div>
              </div>

              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-gold-accent px-5 py-2.5 text-sm font-bold text-ink-dark hover:bg-gold-light"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Konsultasi Resmi via WhatsApp</span>
              </a>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}

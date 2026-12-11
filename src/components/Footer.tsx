import Link from "next/link";
import { Mail, MapPin, MessageCircle, Instagram, Facebook, Youtube } from "lucide-react";
import { NAV_ITEMS } from "@/data/site";
import { COMPANY_INFO, buildWhatsAppUrl } from "@/lib/whatsapp";

const UMRAH_SERVICES = [
  { label: "Umroh Syawwal 2027 (Resmi)", href: "/paket/umroh-syawwal-2027" },
  { label: "Umroh Reguler", href: "/#paket-umroh" },
  { label: "Umroh Plus", href: "/#paket-umroh" },
  { label: "Umroh Ramadhan", href: "/#paket-umroh" },
  { label: "Umroh VIP", href: "/#paket-umroh" },
];

export function Footer() {
  return (
    <footer className="islamic-motif-band bg-emerald-deep text-white">
      <div className="bg-emerald-deep/92">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Brand & Identity Block (wider asymmetric column) */}
            <div className="space-y-4 lg:col-span-5">
              <Link href="/" className="inline-flex items-center gap-3">
                <img
                  src="/images/brand/logo-elizz.png"
                  alt="Logo ELIZZ TRAVEL GROUP"
                  width={52}
                  height={52}
                  className="h-13 w-13 rounded-lg bg-white/95 p-1 object-contain"
                />
                <div>
                  <span className="block font-display text-2xl font-bold text-white">
                    ELIZZ TRAVEL GROUP
                  </span>
                  <span className="block text-xs font-semibold tracking-wider text-gold-light uppercase">
                    {COMPANY_INFO.legalName}
                  </span>
                </div>
              </Link>

              <p className="max-w-md text-sm leading-relaxed text-white/85">
                Biro perjalanan khusus ibadah Umroh yang mengutamakan kenyamanan, pendampingan
                jamaah, dan pelayanan penuh amanah sesuai tuntunan Al-Qur'an dan As-Sunnah.
              </p>

              <div className="flex items-center gap-3 pt-2">
                <a
                  href={COMPANY_INFO.socials.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram @elizztravelgroup"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/25 text-white hover:bg-emerald-forest hover:text-gold-light"
                >
                  <Instagram className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={COMPANY_INFO.socials.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook @elizztravelgroup"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/25 text-white hover:bg-emerald-forest hover:text-gold-light"
                >
                  <Facebook className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={COMPANY_INFO.socials.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube @elizztravelgroup"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/25 text-white hover:bg-emerald-forest hover:text-gold-light"
                >
                  <Youtube className="h-5 w-5" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Navigation */}
            <div className="lg:col-span-2">
              <h3 className="font-display text-lg font-bold text-gold-light">Navigasi</h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {NAV_ITEMS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="inline-block py-0.5 text-white/85 transition-colors hover:text-gold-light"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Umrah Services Only */}
            <div className="lg:col-span-2">
              <h3 className="font-display text-lg font-bold text-gold-light">Layanan Umroh</h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {UMRAH_SERVICES.map((service) => (
                  <li key={service.label}>
                    <Link
                      href={service.href}
                      className="inline-block py-0.5 text-white/85 transition-colors hover:text-gold-light"
                    >
                      {service.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Office Address, WhatsApp, Email */}
            <div className="lg:col-span-3">
              <h3 className="font-display text-lg font-bold text-gold-light">Kontak Resmi</h3>
              <ul className="mt-4 space-y-3 text-sm text-white/85">
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-light" aria-hidden="true" />
                  <span>{COMPANY_INFO.address}</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <MessageCircle
                    className="mt-0.5 h-4 w-4 shrink-0 text-gold-light"
                    aria-hidden="true"
                  />
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-gold-light"
                  >
                    {COMPANY_INFO.phoneDisplay} ({COMPANY_INFO.contactPerson})
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold-light" aria-hidden="true" />
                  <div>
                    <a
                      href={`mailto:${COMPANY_INFO.emailDisplay}`}
                      className="hover:text-gold-light"
                    >
                      {COMPANY_INFO.emailDisplay}
                    </a>
                    <span className="block text-[11px] text-white/65">
                      {COMPANY_INFO.emailStatusNote}
                    </span>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/15 pt-6 pb-20 text-center text-xs text-white/80 lg:flex-row lg:text-left">
            <p>© 2026 ELIZZ TRAVEL GROUP. All Rights Reserved.</p>
            <p>
              Rekening Resmi: {COMPANY_INFO.bankName} {COMPANY_INFO.bankAccount} a.n.{" "}
              {COMPANY_INFO.bankHolder}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

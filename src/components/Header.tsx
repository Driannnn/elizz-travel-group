"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Phone,
  MessageCircle,
  Instagram,
  Facebook,
  Youtube,
  Menu,
  X,
} from "lucide-react";
import { COMPANY_INFO } from "@/lib/whatsapp";
import { NAV_ITEMS } from "@/data/site";
import { ConsultationModal } from "./ConsultationModal";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [consultOpen, setConsultOpen] = useState(false);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-surface-white shadow-xs">
        {/* Top Information Bar */}
        <div className="bg-emerald-deep text-white">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 text-xs sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
              <a
                href={`https://wa.me/${COMPANY_INFO.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[28px] items-center gap-1.5 font-medium text-white/95 hover:text-gold-light"
              >
                <MessageCircle className="h-3.5 w-3.5 text-gold-light" aria-hidden="true" />
                <span>WhatsApp: {COMPANY_INFO.phoneDisplay}</span>
              </a>
              <a
                href={COMPANY_INFO.phoneHref}
                className="inline-flex min-h-[28px] items-center gap-1.5 font-medium text-white/95 hover:text-gold-light"
              >
                <Phone className="h-3.5 w-3.5 text-gold-light" aria-hidden="true" />
                <span>Telp: {COMPANY_INFO.phoneDisplay}</span>
              </a>
            </div>

            <div className="flex items-center gap-3">
              <span className="hidden text-white/75 sm:inline">Ikuti Kami:</span>
              <a
                href={COMPANY_INFO.socials.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram EL IZZ TRAVEL GROUP"
                className="inline-flex h-7 w-7 items-center justify-center rounded text-white/90 transition-colors hover:bg-emerald-forest hover:text-gold-light"
              >
                <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={COMPANY_INFO.socials.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook EL IZZ TRAVEL GROUP"
                className="inline-flex h-7 w-7 items-center justify-center rounded text-white/90 transition-colors hover:bg-emerald-forest hover:text-gold-light"
              >
                <Facebook className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={COMPANY_INFO.socials.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube EL IZZ TRAVEL GROUP"
                className="inline-flex h-7 w-7 items-center justify-center rounded text-white/90 transition-colors hover:bg-emerald-forest hover:text-gold-light"
              >
                <Youtube className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Main Navigation Bar */}
        <div className="border-b border-emerald-deep/10 bg-surface-white">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
            <Link
              href="/"
              className="flex shrink-0 items-center gap-3 rounded-lg py-1"
              aria-label="Beranda EL IZZ TRAVEL GROUP"
            >
              <img
                src="/images/brand/logo-elizz.png"
                alt="Logo resmi PT. EL IZZ TRAVEL GROUP"
                width={48}
                height={48}
                className="h-11 w-11 object-contain sm:h-12 sm:w-12"
              />
              <div className="leading-tight">
                <span className="block font-display text-lg font-bold tracking-wide text-emerald-deep sm:text-xl">
                  EL IZZ TRAVEL GROUP
                </span>
                <span className="block text-[11px] font-semibold tracking-wider text-gold-ink uppercase">
                  Biro Perjalanan Khusus Umroh
                </span>
              </div>
            </Link>

            <nav aria-label="Navigasi utama" className="hidden items-center gap-1 lg:flex">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="inline-flex min-h-[44px] items-center rounded-lg px-3.5 py-2 text-sm font-semibold text-ink-dark transition-colors hover:bg-emerald-soft/50 hover:text-emerald-deep"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setConsultOpen(true)}
                className="hidden min-h-[44px] items-center justify-center rounded-lg bg-emerald-deep px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-forest sm:inline-flex"
              >
                Konsultasi Sekarang
              </button>

              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-nav-drawer"
                aria-label={mobileMenuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-emerald-deep/20 text-emerald-deep hover:bg-emerald-soft/40 lg:hidden"
              >
                {mobileMenuOpen ? (
                  <X className="h-5 w-5" aria-hidden="true" />
                ) : (
                  <Menu className="h-5 w-5" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Drawer Navigation */}
        {mobileMenuOpen && (
          <nav
            id="mobile-nav-drawer"
            aria-label="Navigasi mobile"
            className="border-b border-emerald-deep/15 bg-surface-offwhite px-4 py-4 lg:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex min-h-[44px] items-center rounded-lg px-3 py-2.5 text-base font-semibold text-ink-dark hover:bg-emerald-soft/60 hover:text-emerald-deep"
                >
                  {item.label}
                </Link>
              ))}
            </div>
            <div className="mt-4 border-t border-emerald-deep/10 pt-4">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setConsultOpen(true);
                }}
                className="flex min-h-[48px] w-full items-center justify-center rounded-lg bg-emerald-deep px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-forest"
              >
                Konsultasi Sekarang
              </button>
            </div>
          </nav>
        )}
      </header>

      <ConsultationModal open={consultOpen} onClose={() => setConsultOpen(false)} />
    </>
  );
}

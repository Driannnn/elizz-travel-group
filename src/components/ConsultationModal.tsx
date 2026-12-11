"use client";

import { useEffect, useRef } from "react";
import { X, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import { COMPANY_INFO, buildWhatsAppUrl } from "@/lib/whatsapp";

interface ConsultationModalProps {
  open: boolean;
  onClose: () => void;
  defaultPackage?: string;
}

export function ConsultationModal({
  open,
  onClose,
  defaultPackage = "Umroh Syawwal 2027 (10 Hari - Rp 24,5 Jt)",
}: ConsultationModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const waHref = buildWhatsAppUrl(
    `Assalamu'alaikum ${COMPANY_INFO.brandName}, saya ingin berkonsultasi mengenai program ${defaultPackage}.`
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="consult-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg rounded-xl border border-gold-accent/40 bg-surface-white p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          aria-label="Tutup jendela konsultasi"
          className="absolute top-4 right-4 inline-flex h-11 w-11 items-center justify-center rounded-lg border border-emerald-deep/15 text-ink-dark hover:bg-emerald-soft/60"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        <div className="pr-10">
          <p className="text-xs font-semibold tracking-wider text-emerald-primary uppercase">
            Layanan Konsultasi Resmi Umroh
          </p>
          <h2
            id="consult-modal-title"
            className="mt-1 font-display text-2xl font-bold text-emerald-deep sm:text-3xl"
          >
            Konsultasi Bersama Tim EL IZZ TRAVEL GROUP
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-ink-dark/80">
            Hubungi narahubung resmi kami untuk menanyakan ketersediaan kuota, rincian fasilitas,
            atau bimbingan manasik perjalanan Umroh.
          </p>
        </div>

        <div className="mt-5 rounded-lg border border-emerald-deep/15 bg-surface-offwhite p-4">
          <div className="flex items-start gap-3">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-primary" aria-hidden="true" />
            <div className="text-sm">
              <p className="font-semibold text-emerald-deep">
                Narahubung: {COMPANY_INFO.contactPerson}
              </p>
              <p className="mt-0.5 text-ink-dark/80">
                WhatsApp & Telepon Resmi: {COMPANY_INFO.phoneDisplay}
              </p>
              <p className="mt-1 text-xs text-ink-dark/70">
                Rekening Pembayaran Resmi: {COMPANY_INFO.bankName} {COMPANY_INFO.bankAccount} a.n.{" "}
                {COMPANY_INFO.bankHolder}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-lg bg-emerald-deep px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-forest"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Chat WhatsApp Sekarang</span>
          </a>
          <a
            href={COMPANY_INFO.phoneHref}
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-emerald-deep/25 bg-white px-5 py-3 text-sm font-semibold text-emerald-deep transition-colors hover:bg-emerald-soft/40"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span>Telepon Langsung</span>
          </a>
        </div>

        <div className="mt-4 text-center">
          <a
            href="/#kontak"
            onClick={onClose}
            className="inline-block py-2 text-xs font-medium text-emerald-primary underline underline-offset-4 hover:text-emerald-deep"
          >
            Atau isi formulir konsultasi di halaman utama
          </a>
        </div>
      </div>
    </div>
  );
}

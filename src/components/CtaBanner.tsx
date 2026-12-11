"use client";

import { useState } from "react";
import Link from "next/link";
import { ConsultationModal } from "./ConsultationModal";

export function CtaBanner() {
  const [consultOpen, setConsultOpen] = useState(false);

  return (
    <section
      aria-labelledby="cta-heading"
      className="relative overflow-hidden bg-emerald-deep py-20 text-white sm:py-28"
    >
      <img
        src="/images/photos/makkah-kaaba.jpg"
        alt="Ka'bah di pelataran Masjidil Haram"
        width={1280}
        height={960}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#042f24]/92 via-[#064E3B]/88 to-[#064E3B]/82"
      />
      <div aria-hidden="true" className="islamic-motif-band absolute inset-0 opacity-35" />

      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <p className="text-xs font-bold tracking-widest text-gold-light uppercase">
          Langkah Pertama Menuju Baitullah
        </p>
        <h2
          id="cta-heading"
          className="mt-3 font-display text-3xl font-bold text-white sm:text-5xl"
        >
          Sudah Siap Menjadi Tamu Allah?
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg">
          Wujudkan niat suci Anda untuk beribadah ke Tanah Suci bersama EL IZZ TRAVEL GROUP.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => setConsultOpen(true)}
            className="inline-flex min-h-[48px] items-center justify-center rounded-lg bg-gold-accent px-7 py-3 text-sm font-bold text-ink-dark transition-colors hover:bg-gold-light sm:text-base"
          >
            Konsultasi Sekarang
          </button>
          <Link
            href="/#paket-umroh"
            className="inline-flex min-h-[48px] items-center justify-center rounded-lg border border-white/60 bg-emerald-deep/60 px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-forest sm:text-base"
          >
            Lihat Paket Umroh
          </Link>
        </div>
      </div>

      <ConsultationModal open={consultOpen} onClose={() => setConsultOpen(false)} />
    </section>
  );
}

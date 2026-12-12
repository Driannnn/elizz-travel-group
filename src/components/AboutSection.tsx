"use client";

import { useState } from "react";
import Link from "next/link";
import { MapPin, Check, Award } from "lucide-react";
import { ABOUT_CONTENT } from "@/data/site";
import { COMPANY_INFO } from "@/lib/whatsapp";
import { MotionReveal } from "./MotionReveal";

type AboutTab = "profil" | "visi-misi" | "nilai";

export function AboutSection() {
  const [activeTab, setActiveTab] = useState<AboutTab>("profil");

  return (
    <section
      id="tentang-kami"
      aria-labelledby="about-heading"
      className="bg-surface-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Narrative Column */}
          <MotionReveal className="lg:col-span-7">
            <p className="text-xs font-bold tracking-widest text-gold-ink uppercase">
              Profil Resmi Perusahaan
            </p>
            <h2
              id="about-heading"
              className="mt-2 font-display text-3xl font-bold text-emerald-deep sm:text-4xl lg:text-[2.75rem]"
            >
              {ABOUT_CONTENT.title}
            </h2>

            <p className="mt-5 text-base leading-relaxed text-ink-dark sm:text-lg">
              {ABOUT_CONTENT.description}
            </p>

            {/* Interactive Tab Selector for Profile, Vision & Mission, Values */}
            <div
              role="tablist"
              aria-label="Informasi perusahaan EL IZZ TRAVEL GROUP"
              className="mt-8 flex flex-wrap gap-2 border-b border-emerald-deep/15 pb-3"
            >
              {(
                [
                  { id: "profil", label: "Profil Perusahaan" },
                  { id: "visi-misi", label: "Visi & Misi" },
                  { id: "nilai", label: "Nilai Perusahaan" },
                ] as const
              ).map((tab) => {
                const selected = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveTab(tab.id)}
                    className={`min-h-[44px] rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
                      selected
                        ? "bg-emerald-deep text-white"
                        : "bg-surface-offwhite text-emerald-deep hover:bg-emerald-soft/60"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="mt-6 min-h-[220px]" role="tabpanel">
              {activeTab === "profil" && (
                <div className="space-y-4">
                  <p className="text-sm leading-relaxed text-ink-dark/90 sm:text-base">
                    {ABOUT_CONTENT.extendedProfile}
                  </p>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div className="rounded-lg border border-emerald-deep/15 bg-surface-offwhite p-4">
                      <p className="text-xs font-semibold text-gold-ink uppercase">
                        Pembimbing Ibadah Utama
                      </p>
                      <p className="mt-1 font-semibold text-emerald-deep">
                        {COMPANY_INFO.leadGuide.name}
                      </p>
                      <p className="mt-0.5 text-xs text-ink-dark/80">
                        {COMPANY_INFO.leadGuide.credential}
                      </p>
                    </div>
                    <div className="rounded-lg border border-emerald-deep/15 bg-surface-offwhite p-4">
                      <p className="text-xs font-semibold text-gold-ink uppercase">
                        Kantor Operasional
                      </p>
                      <p className="mt-1 flex items-start gap-1.5 text-xs leading-relaxed text-ink-dark/90">
                        <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-emerald-primary" aria-hidden="true" />
                        <span>{COMPANY_INFO.address}</span>
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "visi-misi" && (
                <div className="space-y-5">
                  <div className="rounded-lg border border-gold-accent/35 bg-surface-offwhite p-4">
                    <h3 className="text-sm font-bold text-emerald-deep uppercase">Visi Kami</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-dark/90">
                      {ABOUT_CONTENT.vision}
                    </p>
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-emerald-deep uppercase">Misi Kami</h3>
                    <ul className="mt-2.5 space-y-2.5">
                      {ABOUT_CONTENT.mission.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm text-ink-dark/90">
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-emerald-primary"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {activeTab === "nilai" && (
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {ABOUT_CONTENT.values.map((val) => (
                    <div
                      key={val.name}
                      className="rounded-lg border border-emerald-deep/15 bg-surface-offwhite p-4"
                    >
                      <h3 className="font-display text-xl font-bold text-emerald-deep">
                        {val.name}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-ink-dark/80">{val.note}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/tentang-kami"
                className="inline-flex min-h-[48px] items-center justify-center rounded-lg bg-emerald-deep px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-forest"
              >
                Selengkapnya
              </Link>
              <div className="flex flex-wrap items-center gap-2">
                {COMPANY_INFO.accreditations.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-1.5 rounded-md border border-emerald-deep/20 bg-surface-offwhite px-3 py-1.5 text-xs font-semibold text-emerald-deep"
                  >
                    <Award className="h-3.5 w-3.5 text-gold-ink" aria-hidden="true" />
                    <span>{item}</span>
                  </span>
                ))}
              </div>
            </div>
          </MotionReveal>

          {/* Right Framed Visual Column */}
          <MotionReveal delay={0.1} className="lg:col-span-5">
            <div className="relative">
              <div className="overflow-hidden rounded-2xl border-2 border-gold-accent/45 bg-emerald-deep p-2 shadow-lg">
                <img
                  src="/images/photos/madinah-greendome.jpg"
                  alt="Kubah Hijau dan menara Masjid Nabawi di Kota Madinah"
                  width={1500}
                  height={2250}
                  loading="lazy"
                  className="aspect-[4/5] w-full rounded-xl object-cover object-center"
                />
              </div>

              <div className="mt-4 rounded-xl border border-emerald-deep/15 bg-surface-offwhite p-5">
                <p className="text-xs font-bold tracking-wider text-gold-ink uppercase">
                  Fokus Layanan Eksklusif
                </p>
                <p className="mt-1 font-display text-xl font-bold text-emerald-deep">
                  Khusus Perjalanan Ibadah Umroh
                </p>
                <p className="mt-1 text-sm text-ink-dark/80">
                  Pendampingan tertib sesuai tuntunan Al-Qur'an dan As-Sunnah, dari tanah air
                  hingga kembali ke keluarga.
                </p>
              </div>
            </div>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}

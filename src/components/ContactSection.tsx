"use client";

import { useState, type FormEvent } from "react";
import { MapPin, Phone, MessageCircle, Landmark, CheckCircle2, AlertCircle } from "lucide-react";
import type { UmrahPackage } from "@/data/packages";
import { COMPANY_INFO, buildWhatsAppUrl } from "@/lib/whatsapp";
import { MotionReveal } from "./MotionReveal";

interface ContactSectionProps {
  packages?: UmrahPackage[];
}

export function ContactSection({ packages = [] }: ContactSectionProps) {
  const packageOptions =
    packages.length > 0
      ? packages.map((pkg) => `${pkg.name} (${pkg.duration} - ${pkg.priceDisplay})`)
      : [
          "Umroh Syawwal 2027 (10 Hari - Rp 24,5 Jt)",
          "Umroh Awal Ramadhan 2027 / 1448H (12 Hari - Rp 33,7 Jt)",
        ];

  const [name, setName] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [packageChoice, setPackageChoice] = useState(packageOptions[0]);
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "submitting" | "success">("idle");
  const [errorText, setErrorText] = useState("");
  const [preparedWaLink, setPreparedWaLink] = useState("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedWa = whatsapp.trim();

    if (!trimmedName || trimmedWa.length < 8) {
      setStatus("error");
      setErrorText("Mohon isi nama lengkap dan nomor WhatsApp aktif Anda sebelum mengirim.");
      return;
    }

    setStatus("submitting");
    setErrorText("");

    const compiled = `Assalamu'alaikum ${COMPANY_INFO.brandName}, saya ${trimmedName} (WA: ${trimmedWa}) ingin berkonsultasi mengenai ${packageChoice}. Catatan: ${
      message.trim() || "Mohon informasi rincian jadwal dan ketersediaan kuota."
    }`;
    const link = buildWhatsAppUrl(compiled);
    setPreparedWaLink(link);

    window.setTimeout(() => {
      setStatus("success");
    }, 300);
  };

  return (
    <section
      id="kontak"
      aria-labelledby="contact-heading"
      className="bg-surface-offwhite py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Contact Information & Official Payment Notice */}
          <MotionReveal className="space-y-6 lg:col-span-5">
            <div>
              <p className="text-xs font-bold tracking-widest text-gold-ink uppercase">
                Hubungi Kami
              </p>
              <h2
                id="contact-heading"
                className="mt-2 font-display text-3xl font-bold text-emerald-deep sm:text-4xl"
              >
                Konsultasi Perjalanan Umroh
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-dark/85 sm:text-base">
                Tim admin dan pembimbing kami siap membantu menjawab pertanyaan seputar jadwal
                keberangkatan, persyaratan dokumen, serta fasilitas ibadah di Tanah Suci.
              </p>
            </div>

            <div className="space-y-4 rounded-2xl border border-emerald-deep/15 bg-white p-6">
              <div className="flex items-start gap-3">
                <MessageCircle
                  className="mt-0.5 h-5 w-5 shrink-0 text-emerald-primary"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-semibold text-ink-dark/65">
                    Narahubung Resmi ({COMPANY_INFO.contactPerson})
                  </p>
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-base font-bold text-emerald-deep hover:underline"
                  >
                    WhatsApp: {COMPANY_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-emerald-primary" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold text-ink-dark/65">Telepon Kantor</p>
                  <a
                    href={COMPANY_INFO.phoneHref}
                    className="text-base font-semibold text-ink-dark hover:text-emerald-deep"
                  >
                    {COMPANY_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-emerald-primary" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold text-ink-dark/65">Alamat Kantor</p>
                  <p className="text-sm leading-relaxed text-ink-dark">{COMPANY_INFO.address}</p>
                </div>
              </div>
            </div>

            {/* Official BSI Bank Account Verification */}
            <div className="rounded-2xl border border-gold-accent/50 bg-emerald-deep p-6 text-white">
              <div className="flex items-start gap-3">
                <Landmark className="mt-0.5 h-5 w-5 shrink-0 text-gold-light" aria-hidden="true" />
                <div>
                  <p className="text-xs font-bold tracking-wider text-gold-light uppercase">
                    Rekening Pembayaran Resmi
                  </p>
                  <p className="mt-1 font-display text-xl font-bold text-white">
                    {COMPANY_INFO.bankName} {COMPANY_INFO.bankAccount}
                  </p>
                  <p className="text-sm font-semibold text-white/95">
                    a.n. {COMPANY_INFO.bankHolder}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-white/85">
                    {COMPANY_INFO.paymentNotice}
                  </p>
                </div>
              </div>
            </div>
          </MotionReveal>

          {/* Interactive Consultation Form */}
          <MotionReveal delay={0.1} className="lg:col-span-7">
            <div className="rounded-2xl border border-emerald-deep/15 bg-white p-6 sm:p-8">
              <h3 className="font-display text-2xl font-bold text-emerald-deep">
                Formulir Permintaan Informasi Paket Umroh
              </h3>
              <p className="mt-1 text-sm text-ink-dark/75">
                Setelah mengisi data di bawah, pesan konsultasi Anda siap langsung dikirim ke
                WhatsApp resmi {COMPANY_INFO.contactPerson}.
              </p>

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                {status === "error" && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 rounded-lg border border-red-300 bg-red-50 p-3.5 text-sm text-red-900"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{errorText}</span>
                  </div>
                )}

                {status === "success" && (
                  <div
                    role="status"
                    className="space-y-3 rounded-lg border border-emerald-primary/40 bg-emerald-soft/45 p-4 text-sm text-emerald-deep"
                  >
                    <div className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                      <div>
                        <p className="font-bold">Data konsultasi siap dikirim ke tim kami.</p>
                        <p className="mt-0.5 text-xs text-ink-dark/85">
                          Klik tombol di bawah untuk membuka percakapan WhatsApp dengan pesan yang
                          sudah terisi otomatis.
                        </p>
                      </div>
                    </div>
                    <a
                      href={preparedWaLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-emerald-deep px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-forest"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>Kirim ke WhatsApp Sekarang</span>
                    </a>
                  </div>
                )}

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="consult-name"
                      className="block text-sm font-semibold text-ink-dark"
                    >
                      Nama Lengkap <span className="text-red-700">*</span>
                    </label>
                    <input
                      id="consult-name"
                      name="name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Nama Anda"
                      className="mt-1.5 min-h-[44px] w-full rounded-lg border border-emerald-deep/25 bg-surface-offwhite px-3.5 py-2 text-sm text-ink-dark placeholder:text-ink-dark/45 focus:border-emerald-primary"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="consult-whatsapp"
                      className="block text-sm font-semibold text-ink-dark"
                    >
                      Nomor WhatsApp <span className="text-red-700">*</span>
                    </label>
                    <input
                      id="consult-whatsapp"
                      name="whatsapp"
                      type="tel"
                      required
                      value={whatsapp}
                      onChange={(e) => setWhatsapp(e.target.value)}
                      placeholder="Contoh: 0812xxxxxxxx"
                      className="mt-1.5 min-h-[44px] w-full rounded-lg border border-emerald-deep/25 bg-surface-offwhite px-3.5 py-2 text-sm text-ink-dark placeholder:text-ink-dark/45 focus:border-emerald-primary"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="consult-package"
                    className="block text-sm font-semibold text-ink-dark"
                  >
                    Pilihan Program Umroh
                  </label>
                  <select
                    id="consult-package"
                    name="package"
                    value={packageChoice}
                    onChange={(e) => setPackageChoice(e.target.value)}
                    className="mt-1.5 min-h-[44px] w-full rounded-lg border border-emerald-deep/25 bg-surface-offwhite px-3.5 py-2 text-sm text-ink-dark focus:border-emerald-primary"
                  >
                    {packageOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="consult-message"
                    className="block text-sm font-semibold text-ink-dark"
                  >
                    Pertanyaan atau Rencana Keberangkatan
                  </label>
                  <textarea
                    id="consult-message"
                    name="message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tuliskan jumlah calon jamaah, kota keberangkatan, atau pertanyaan fasilitas..."
                    className="mt-1.5 w-full rounded-lg border border-emerald-deep/25 bg-surface-offwhite px-3.5 py-2.5 text-sm text-ink-dark placeholder:text-ink-dark/45 focus:border-emerald-primary"
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="inline-flex min-h-[48px] w-full items-center justify-center rounded-lg bg-emerald-deep px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-forest disabled:opacity-60 sm:w-auto"
                >
                  {status === "submitting" ? "Menyiapkan Pesan..." : "Siapkan Konsultasi WhatsApp"}
                </button>
              </form>
            </div>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}

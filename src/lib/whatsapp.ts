export const COMPANY_INFO = {
  brandName: "EL IZZ TRAVEL GROUP",
  legalName: "PT. EL IZZ TRAVEL GROUP",
  tagline: "Ibadah Nyaman, Hati Tenang di Tanah Suci",
  subTagline: "Terpercaya & Amanah",
  contactPerson: "Abu Hamzah Izza",
  phoneDisplay: "0857 3358 2399",
  phoneHref: "tel:+6285733582399",
  whatsappNumber: "6285733582399",
  emailDisplay: "info@elizztravelgroup.com",
  emailStatusNote: "(Placeholder sampai alamat email resmi aktif)",
  address: "Perum Tawanganom Permai Blok L 19 RT 07 RW 06, Magetan, Jawa Timur",
  bankName: "BSI (Bank Syariah Indonesia)",
  bankAccount: "7360442197",
  bankHolder: "PT EL IZZ TRAVEL GROUP",
  paymentNotice:
    "Pelunasan pembayaran dilakukan 40 hari sebelum keberangkatan. Kami tidak bertanggung jawab atas transaksi di luar rekening resmi perusahaan.",
  socials: {
    instagramHandle: "@elizztravelgroup",
    instagramUrl: "https://www.instagram.com/elizztravelgroup/",
    facebookHandle: "@elizztravelgroup",
    facebookUrl: "https://www.facebook.com/elizztravelgroup/",
    youtubeHandle: "@elizztravelgroup",
    youtubeUrl: "https://www.youtube.com/@elizztravelgroup",
  },
  leadGuide: {
    name: "Ustadz Abu Soleh Muslih",
    role: "Pembimbing Ibadah Umroh",
    credential: "Pengurus Ponpes Tahfidzul Qur'an Ibnu Abbas, Morang, Madiun",
  },
  accreditations: ["Siskopatuh", "KSA Visa", "IATA"],
} as const;

export function buildWhatsAppUrl(customMessage?: string): string {
  const defaultMessage =
    "Assalamu'alaikum EL IZZ TRAVEL GROUP, saya ingin berkonsultasi mengenai perjalanan ibadah Umroh.";
  const text = encodeURIComponent(customMessage || defaultMessage);
  return `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${text}`;
}

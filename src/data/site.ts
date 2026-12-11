export interface NavItem {
  label: string;
  href: string;
}

export interface HeroSlide {
  id: string;
  title: string;
  location: string;
  caption: string;
  image: string;
  width: number;
  height: number;
  alt: string;
}

export interface WhyChooseFeature {
  id: string;
  title: string;
  summary: string;
  detail: string;
  iconKey: "shield" | "book" | "building" | "headphones" | "calendar" | "users";
  isFlagship?: boolean;
}

export interface TestimonialSlot {
  id: string;
  isPlaceholder: true;
  placeholderLabel: string;
  jamaahName: string;
  originCity: string;
  programTag: string;
  quote: string;
  avatarInitials: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Beranda", href: "/#beranda" },
  { label: "Paket Umroh", href: "/#paket-umroh" },
  { label: "Galeri", href: "/#galeri" },
  { label: "Artikel", href: "/#artikel" },
  { label: "Tentang Kami", href: "/#tentang-kami" },
  { label: "Kontak Kami", href: "/#kontak" },
];

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "kaaba-masjidil-haram",
    title: "Ka'bah dan Masjidil Haram",
    location: "Makkah Al-Mukarramah",
    caption: "Suasana tawaf di pelataran Masjidil Haram, pusat kerinduan setiap tamu Allah.",
    image: "/images/photos/makkah-night-kaaba.jpg",
    width: 1280,
    height: 960,
    alt: "Jamaah berihram mengelilingi Ka'bah di pelataran Masjidil Haram, Makkah",
  },
  {
    id: "masjid-nabawi-madinah",
    title: "Masjid Nabawi",
    location: "Madinah Al-Munawwarah",
    caption: "Kubah Hijau Masjid Nabawi dilihat melalui bingkai arsitektur geometris Islami.",
    image: "/images/photos/madinah-nabawi.jpg",
    width: 1280,
    height: 1025,
    alt: "Pemandangan Kubah Hijau Masjid Nabawi di Madinah saat senja",
  },
  {
    id: "jamaah-umroh-tawaf",
    title: "Jamaah Umroh Beribadah",
    location: "Multazam dan Pelataran Ka'bah",
    caption: "Pendampingan manasik dan bimbingan langsung agar ibadah berjalan khusyuk dan terarah.",
    image: "/images/photos/jamaah-tawaf.jpg",
    width: 1280,
    height: 960,
    alt: "Jamaah berjalan tawaf di dekat pintu emas Ka'bah, Masjidil Haram",
  },
  {
    id: "panorama-makkah-doa",
    title: "Pemandangan Makkah dan Madinah",
    location: "Tanah Suci",
    caption: "Momen munajat penuh ketenangan menghadap Baitullah bersama pembimbing berpengalaman.",
    image: "/images/photos/makkah-pilgrim.jpg",
    width: 1600,
    height: 1200,
    alt: "Jamaah menengadahkan tangan berdoa menghadap Ka'bah dan panorama kota Makkah",
  },
];

export const HERO_HIGHLIGHTS = [
  "Pelayanan Profesional",
  "Pembimbing Berpengalaman",
  "Perjalanan Nyaman",
  "Pendampingan Jamaah",
] as const;

export const ABOUT_CONTENT = {
  title: "Mengenal EL IZZ TRAVEL GROUP",
  description:
    "EL IZZ TRAVEL GROUP hadir sebagai mitra perjalanan ibadah Umroh yang mengutamakan kenyamanan, pelayanan, dan pendampingan jamaah. Kami berkomitmen membantu setiap jamaah menjalankan ibadah di Tanah Suci dengan lebih tenang, terarah, dan berkesan.",
  extendedProfile:
    "Berpusat di Magetan, Jawa Timur di bawah naungan resmi PT. EL IZZ TRAVEL GROUP, seluruh program kami difokuskan secara khusus untuk pelayanan perjalanan ibadah Umroh. Setiap keberangkatan dirancang agar jamaah dapat memusatkan hati pada ibadah, sementara urusan teknis perjalanan ditangani secara tertib dan transparan.",
  vision:
    "Menjadi biro perjalanan khusus Umroh yang amanah, terdepan dalam ketertiban layanan, dan menjadi wasilah ketenangan ibadah jamaah menuju Baitullah sesuai tuntunan Al-Qur'an dan As-Sunnah.",
  mission: [
    "Menyelenggarakan bimbingan manasik dan ibadah Umroh yang terarah bersama ustadz pembimbing berkompeten.",
    "Menyediakan akomodasi hotel yang nyaman di Makkah dan Madinah, transportasi modern, serta jadwal perjalanan yang terukur.",
    "Menjaga transparansi biaya, kelengkapan dokumen Siskopatuh serta visa Umroh, dan sistem pembayaran satu pintu melalui rekening resmi perusahaan.",
    "Memberikan pendampingan menyeluruh sejak persiapan dari tanah air hingga kembali ke kampung halaman.",
  ],
  values: [
    {
      name: "Amanah",
      note: "Kejelasan informasi paket, jadwal, dan transaksi resmi perusahaan.",
    },
    {
      name: "Sesuai Sunnah",
      note: "Bimbingan ibadah berpedoman pada Al-Qur'an dan tuntunan Rasulullah SAW.",
    },
    {
      name: "Peduli Jamaah",
      note: "Fokus ibadah bagi jamaah karena urusan perjalanan ditangani tim lapangan.",
    },
    {
      name: "Profesional",
      note: "Koordinasi maskapai, hotel, handling bandara, dan city tour secara tertib.",
    },
  ],
};

export const WHY_CHOOSE_FEATURES: WhyChooseFeature[] = [
  {
    id: "pelayanan-amanah",
    title: "Pelayanan Amanah",
    summary: "Transparansi program, fasilitas tertulis, dan transaksi satu rekening resmi PT EL IZZ TRAVEL GROUP.",
    detail:
      "Seluruh informasi fasilitas paket, item yang termasuk maupun belum termasuk, serta prosedur pelunasan disampaikan secara terbuka sejak awal pendaftaran.",
    iconKey: "shield",
    isFlagship: true,
  },
  {
    id: "pembimbing-berpengalaman",
    title: "Pembimbing Berpengalaman",
    summary: "Ibadah dibimbing langsung sesuai tuntunan Al-Qur'an dan As-Sunnah agar jamaah beribadah dengan yakin.",
    detail:
      "Dipandu pembimbing ibadah dan mutowwif berpengalaman termasuk Ustadz Abu Soleh Muslih dari Ponpes Tahfidzul Qur'an Ibnu Abbas, Madiun.",
    iconKey: "book",
    isFlagship: true,
  },
  {
    id: "akomodasi-nyaman",
    title: "Akomodasi Nyaman",
    summary: "Pemilihan hotel strategis di Makkah dan Madinah dengan fasilitas kamar ber-AC, lift, dan konsumsi 3x sehari.",
    detail: "Akses mudah ke area masjid memudahkan jamaah menjaga kekhusyukan shalat berjamaah.",
    iconKey: "building",
  },
  {
    id: "pelayanan-responsif",
    title: "Pelayanan Responsif",
    summary: "Komunikasi cepat bersama tim admin dan pendamping resmi untuk konsultasi keluarga maupun calon jamaah.",
    detail: "Tersedia jalur konsultasi langsung melalui WhatsApp bersama narahubung resmi perusahaan.",
    iconKey: "headphones",
  },
  {
    id: "program-terencana",
    title: "Program Perjalanan Terencana",
    summary: "Alur keberangkatan dari hotel transit Jakarta, handling bandara Soetta dan Saudi, hingga city tour terjadwal.",
    detail: "Setiap rangkaian ziarah di Madinah dan Makkah disusun rapi tanpa mengganggu waktu ibadah inti.",
    iconKey: "calendar",
  },
  {
    id: "pendampingan-jamaah",
    title: "Pendampingan Jamaah",
    summary: "Pendampingan sejak pengurusan Siskopatuh, paspor, bantuan daftar Tasrih Roudhoh mandiri, hingga kepulangan.",
    detail: "Jamaah pemula maupun lanjut usia mendapat perhatian terarah selama berada di Tanah Suci.",
    iconKey: "users",
  },
];

export const TESTIMONIAL_SLOTS: TestimonialSlot[] = [
  {
    id: "slot-1",
    isPlaceholder: true,
    placeholderLabel: "SLOT TESTIMONI PLACEHOLDER 01",
    jamaahName: "[Nama Jamaah: Menunggu Ulasan Terverifikasi]",
    originCity: "[Kota Asal Jamaah]",
    programTag: "Program Umroh Syawwal / Reguler",
    quote:
      "[Placeholder Testimoni Resmi] Ruang ini disiapkan untuk menampilkan kesan nyata jamaah EL IZZ TRAVEL GROUP mengenai bimbingan manasik, ketenangan ibadah di Masjidil Haram serta Masjid Nabawi, dan koordinasi pembimbing di lapangan.",
    avatarInitials: "J1",
  },
  {
    id: "slot-2",
    isPlaceholder: true,
    placeholderLabel: "SLOT TESTIMONI PLACEHOLDER 02",
    jamaahName: "[Nama Jamaah Keluarga: Menunggu Publikasi]",
    originCity: "[Magetan / Madiun / Kota Lainnya]",
    programTag: "Dokumentasi Keberangkatan Jamaah",
    quote:
      "[Placeholder Testimoni Resmi] Kami tidak menampilkan ulasan fiktif. Kutipan pengalaman keluarga jamaah tentang akomodasi hotel, konsumsi selama di Tanah Suci, dan pelayanan handling bandara akan dimuat setelah dokumentasi resmi terbit.",
    avatarInitials: "J2",
  },
  {
    id: "slot-3",
    isPlaceholder: true,
    placeholderLabel: "SLOT TESTIMONI PLACEHOLDER 03",
    jamaahName: "[Nama Jamaah: Slot Verifikasi Pasca-Kepulangan]",
    originCity: "[Jawa Timur & Sekitarnya]",
    programTag: "Pendampingan Ibadah Sesuai Sunnah",
    quote:
      "[Placeholder Testimoni Resmi] Testimoni jamaah yang mengikuti bimbingan ibadah dan bantuan pendaftaran Tasrih Roudhoh akan ditayangkan beserta persetujuan jamaah terkait.",
    avatarInitials: "J3",
  },
];

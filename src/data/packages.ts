export type PackageCategory =
  | "Umroh Reguler"
  | "Umroh Plus"
  | "Umroh Ramadhan"
  | "Umroh VIP";

export interface UmrahPackage {
  slug: string;
  name: string;
  category: PackageCategory;
  isOfficialPublished: boolean;
  statusLabel: string;
  duration: string;
  departureDate: string;
  quotaNote: string;
  hotelMakkah: string;
  hotelMadinah: string;
  airline: string;
  transport: string;
  priceDisplay: string;
  dpDisplay: string;
  guideName: string;
  image: string;
  imageWidth: number;
  imageHeight: number;
  imageAlt: string;
  pamphletImages?: { src: string; alt: string; label: string }[];
  facilitiesIncluded: string[];
  notIncluded: string[];
  notes: string[];
  summary: string;
}

export const PACKAGE_CATEGORIES: Array<"Semua Paket" | PackageCategory> = [
  "Semua Paket",
  "Umroh Reguler",
  "Umroh Ramadhan",
];

export const UMRAH_PACKAGES: UmrahPackage[] = [
  {
    slug: "umroh-syawwal-2027",
    name: "Umroh Syawwal 2027 (Sesuai Sunnah)",
    category: "Umroh Reguler",
    isOfficialPublished: true,
    statusLabel: "PAKET RESMI TERPUBLIKASI",
    duration: "10 Hari",
    departureDate: "Syawwal 2027 (Jadwal Resmi Terbuka)",
    quotaNote: "Kuota terbatas untuk 35 jamaah",
    hotelMakkah: "Maater Al Jiwar / Setaraf",
    hotelMadinah: "Jauhar Arrosyid / Setaraf",
    airline: "IndiGo (Transit Mumbai)",
    transport: "Bus Armada Terbaru (Full Trip)",
    priceDisplay: "Rp 24.500.000",
    dpDisplay: "DP mulai Rp 6.000.000",
    guideName: "Ustadz Abu Soleh Muslih (Pengurus Ponpes Tahfidzul Qur'an Ibnu Abbas, Morang Madiun)",
    image: "/images/brand/pamflet-syawal-2027.jpg",
    imageWidth: 848,
    imageHeight: 1200,
    imageAlt: "Pamflet Resmi Umroh Syawwal 2027 PT. EL IZZ TRAVEL GROUP",
    pamphletImages: [
      {
        src: "/images/brand/pamflet-syawal-2027.jpg",
        alt: "Pamflet Resmi Umroh Syawwal 2027 PT. EL IZZ TRAVEL GROUP",
        label: "Pamflet Program",
      },
      {
        src: "/images/brand/pamflet-fasilitas-syawal-2027.jpg",
        alt: "Pamflet Rincian Fasilitas Umroh Syawwal 2027 PT. EL IZZ TRAVEL GROUP",
        label: "Pamflet Fasilitas",
      },
    ],
    summary:
      "Program Umroh Syawwal 2027 berdurasi 10 hari dengan bimbingan ibadah sesuai Al-Qur'an dan As-Sunnah, fasilitas lengkap 19 poin termasuk perlengkapan jamaah dan akomodasi hotel.",
    facilitiesIncluded: [
      "Visa Umroh",
      "Tiket pesawat pulang-pergi",
      "Tour Guide pendamping",
      "Mutowwif pembimbing di Tanah Suci",
      "Air Zam-zam",
      "Terdaftar Siskopatuh",
      "Makan 3x sehari",
      "Bebas tip full trip",
      "Hotel transit di Jakarta",
      "Kain dan sabuk ihram",
      "Hotel Madinah dan Makkah (AC, kamar mandi dalam, water heater, Wi-Fi, lift)",
      "City Tour Madinah dan Makkah",
      "Bus armada terbaru full trip (welcome snack & bagasi luas)",
      "Handling bandara Soetta dan Saudi",
      "Transportasi hotel ke bandara Soetta pulang-pergi",
      "Seragam batik",
      "Koper dan cover paspor",
      "Name tag jamaah",
      "Rompi jamaah",
    ],
    notIncluded: [
      "Pembuatan atau perpanjangan paspor",
      "Vaksinasi kesehatan sesuai ketentuan berlaku",
      "Biaya perjalanan dari daerah asal ke Jakarta atau sebaliknya",
    ],
    notes: [
      "Untuk Tasrih Roudhoh, jamaah mendaftar secara mandiri yang in syaa Allah akan dibantu langsung oleh pihak travel.",
      "Pelunasan pembayaran dilakukan paling lambat 40 hari sebelum keberangkatan.",
      "Transaksi hanya sah melalui rekening resmi PT EL IZZ TRAVEL GROUP: BSI 7360442197.",
      "Harga dapat berubah sewaktu-waktu sesuai kondisi dan regulasi yang berlaku.",
    ],
  },
  {
    slug: "umroh-awal-ramadhan-2027",
    name: "Umroh Awal Ramadhan 2027 / 1448H",
    category: "Umroh Ramadhan",
    isOfficialPublished: true,
    statusLabel: "PAKET RESMI TERPUBLIKASI",
    duration: "12 Hari",
    departureDate: "Awal Ramadhan 2027 / 1448H (Starting Jakarta | Landing Jeddah)",
    quotaNote: "Kuota terbatas untuk 35 orang",
    hotelMakkah: "Tara Adzahabi (Jarak ± 450 m)",
    hotelMadinah: "Jauhar Arrosyid (Jarak ± 150 m)",
    airline: "Garuda Indonesia / Saudia Airlines (No Transit)",
    transport: "Bus New Armada (Full Trip)",
    priceDisplay: "Rp 33.700.000",
    dpDisplay: "Kontak resmi: Adhitya Wahyu (0813 5798 3009)",
    guideName: "Tour Guide & Mutowwif Resmi EL IZZ TRAVEL GROUP",
    image: "/images/brand/pamflet-awalramadhan-2027.jpeg",
    imageWidth: 848,
    imageHeight: 1200,
    imageAlt: "Pamflet Resmi Umroh Awal Ramadhan 2027 / 1448H PT. EL IZZ TRAVEL GROUP",
    pamphletImages: [
      {
        src: "/images/brand/pamflet-awalramadhan-2027.jpeg",
        alt: "Pamflet Resmi Umroh Awal Ramadhan 2027 / 1448H PT. EL IZZ TRAVEL GROUP",
        label: "Pamflet Program",
      },
      {
        src: "/images/brand/fasilitas-pamflet-awalramadhan-2027.jpeg",
        alt: "Pamflet Fasilitas Umroh Awal Ramadhan 2027 / 1448H PT. EL IZZ TRAVEL GROUP",
        label: "Pamflet Fasilitas",
      },
    ],
    summary:
      "Program Umroh Awal Ramadhan 2027 / 1448H berdurasi 12 hari dengan penerbangan langsung (no transit) Garuda Indonesia / Saudia Airlines, akomodasi hotel dekat masjid, serta gratis mengunjungi Museum As Safiyyah dan Pasar Kakiyyah.",
    facilitiesIncluded: [
      "Visa umroh",
      "Tiket pesawat PP (Garuda Indonesia / Saudia Airlines, No Transit)",
      "Tour Guide pendamping",
      "Mutowwif pembimbing ibadah",
      "Air zam-zam",
      "Terdaftar Siskopatuh",
      "Makan 3x sehari (sebelum puasa)",
      "Makan sahur dan berbuka",
      "Hotel transit di Jakarta",
      "Kain + sabuk ihram",
      "Hotel Madinah dan Makkah (AC, water heater, free Wi-Fi, lift)",
      "City Tour Madinah dan Makkah",
      "Free mengunjungi Museum As Safiyyah & Pasar Kakiyyah",
      "Bus New Armada full trip",
      "Handling bandara Soetta dan Saudi",
      "Transportasi hotel–bandara Soetta PP",
      "Seragam batik",
      "Koper + cover paspor",
      "Name tag jamaah",
      "Rompi jamaah",
      "Bebas tip full trip",
    ],
    notIncluded: [
      "Paspor",
      "Vaksinasi",
      "Biaya dari daerah ke Jakarta atau sebaliknya",
    ],
    notes: [
      "Untuk Tasrih Roudhoh, jama'ah mendaftar secara mandiri yang in syaa Alloh akan dibantu langsung oleh pihak travel.",
      "Pelunasan pembayaran dilakukan paling lambat 40 hari sebelum keberangkatan.",
      "Transaksi hanya sah melalui rekening resmi PT EL IZZ TRAVEL GROUP: BSI 7360442197.",
      "Harga dapat berubah sewaktu-waktu sesuai kondisi dan regulasi serta menyesuaikan dengan perubahan kurs dolar dan riyal terhadap rupiah.",
    ],
  },
];

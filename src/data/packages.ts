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
  pamphletImages?: { src: string; alt: string }[];
  facilitiesIncluded: string[];
  notIncluded: string[];
  notes: string[];
  summary: string;
}

export const PACKAGE_CATEGORIES: Array<"Semua Paket" | PackageCategory> = [
  "Semua Paket",
  "Umroh Reguler",
  "Umroh Plus",
  "Umroh Ramadhan",
  "Umroh VIP",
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
    image: "/images/photos/makkah-kaaba.jpg",
    imageWidth: 1280,
    imageHeight: 960,
    imageAlt: "Ka'bah di Masjidil Haram Makkah untuk program resmi Umroh Syawwal 2027",
    pamphletImages: [
      {
        src: "/images/brand/pamflet-syawal-2027.jpg",
        alt: "Pamflet Resmi Umroh Syawwal 2027 PT. EL IZZ TRAVEL GROUP",
      },
      {
        src: "/images/brand/pamflet-fasilitas-2027.jpg",
        alt: "Pamflet Rincian Fasilitas Umroh Syawwal 2027 PT. EL IZZ TRAVEL GROUP",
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
    slug: "simulasi-umroh-reguler-hemat",
    name: "[Simulasi] Umroh Reguler 9-12 Hari",
    category: "Umroh Reguler",
    isOfficialPublished: false,
    statusLabel: "DATA SIMULASI / PLACEHOLDER",
    duration: "[Simulasi: 9 - 12 Hari]",
    departureDate: "[Jadwal Keberangkatan Resmi Segera Diumumkan]",
    quotaNote: "[Kuota menyesuaikan rilis jadwal bulanan]",
    hotelMakkah: "[Hotel Area Makkah: Menunggu Rilis Resmi]",
    hotelMadinah: "[Hotel Area Madinah: Menunggu Rilis Resmi]",
    airline: "[Maskapai Penerbangan: Dikonfirmasi per Periode]",
    transport: "Bus ber-AC antarkota Madinah dan Makkah",
    priceDisplay: "[Harga Resmi Segera Diumumkan]",
    dpDisplay: "Konsultasikan estimasi biaya via WhatsApp",
    guideName: "Tim Pembimbing Resmi ELIZZ TRAVEL GROUP",
    image: "/images/photos/madinah-nabawi-courtyard.jpg",
    imageWidth: 1280,
    imageHeight: 960,
    imageAlt: "Pelataran Masjid Nabawi Madinah sebagai ilustrasi paket simulasi Umroh Reguler",
    summary:
      "Slot simulasi untuk kategori Umroh Reguler keberangkatan rutin bulanan. Rincian harga, maskapai, dan daftar hotel resmi diumumkan pada rilis jadwal masing-masing periode.",
    facilitiesIncluded: [
      "Placeholder fasilitas inti: Visa Umroh dan tiket pesawat PP",
      "Placeholder akomodasi: Hotel Makkah dan Madinah sesuai ketentuan paket",
      "Placeholder bimbingan: Manasik, tour guide, dan mutowwif",
      "Placeholder dokumen: Siskopatuh dan handling bandara",
    ],
    notIncluded: [
      "Paspor, vaksinasi, dan pengeluaran pribadi jamaah",
      "Biaya domestik dari daerah asal ke bandara keberangkatan",
    ],
    notes: [
      "Kartu paket ini merupakan data simulasi terstruktur sampai jadwal serta harga resmi periode terkait diterbitkan oleh manajemen.",
    ],
  },
  {
    slug: "simulasi-umroh-plus",
    name: "[Simulasi] Umroh Plus Ziarah Sejarah",
    category: "Umroh Plus",
    isOfficialPublished: false,
    statusLabel: "DATA SIMULASI / PLACEHOLDER",
    duration: "[Simulasi: 12 - 14 Hari]",
    departureDate: "[Jadwal Resmi Umroh Plus Belum Dirilis]",
    quotaNote: "[Menunggu pengumuman kuota resmi]",
    hotelMakkah: "[Hotel Makkah: Placeholder Standar Nyaman]",
    hotelMadinah: "[Hotel Madinah: Placeholder Area Masjid Nabawi]",
    airline: "[Maskapai Internasional: Menunggu Konfirmasi Rute]",
    transport: "Bus pariwisata AC selama rangkaian Umroh dan city tour tambahan",
    priceDisplay: "[Harga Resmi Segera Hadir]",
    dpDisplay: "Daftar waiting list melalui admin resmi",
    guideName: "Pembimbing Ibadah & Tour Leader Berpengalaman",
    image: "/images/photos/madinah-quba.jpg",
    imageWidth: 1280,
    imageHeight: 960,
    imageAlt: "Masjid Quba di Madinah sebagai ilustrasi perjalanan ziarah Umroh Plus",
    summary:
      "Slot simulasi layanan Umroh Plus yang memadukan ibadah inti di Makkah dan Madinah bersama agenda ziarah bersejarah sesuai rilis program resmi.",
    facilitiesIncluded: [
      "Placeholder fasilitas perjalanan Umroh lengkap",
      "Placeholder program ziarah atau kota tujuan tambahan sesuai rilis",
      "Placeholder akomodasi hotel dan konsumsi terjadwal",
    ],
    notIncluded: [
      "Dokumen pribadi (paspor dan vaksinasi)",
      "Ketentuan biaya tambahan yang diumumkan pada pamflet resmi",
    ],
    notes: [
      "Status saat ini adalah data simulasi. Hubungi Adhitya Wahyu (0812 3094 1376) untuk rencana program Umroh Plus terbaru.",
    ],
  },
  {
    slug: "simulasi-umroh-ramadhan",
    name: "[Simulasi] Umroh Ramadhan Penuh Keberkahan",
    category: "Umroh Ramadhan",
    isOfficialPublished: false,
    statusLabel: "DATA SIMULASI / PLACEHOLDER",
    duration: "[Simulasi: Awal / Tengah / Akhir Ramadhan]",
    departureDate: "[Jadwal Musim Ramadhan: Menunggu Rilis Resmi]",
    quotaNote: "[Kuota musiman diumumkan menjelang Ramadhan]",
    hotelMakkah: "[Hotel Makkah: Akses Mudah ke Masjidil Haram (Simulasi)]",
    hotelMadinah: "[Hotel Madinah: Dekat Masjid Nabawi (Simulasi)]",
    airline: "[Maskapai Penerbangan: Menunggu Slot Musim Ramadhan]",
    transport: "Bus armada terbaru dengan penyesuaian jadwal sahur dan berbuka",
    priceDisplay: "[Harga Resmi Musim Ramadhan Segera Hadir]",
    dpDisplay: "Tanyakan jadwal pembukaan pendaftaran",
    guideName: "Pembimbing Ibadah ELIZZ TRAVEL GROUP",
    image: "/images/photos/makkah-panorama.jpg",
    imageWidth: 1280,
    imageHeight: 960,
    imageAlt: "Suasana malam di Masjidil Haram Makkah sebagai ilustrasi paket simulasi Umroh Ramadhan",
    summary:
      "Slot simulasi program Umroh khusus bulan suci Ramadhan dengan penyesuaian jadwal ibadah malam, buka puasa bersama, dan pendampingan intensif.",
    facilitiesIncluded: [
      "Placeholder layanan Umroh inti, sahur, dan berbuka selama program",
      "Placeholder bimbingan ibadah khusus selama di Tanah Suci",
      "Placeholder perlengkapan resmi jamaah",
    ],
    notIncluded: [
      "Paspor, vaksinasi, dan kebutuhan pribadi",
    ],
    notes: [
      "Data pada kartu ini bersifat simulasi sampai jadwal resmi Umroh Ramadhan diterbitkan oleh PT. EL IZZ TRAVEL GROUP.",
    ],
  },
  {
    slug: "simulasi-umroh-vip",
    name: "[Simulasi] Umroh VIP Kenyamanan Eksklusif",
    category: "Umroh VIP",
    isOfficialPublished: false,
    statusLabel: "DATA SIMULASI / PLACEHOLDER",
    duration: "[Simulasi: 9 Hari Eksklusif]",
    departureDate: "[Jadwal Khusus / Grup Privat: Sesuai Permintaan]",
    quotaNote: "[Grup terbatas untuk kenyamanan maksimal]",
    hotelMakkah: "[Hotel Dekat Pelataran Masjidil Haram (Simulasi VIP)]",
    hotelMadinah: "[Hotel Dekat Pelataran Masjid Nabawi (Simulasi VIP)]",
    airline: "[Penerbangan Nyaman / Rute Pilihan (Simulasi)]",
    transport: "Transportasi nyaman berkapasitas terbatas dan layanan handling prioritas",
    priceDisplay: "[Penawaran Khusus Setelah Konsultasi]",
    dpDisplay: "Konsultasikan kebutuhan keluarga atau rombongan",
    guideName: "Pembimbing Ibadah Khusus Rombongan",
    image: "/images/photos/madinah-umbrellas-wide.jpg",
    imageWidth: 1280,
    imageHeight: 960,
    imageAlt: "Payung pelataran Masjid Nabawi Madinah sebagai ilustrasi paket simulasi Umroh VIP",
    summary:
      "Slot simulasi untuk layanan Umroh VIP maupun rombongan keluarga yang menginginkan pengaturan hotel terdekat, privasi lebih terjaga, dan pendampingan khusus.",
    facilitiesIncluded: [
      "Placeholder akomodasi prioritas di Makkah dan Madinah",
      "Placeholder layanan handling dan transportasi eksklusif",
      "Placeholder pendampingan ibadah personal bersama mutowwif",
    ],
    notIncluded: [
      "Paspor, vaksinasi, serta permintaan layanan tambahan di luar kesepakatan paket",
    ],
    notes: [
      "Merupakan data simulasi. Rincian harga resmi dan ketersediaan kamar disusun sesuai periode keberangkatan yang dipilih.",
    ],
  },
];

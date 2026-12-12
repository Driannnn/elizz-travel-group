export interface UmrahArticle {
  slug: string;
  title: string;
  category: string;
  readTime: string;
  excerpt: string;
  image: string;
  imageWidth: number;
  imageHeight: number;
  imageAlt: string;
  sections: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
}

export const UMRAH_ARTICLES: UmrahArticle[] = [
  {
    slug: "panduan-umroh-untuk-pemula",
    title: "Panduan Umroh untuk Pemula",
    category: "Dasar Ibadah",
    readTime: "5 menit baca",
    excerpt:
      "Langkah demi langkah memahami niat, rukun, dan ketenangan hati sebelum menjejakkan kaki di Tanah Suci untuk pertama kalinya.",
    image: "/images/photos/makkah-night-kaaba.jpg",
    imageWidth: 1280,
    imageHeight: 960,
    imageAlt: "Jamaah berihram mengelilingi Ka'bah di Masjidil Haram sebagai panduan Umroh pemula",
    sections: [
      {
        heading: "Meluruskan Niat dan Memahami Makna Umroh",
        paragraphs: [
          "Perjalanan Umroh bukan sekadar wisata religi, melainkan ibadah agung memenuhi panggilan Allah menuju Baitullah. Bagi jamaah pemula, langkah pertama yang paling penting adalah meluruskan niat semata mengharap ridha Allah serta bertaubat atas kesalahan masa lalu.",
          "Sebelum berangkat, pelajari tujuan setiap rangkaian ibadah agar di Tanah Suci Anda tidak sekadar mengikuti keramaian, melainkan benar-benar menghayati bacaan dan gerakan yang dicontohkan Rasulullah SAW.",
        ],
      },
      {
        heading: "Empat Rukun Utama yang Wajib Diketahui",
        paragraphs: [
          "Secara garis besar, rukun Umroh sangat ringkas sehingga mudah dipelajari bahkan bagi yang baru pertama kali berangkat:",
        ],
        bullets: [
          "Ihram: Niat memasuki ibadah Umroh dari miqat yang telah ditetapkan, disertai mengenakan pakaian ihram dan menjauhi larangan ihram.",
          "Thawaf: Mengelilingi Ka'bah sebanyak tujuh putaran dimulai dan diakhiri sejajar Hajar Aswad.",
          "Sa'i: Berjalan tujuh kali antara Bukit Shafa dan Bukit Marwah.",
          "Tahallul: Mencukur atau memotong sebagian rambut sebagai tanda selesainya larangan ihram.",
        ],
      },
      {
        heading: "Memanfaatkan Bimbingan Manasik Bersama Pembimbing",
        paragraphs: [
          "Ikuti sesi manasik yang diselenggarakan sebelum keberangkatan bersama pembimbing ibadah. Catat poin penting seperti batas waktu shalat berjamaah, tata letak pintu Masjid Nabawi dan Masjidil Haram, serta nomor kontak tim pendamping di grup perjalanan.",
        ],
      },
    ],
  },
  {
    slug: "persiapan-sebelum-berangkat-umroh",
    title: "Persiapan Sebelum Berangkat Umroh",
    category: "Persiapan Teknis",
    readTime: "4 menit baca",
    excerpt:
      "Daftar periksa barang bawaan, kesiapan mental, dan perlengkapan esensial agar perjalanan dari tanah air hingga hotel di Madinah terasa tertib.",
    image: "/images/photos/madinah-nabawi.jpg",
    imageWidth: 1280,
    imageHeight: 1025,
    imageAlt: "Pemandangan Masjid Nabawi Madinah untuk persiapan sebelum berangkat Umroh",
    sections: [
      {
        heading: "Menata Perlengkapan Koper dan Tas Kabin",
        paragraphs: [
          "Paket perjalanan resmi EL IZZ TRAVEL GROUP telah menyertakan perlengkapan utama seperti koper, kain dan sabuk ihram, seragam batik, rompi, cover paspor, serta name tag. Jamaah tinggal melengkapi kebutuhan pakaian harian yang menyerap keringat serta alas kaki yang ringan dilepas-pasang.",
        ],
        bullets: [
          "Siapkan sandal yang nyaman dan kantong sandal kecil untuk dibawa masuk ke area masjid.",
          "Bawa kacamata hitam, pelembap bibir tanpa pewangi, serta losion kulit non-parfum untuk menjaga kelembapan selama berihram.",
          "Simpan dokumen asli dan obat pribadi di tas kabin yang selalu Anda bawa, bukan di bagasi tercatat.",
        ],
      },
      {
        heading: "Kesiapan Keuangan dan Komunikasi di Saudi",
        paragraphs: [
          "Tukarkan secukupnya uang tunai pecahan Riyal Saudi sebelum keberangkatan untuk kebutuhan sedekah harian atau belanja ringan. Aktifkan pula paket roaming atau persiapkan kartu perdana lokal sesampainya di bandara agar selalu terhubung dengan ketua rombongan.",
        ],
      },
    ],
  },
  {
    slug: "tata-cara-pelaksanaan-umroh",
    title: "Tata Cara Pelaksanaan Umroh",
    category: "Tuntunan Sunnah",
    readTime: "6 menit baca",
    excerpt:
      "Urutan sah pelaksanaan Umroh sesuai tuntunan Al-Qur'an dan As-Sunnah, mulai dari mandi sunnah, miqat, thawaf, sa'i, hingga tahallul.",
    image: "/images/photos/jamaah-tawaf.jpg",
    imageWidth: 1280,
    imageHeight: 960,
    imageAlt: "Jamaah melaksanakan thawaf di dekat Ka'bah Masjidil Haram",
    sections: [
      {
        heading: "1. Persiapan di Miqat dan Berniat Ihram",
        paragraphs: [
          "Jamaah disunnahkan mandi sebagaimana mandi besar, memakai wewangian hanya di badan sebelum niat ihram (bagi laki-laki), mengenakan dua helai kain ihram putih tanpa jahitan, sedangkan wanita mengenakan pakaian syar'i yang menutup aurat tanpa cadar dan sarung tangan.",
          "Ketika melewati miqat (misalnya Bir Ali bagi rombongan yang lebih dahulu ke Madinah), jamaah mengucapkan talbiyah Umroh: Labbaikallahumma 'Umrotan, lalu memperbanyak bacaan talbiyah sepanjang perjalanan menuju Makkah.",
        ],
      },
      {
        heading: "2. Thawaf Mengelilingi Ka'bah Tujuh Putaran",
        paragraphs: [
          "Setibanya di Masjidil Haram dengan keadaan suci dari hadas, jamaah memulai thawaf dari garis lurus Hajar Aswad dengan posisi Ka'bah di sebelah kiri. Putaran dihitung penuh dari Hajar Aswad kembali ke Hajar Aswad sebanyak tujuh kali.",
          "Usai putaran ketujuh, jamaah disunnahkan mengerjakan shalat sunnah dua rakaat di belakang Maqam Ibrahim apabila situasi lapang, kemudian meminum air Zam-zam sambil berdoa.",
        ],
      },
      {
        heading: "3. Sa'i antara Shafa dan Marwah serta Tahallul",
        paragraphs: [
          "Sa'i dimulai dari Bukit Shafa menuju Marwah (dihitung satu kali) dan kembali dari Marwah ke Shafa (dihitung kedua), hingga berakhir pada hitungan ketujuh di Bukit Marwah. Di antara dua pilar lampu hijau, jamaah laki-laki disunnahkan berlari kecil apabila memungkinkan tanpa membahayakan jamaah lain.",
          "Rangkaian Umroh ditutup dengan tahallul: jamaah laki-laki dianjurkan mencukur habis (halq) atau memendekkan rambut merata, sementara jamaah wanita memotong ujung rambut sebatas satu ruas jari.",
        ],
      },
    ],
  },
  {
    slug: "tips-menjaga-kesehatan-selama-umroh",
    title: "Tips Menjaga Kesehatan Selama Umroh",
    category: "Kesehatan Jamaah",
    readTime: "4 menit baca",
    excerpt:
      "Menjaga stamina di tengah perbedaan iklim Arab Saudi agar ibadah wajib, sunnah, dan agenda ziarah berlangsung bugar.",
    image: "/images/photos/madinah-umbrellas-wide.jpg",
    imageWidth: 1280,
    imageHeight: 960,
    imageAlt: "Payung pelataran Masjid Nabawi Madinah yang memberi keteduhan bagi jamaah",
    sections: [
      {
        heading: "Adaptasi Iklim Kering dan Hidrasi Teratur",
        paragraphs: [
          "Udara di Makkah dan Madinah cenderung kering sepanjang tahun meskipun suhu pada musim tertentu terasa sejuk. Minumlah air mineral atau air Zam-zam secara berkala tanpa menunggu rasa haus datang.",
        ],
        bullets: [
          "Gunakan masker di area padat jamaah atau saat berada di dalam bus perjalanan jarak jauh.",
          "Atur jadwal istirahat di hotel terutama menjelang waktu shalat Subuh dan Isya agar kondisi fisik tidak kelelahan.",
          "Manfaatkan menu makan 3x sehari yang disediakan tim katering secara tepat waktu dan hindari makanan terlalu pedas sebelum beribadah lama.",
        ],
      },
      {
        heading: "Latihan Jalan Kaki Sebelum Berangkat",
        paragraphs: [
          "Ibadah thawaf, sa'i, dan berjalan dari hotel menuju pelataran masjid memerlukan daya tahan kaki yang baik. Biasakan berjalan kaki santai 20 hingga 30 menit setiap pagi selama beberapa pekan sebelum keberangkatan.",
        ],
      },
    ],
  },
  {
    slug: "persiapan-dokumen-perjalanan",
    title: "Persiapan Dokumen Perjalanan",
    category: "Administrasi & Visa",
    readTime: "4 menit baca",
    excerpt:
      "Ketentuan paspor, vaksinasi, data Siskopatuh, serta mekanisme pendaftaran Tasrih Roudhoh agar proses keberangkatan lancar.",
    image: "/images/photos/madinah-quba.jpg",
    imageWidth: 1280,
    imageHeight: 960,
    imageAlt: "Pelataran Masjid Quba Madinah dalam rangkaian perjalanan resmi berizin",
    sections: [
      {
        heading: "Dokumen yang Disiapkan Jamaah Sejak Awal",
        paragraphs: [
          "Untuk keperluan penerbitan visa Umroh dan registrasi sistem Siskopatuh Kementerian Agama, kelengkapan administrasi berikut wajib dipersiapkan jauh hari sebelum batas pelunasan 40 hari pra-keberangkatan:",
        ],
        bullets: [
          "Paspor asli yang masih berlaku minimal 7 hingga 8 bulan terhitung dari tanggal kepulangan.",
          "Fotokopi KTP dan Kartu Keluarga yang jelas serta sesuai data paspor.",
          "Sertifikat vaksinasi internasional yang dipersyaratkan otoritas kesehatan dan imigrasi Arab Saudi.",
          "Pas foto latar putih sesuai ketentuan pengurusan visa.",
        ],
      },
      {
        heading: "Tentang Pendaftaran Tasrih Roudhoh",
        paragraphs: [
          "Izin masuk kawasan Roudhoh di Masjid Nabawi kini diatur melalui aplikasi resmi Nusuk oleh otoritas Saudi. Pada layanan EL IZZ TRAVEL GROUP, jamaah mendaftar Tasrih Roudhoh secara mandiri melalui ponsel masing-masing, dan tim travel akan membantu memandu prosesnya langkah demi langkah.",
        ],
      },
    ],
  },
  {
    slug: "informasi-seputar-tanah-suci",
    title: "Informasi Seputar Tanah Suci",
    category: "Wawasan Makkah & Madinah",
    readTime: "5 menit baca",
    excerpt:
      "Mengenal keutamaan Masjidil Haram, Masjid Nabawi, Masjid Quba, dan adab menjaga ketertiban selama berada di dua kota suci.",
    image: "/images/photos/madinah-umbrellas-wide.jpg",
    imageWidth: 1280,
    imageHeight: 960,
    imageAlt: "Payung pelataran Masjid Nabawi di Kota Suci Madinah",
    sections: [
      {
        heading: "Kota Madinah Al-Munawwarah dan Masjid Nabawi",
        paragraphs: [
          "Madinah dikenal dengan ketenangan warganya serta keutamaan Masjid Nabawi. Di dalamnya terdapat Roudhoh asy-Syarifah yang berada di antara rumah Nabi SAW dan mimbar beliau. Selama di Madinah, jamaah juga biasa berziarah ke Masjid Quba, masjid pertama yang dibangun dalam sejarah Islam, serta kawasan sekitar Jabal Uhud.",
        ],
      },
      {
        heading: "Kota Makkah Al-Mukarramah dan Masjidil Haram",
        paragraphs: [
          "Makkah menjadi pusat ibadah thawaf dan sa'i dengan Ka'bah sebagai kiblat umat Islam sedunia. Menjaga kebersihan, tidak mendorong sesama jamaah, serta mendahulukan jamaah lansia merupakan bagian dari adab mulia saat beribadah di Tanah Suci.",
        ],
      },
    ],
  },
];

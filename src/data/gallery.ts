export type GalleryCategory =
  | "Makkah"
  | "Madinah"
  | "Aktivitas Jamaah"
  | "Dokumentasi Perjalanan";

export interface GalleryItem {
  id: string;
  title: string;
  category: GalleryCategory;
  caption: string;
  src: string;
  width: number;
  height: number;
  alt: string;
  aspectHint: "tall" | "wide" | "square";
}

export const GALLERY_CATEGORIES: Array<"Semua" | GalleryCategory> = [
  "Semua",
  "Makkah",
  "Madinah",
  "Aktivitas Jamaah",
  "Dokumentasi Perjalanan",
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-1",
    title: "Pamflet Resmi Umroh Syawwal 2027",
    category: "Dokumentasi Perjalanan",
    caption: "Publikasi resmi program 10 hari Umroh Syawwal 2027 PT. EL IZZ TRAVEL GROUP.",
    src: "/images/brand/pamflet-syawal-2027.jpg",
    width: 848,
    height: 1200,
    alt: "Pamflet publikasi resmi Umroh Syawwal 2027 EL IZZ TRAVEL GROUP",
    aspectHint: "tall",
  },
  {
    id: "gal-2",
    title: "Ka'bah di Pelataran Masjidil Haram",
    category: "Makkah",
    caption: "Pemandangan Baitullah pada siang hari bersama jamaah dari berbagai penjuru dunia.",
    src: "/images/photos/makkah-kaaba.jpg",
    width: 1280,
    height: 960,
    alt: "Ka'bah di Masjidil Haram, Makkah pada siang hari",
    aspectHint: "wide",
  },
  {
    id: "gal-3",
    title: "Kubah Hijau Masjid Nabawi",
    category: "Madinah",
    caption: "Kubah Hijau dan menara utama Masjid Nabawi di bawah langit cerah Kota Madinah.",
    src: "/images/photos/madinah-greendome.jpg",
    width: 1500,
    height: 2250,
    alt: "Kubah Hijau dan menara Masjid Nabawi, Madinah",
    aspectHint: "tall",
  },
  {
    id: "gal-4",
    title: "Pelataran Masjid Nabawi Madinah",
    category: "Madinah",
    caption: "Suasana pelataran Masjid Nabawi dan Kubah Hijau yang teduh dan nyaman bagi jamaah.",
    src: "/images/photos/madinah-nabawi-courtyard.jpg",
    width: 1280,
    height: 960,
    alt: "Pelataran Masjid Nabawi dan Kubah Hijau di Kota Madinah",
    aspectHint: "wide",
  },
  {
    id: "gal-5",
    title: "Rincian Fasilitas Umroh Syawwal 2027",
    category: "Dokumentasi Perjalanan",
    caption: "Daftar lengkap 19 fasilitas serta informasi rekening resmi PT. EL IZZ TRAVEL GROUP.",
    src: "/images/brand/pamflet-fasilitas-syawal-2027.jpg",
    width: 848,
    height: 1200,
    alt: "Pamflet rincian fasilitas Umroh Syawwal 2027 dan perlengkapan jamaah",
    aspectHint: "tall",
  },
  {
    id: "gal-11",
    title: "Pamflet Resmi Umroh Awal Ramadhan 2027 / 1448H",
    category: "Dokumentasi Perjalanan",
    caption: "Publikasi resmi program 12 hari Umroh Awal Ramadhan 2027 / 1448H PT. EL IZZ TRAVEL GROUP.",
    src: "/images/brand/pamflet-awalramadhan-2027.jpeg",
    width: 848,
    height: 1200,
    alt: "Pamflet resmi Umroh Awal Ramadhan 2027 / 1448H EL IZZ TRAVEL GROUP",
    aspectHint: "tall",
  },
  {
    id: "gal-12",
    title: "Rincian Fasilitas Umroh Awal Ramadhan 2027 / 1448H",
    category: "Dokumentasi Perjalanan",
    caption: "Daftar lengkap fasilitas Umroh Awal Ramadhan 2027 / 1448H serta rekening resmi PT. EL IZZ TRAVEL GROUP.",
    src: "/images/brand/fasilitas-pamflet-awalramadhan-2027.jpeg",
    width: 848,
    height: 1200,
    alt: "Pamflet rincian fasilitas Umroh Awal Ramadhan 2027 / 1448H EL IZZ TRAVEL GROUP",
    aspectHint: "tall",
  },
  {
    id: "gal-6",
    title: "Payung Pelataran Masjid Nabawi",
    category: "Madinah",
    caption: "Arsitektur payung teduh di pelataran Masjid Nabawi yang memberi kenyamanan bagi jamaah.",
    src: "/images/photos/madinah-umbrellas.jpg",
    width: 1280,
    height: 960,
    alt: "Payung pelataran dan menara Masjid Nabawi di Madinah",
    aspectHint: "wide",
  },
  {
    id: "gal-7",
    title: "Kekhusyukan Tawaf di Dekat Ka'bah",
    category: "Aktivitas Jamaah",
    caption: "Momen jamaah menunaikan thawaf mengitari Ka'bah dengan bimbingan tertib.",
    src: "/images/photos/jamaah-tawaf.jpg",
    width: 1280,
    height: 960,
    alt: "Jamaah melakukan thawaf di depan pintu Ka'bah",
    aspectHint: "square",
  },
  {
    id: "gal-8",
    title: "Masjid Quba, Madinah",
    category: "Madinah",
    caption: "Salah satu destinasi ziarah utama di Madinah dalam program City Tour jamaah.",
    src: "/images/photos/madinah-quba.jpg",
    width: 1280,
    height: 960,
    alt: "Masjid Quba di Madinah yang bersih dan megah dikunjungi jamaah",
    aspectHint: "wide",
  },
  {
    id: "gal-9",
    title: "Panorama Malam Masjidil Haram",
    category: "Makkah",
    caption: "Cahaya lampu Masjidil Haram pada malam hari saat jamaah memadati area thawaf.",
    src: "/images/photos/makkah-panorama.jpg",
    width: 1280,
    height: 960,
    alt: "Suasana malam di Masjidil Haram dan Ka'bah, Makkah",
    aspectHint: "wide",
  },
  {
    id: "gal-10",
    title: "Kawasan Menara Zamzam Makkah",
    category: "Makkah",
    caption: "Kompleks akomodasi dan menara ikonik di sekitar kawasan Masjidil Haram.",
    src: "/images/photos/makkah-clock-tower.jpg",
    width: 1536,
    height: 2048,
    alt: "Menara jam Makkah di kompleks Abraj Al Bait dekat Masjidil Haram",
    aspectHint: "tall",
  },
];

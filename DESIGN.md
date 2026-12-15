# DESIGN.md — ELIZZ TRAVEL GROUP (PT. EL IZZ TRAVEL GROUP)

## 1. Brand Identity & Positioning
- **Brand Name**: ELIZZ TRAVEL GROUP (PT. EL IZZ TRAVEL GROUP)
- **Specialization**: Biro perjalanan khusus ibadah Umroh (eksklusif Umroh, tanpa layanan Haji).
- **Character**: Amanah, profesional, religius sesuai tuntunan Al-Qur'an dan As-Sunnah, elegan, dan terpercaya.
- **Official Verified Workspace Assets**:
  - Logo: `public/images/brand/logo-elizz.png` (asli dari `logo baruu.png`)
  - Official Pamphlets: `Umroh Syawwal 2027` (`10 Hari`, `Rp 24,5 Jt`, `DP mulai 6 Juta`, `35 Kuota`, pembimbing `Ustadz Abu Soleh Muslih`, hotel `Maater Al Jiwar` Makkah & `Jauhar Arrosyid` Madinah, maskapai `IndiGo`, rekening resmi `BSI 7360442197`, alamat `Perum Tawanganom Permai Blok L 19 RT 07 RW 06 Magetan, Jawa Timur`, kontak `Abu Hamzah Izza 0857 3358 2399`, `@elizztravelgroup`).

## 2. Design Read & Dials
Reading this as: **Official Umrah travel flagship portal** for **Indonesian prospective Umrah pilgrims and families**, in an **editorial Islamic emerald-and-gold architectural style**.

Dial: ENERGY 2 / RHYTHM 3 / MOTION 2

- **ENERGY 2 (Balanced Prestige)**: Tenang, terhormat, hangat, dan berwibawa. Hierarki fokus jelas pada setiap layar tanpa efek neon atau kilau artifisial.
- **RHYTHM 3 (Varied Composition)**: Komposisi antar-bagian bervariasi mengikuti narasi pengguna:
  1. Top bar kontak + Sticky navbar fungsional
  2. Hero slider full-width berbingkai arsitektural + plinth 4 keunggulan
  3. Tentang Kami asimetris (narasi + profil visual Masjidil Haram & legalitas pamflet)
  4. Paket Umroh dengan filter kategori, kartu resmi Syawwal 2027 sebagai sorotan utama, dan paket simulasi berlabel jujur
  5. Mengapa Memilih Kami (2 pilar utama bertingkat + 4 daftar terstruktur, bukan 6 kartu identik)
  6. Galeri perjalanan masonry grid langsung dari Instagram resmi `@elizztravelgroup` dengan filter tipe media & lightbox keyboard-accessible
  7. Pengalaman Jamaah dengan slider modern berlabel placeholder jujur
  8. Informasi & Panduan Umroh (1 artikel utama besar + 5 artikel terstruktur)
  9. CTA penuh dengan fotografi Ka'bah & overlay emerald
  10. Konsultasi kontak terintegrasi WhatsApp + Footer Deep Emerald asimetris
- **MOTION 2 (Purposeful Transitions)**: Transisi halus saat pergantian slide hero, perpindahan tab paket, pembukaan lightbox/drawer, dan scroll-reveal terukur yang mematuhi `prefers-reduced-motion` serta dilengkapi kontrol jeda pada slider.

## 3. Color Palette & Contrast Discipline
- **Core Brand Family (Emerald Green)**:
  - Deep Emerald: `#064E3B` (Top bar, CTA overlay, Footer, teks utama beraksen hijau)
  - Forest Green: `#065F46` (Hover state, permukaan sekunder gelap)
  - Primary Green: `#047857` (Elemen aktif, ikon layanan, kontrol utama)
  - Soft Green: `#D1FAE5` (Sorotan halus status & latar badge fungsional)
- **Single Accent (Used at Key Moments Only)**:
  - Elegant Gold: `#C5A34A` (Aksen bingkai arsitektural, penanda paket terpublikasi, tombol aksen kontras gelap `#1F2937` di atas `#C5A34A`)
  - Gold Accessible Ink (untuk teks di atas permukaan putih/off-white): `#785D14` (WCAG AA >= 4.5:1)
  - Soft Gold Ink (untuk teks aksen di atas `#064E3B`): `#EAD187` (WCAG AA >= 6:1)
- **Neutrals**:
  - White: `#FFFFFF`
  - Off White: `#F8FAF9`
  - Dark Text: `#1F2937`

## 4. Typography
- **Display Serif**: `Cormorant Garamond` (Bobot 600, 700) untuk tajuk utama hero dan judul bagian, memberi wibawa editorial Islami yang selaras dengan arsitektur Masjidil Haram dan Masjid Nabawi.
- **UI & Body Sans**: `Plus Jakarta Sans` (Bobot 400, 500, 600, 700) untuk navigasi, isi artikel bahasa Indonesia, daftar fasilitas, label filter, dan harga paket yang mudah dipindai.

## 5. Identity Motif
- **Geometri Heksagonal & Lengkung Mihrab**: Diambil dari struktur logo `EL IZZ TRAVEL GROUP` yang berbentuk heksagonal kaligrafi serta jendela oktagonal Masjid Nabawi, diterapkan secara tipis dan berjarak sebagai pembatas bagian atau bingkai sudut kartu unggulan.

## 6. Content & Honesty Guardrails
- **Umrah Only**: Dilarang keras menampilkan layanan Haji Reguler, Haji Khusus, Furoda, maupun istilah Haji di seluruh antarmuka, rute, metadata, maupun footer.
- **Zero Em Dash**: Hindari tanda hubung panjang (`—`) dalam seluruh teks antarmuka; gunakan koma, titik, titik dua, atau tanda kurung.
- **Honest Data**: Data resmi hanya diambil dari pamflet workspace; paket simulasi dan slot testimoni wajib diberi label placeholder yang jelas dan jujur.

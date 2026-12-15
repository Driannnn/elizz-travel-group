# EL IZZ TRAVEL GROUP — Website Resmi Biro Perjalanan Umroh

Website resmi **PT. EL IZZ TRAVEL GROUP**, biro perjalanan khusus ibadah Umroh yang berlokasi di Magetan, Jawa Timur. Dibangun dengan Next.js App Router, TypeScript, dan Tailwind CSS v4 dengan halaman statis cepat (*Static Site Generation*) dan integrasi konsultasi langsung ke WhatsApp.

Repository: [`Driannnn/elizz-travel-group`](https://github.com/Driannnn/elizz-travel-group)

---

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Bahasa**: TypeScript 5.7
- **UI & Styling**: React 19, Tailwind CSS v4 (`@tailwindcss/postcss`)
- **Animasi & Ikon**: Framer Motion 12, Lucide React

---

## Prasyarat

Pastikan perangkat Anda sudah terpasang:

- **Node.js** versi `18.18` atau lebih baru (disarankan Node.js 20 LTS / 22 LTS)
- **npm** (terpasang otomatis bersama Node.js)
- **Git**

---

## Step-by-Step Instalasi & Menjalankan Secara Lokal

### Langkah 1 — Clone Repository

```bash
git clone https://github.com/Driannnn/elizz-travel-group.git
cd elizz-travel-group
```

### Langkah 2 — Install Dependencies

```bash
npm install
```

### Langkah 3 — Siapkan Database Supabase & Environment Variable

1. Salin `.env.example` menjadi `.env.local`, lalu isi:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
2. Buka **Supabase Dashboard / SQL Editor**, lalu jalankan isi file [`supabase/schema.sql`](supabase/schema.sql) (membuat tabel `public.packages`, RLS policy, bucket storage `package-images`, serta 2 paket awal).
3. Buka **Supabase Dashboard / Authentication / Users / Add user** untuk membuat akun login admin (aktifkan *Auto Confirm User*).
4. Setelah berjalan, buka `/admin` di browser untuk login dan mengelola paket (Tambah, Edit, Hapus, Upload Pamflet).

### Langkah 4 — Jalankan Server Development

```bash
npm run dev
```

Buka browser dan akses [`http://localhost:3000`](http://localhost:3000). Halaman akan otomatis reload saat kode diubah.

### Langkah 5 — Cek Tipe, Lint, dan Build Production

Sebelum melakukan commit atau deploy, jalankan pengecekan berikut:

```bash
# 1. Cek error TypeScript
npm run typecheck

# 2. Jalankan ESLint
npm run lint

# 3. Build versi production
npm run build

# 4. Jalankan server hasil build secara lokal
npm run start
```

---

## Struktur Direktori

```text
.
├── public/
│   └── images/
│       ├── brand/          # Logo & pamflet resmi (Syawal & Awal Ramadhan)
│       └── photos/         # Dokumentasi foto Makkah, Madinah, & jamaah
├── src/
│   ├── app/
│   │   ├── artikel/[slug]/ # Halaman detail artikel edukasi Umroh
│   │   ├── paket/[slug]/   # Halaman detail paket & pamflet Umroh
│   │   ├── tentang-kami/   # Halaman profil lengkap perusahaan
│   │   ├── globals.css     # Konfigurasi tema & token warna Tailwind v4
│   │   ├── layout.tsx      # Root layout, font, & metadata SEO
│   │   ├── page.tsx        # Halaman utama (landing page)
│   │   ├── robots.ts       # Konfigurasi robots.txt
│   │   └── sitemap.ts      # Sitemap otomatis untuk SEO
│   ├── components/         # Komponen UI per bagian halaman
│   ├── data/
│   │   ├── articles.ts     # Data artikel panduan Umroh
│   │   ├── packages.ts     # Data paket Umroh resmi (Syawal & Awal Ramadhan)
│   │   └── site.ts         # Data navigasi, hero slider, keunggulan, profil, testimoni
│   └── lib/
│       ├── instagram.ts    # Pengambil kiriman galeri resmi Instagram @elizztravelgroup
│       └── whatsapp.ts     # Kontak resmi, rekening BSI, & helper URL WhatsApp
├── next.config.ts
├── package.json
└── tsconfig.json
```

---

## Step-by-Step Memperbarui Konten Website

Seluruh konten website dikelola langsung melalui file data di `src/data/` dan `src/lib/` tanpa memerlukan database eksternal:

1. **Mengubah Kontak, WhatsApp, Alamat, atau Rekening Resmi**
   - Buka [`src/lib/whatsapp.ts`](src/lib/whatsapp.ts).
   - Perbarui objek `COMPANY_INFO` (`whatsappNumber`, `phoneDisplay`, `address`, `bankAccount`, `socials`, dll).
2. **Memperbarui Paket Umroh & Pamflet**
   - Simpan file gambar pamflet baru ke folder `public/images/brand/`.
   - Buka [`src/data/packages.ts`](src/data/packages.ts) dan sesuaikan daftar `UMRAH_PACKAGES` (harga, jadwal, hotel, maskapai, fasilitas, serta path gambar di `image` dan `pamphletImages`).
3. **Memperbarui Galeri**
   - Bagian **Galeri Perjalanan Umroh** otomatis mengambil kiriman terbaru dari Instagram resmi [`@elizztravelgroup`](https://www.instagram.com/elizztravelgroup/) melalui [`src/lib/instagram.ts`](src/lib/instagram.ts) dan [`src/app/api/instagram/route.ts`](src/app/api/instagram/route.ts).
4. **Menambah Artikel Edukasi**
   - Buka [`src/data/articles.ts`](src/data/articles.ts) dan tambahkan objek artikel baru ke `UMRAH_ARTICLES`. Halaman `/artikel/[slug]` akan otomatis terbuat saat build.
5. **Mengubah Urutan Navigasi, Hero Slider, atau Profil Perusahaan**
   - Buka [`src/data/site.ts`](src/data/site.ts).

Setelah selesai mengedit, jalankan `npm run typecheck && npm run build` untuk memastikan tidak ada error atau path gambar yang terputus.

---

## Step-by-Step Update & Push ke GitHub

Setiap kali ada perubahan kode atau konten:

```bash
# 1. Cek file yang berubah
git status

# 2. Tambahkan semua perubahan
git add -A

# 3. Simpan commit dengan pesan yang jelas
git commit -m "chore: update konten website"

# 4. Push ke GitHub
git push origin main
```

---

## Step-by-Step Deployment ke Production

### Opsi A — Deploy ke Vercel (Disarankan)

1. Login ke [vercel.com](https://vercel.com) menggunakan akun GitHub.
2. Klik **Add New... → Project**.
3. Pilih repository **`Driannnn/elizz-travel-group`**.
4. Tambahkan Environment Variables: `NEXT_PUBLIC_SUPABASE_URL` dan `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`.
5. Klik **Deploy**. Setiap `git push` ke branch `main` setelahnya akan otomatis men-deploy versi terbaru.

### Opsi B — Self-Hosting (VPS / Node.js)

1. Clone repository di server lalu jalankan `npm ci`.
2. Jalankan `npm run build`.
3. Jalankan aplikasi dengan `npm run start` (port default `3000`) menggunakan process manager seperti PM2 atau systemd.

---

## Informasi Resmi Perusahaan

- **Perusahaan**: PT. EL IZZ TRAVEL GROUP
- **Alamat Kantor**: Perum Tawanganom Permai Blok L 19 RT 07 RW 06, Magetan, Jawa Timur
- **Narahubung**: Abu Hamzah Izza (`0857 3358 2399`)
- **Rekening Resmi**: BSI (Bank Syariah Indonesia) `7360442197` a.n. `PT EL IZZ TRAVEL GROUP`
- **Media Sosial**: `@elizztravelgroup` (Instagram, Facebook, YouTube)

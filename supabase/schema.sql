-- Jalankan script ini di Supabase Dashboard -> SQL Editor

create table if not exists public.packages (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  category text not null default 'Umroh Reguler',
  is_official_published boolean not null default true,
  status_label text not null default 'PAKET RESMI TERPUBLIKASI',
  duration text not null,
  departure_date text not null,
  quota_note text not null default '',
  hotel_makkah text not null default '',
  hotel_madinah text not null default '',
  airline text not null default '',
  transport text not null default '',
  price_display text not null,
  dp_display text not null default '',
  guide_name text not null default '',
  image text not null default '/images/brand/pamflet-syawal-2027.jpg',
  image_width integer not null default 848,
  image_height integer not null default 1200,
  image_alt text not null default '',
  pamphlet_images jsonb not null default '[]'::jsonb,
  facilities_included jsonb not null default '[]'::jsonb,
  not_included jsonb not null default '[]'::jsonb,
  notes jsonb not null default '[]'::jsonb,
  summary text not null default '',
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Update timestamp otomatis saat edit
create or replace function public.set_packages_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_packages_updated_at on public.packages;
create trigger trg_packages_updated_at
  before update on public.packages
  for each row
  execute function public.set_packages_updated_at();

-- Hak akses tabel (diperlukan agar role anon & authenticated bisa membaca/mengelola tabel)
grant usage on schema public to anon, authenticated;
grant select on table public.packages to anon;
grant select, insert, update, delete on table public.packages to authenticated;

-- Row Level Security: publik hanya bisa baca, admin login (authenticated) bisa CRUD
alter table public.packages enable row level security;

drop policy if exists "Public read packages" on public.packages;
create policy "Public read packages"
  on public.packages
  for select
  to anon, authenticated
  using (true);

drop policy if exists "Authenticated insert packages" on public.packages;
create policy "Authenticated insert packages"
  on public.packages
  for insert
  to authenticated
  with check (true);

drop policy if exists "Authenticated update packages" on public.packages;
create policy "Authenticated update packages"
  on public.packages
  for update
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Authenticated delete packages" on public.packages;
create policy "Authenticated delete packages"
  on public.packages
  for delete
  to authenticated
  using (true);

-- Storage bucket untuk upload pamflet dari halaman admin
insert into storage.buckets (id, name, public)
values ('package-images', 'package-images', true)
on conflict (id) do nothing;

drop policy if exists "Public read package images" on storage.objects;
create policy "Public read package images"
  on storage.objects
  for select
  to anon, authenticated
  using (bucket_id = 'package-images');

drop policy if exists "Authenticated upload package images" on storage.objects;
create policy "Authenticated upload package images"
  on storage.objects
  for insert
  to authenticated
  with check (bucket_id = 'package-images');

drop policy if exists "Authenticated update package images" on storage.objects;
create policy "Authenticated update package images"
  on storage.objects
  for update
  to authenticated
  using (bucket_id = 'package-images')
  with check (bucket_id = 'package-images');

drop policy if exists "Authenticated delete package images" on storage.objects;
create policy "Authenticated delete package images"
  on storage.objects
  for delete
  to authenticated
  using (bucket_id = 'package-images');

-- Seed 2 paket resmi awal
insert into public.packages (
  slug,
  name,
  category,
  is_official_published,
  status_label,
  duration,
  departure_date,
  quota_note,
  hotel_makkah,
  hotel_madinah,
  airline,
  transport,
  price_display,
  dp_display,
  guide_name,
  image,
  image_width,
  image_height,
  image_alt,
  pamphlet_images,
  facilities_included,
  not_included,
  notes,
  summary,
  sort_order
) values
(
  'umroh-syawwal-2027',
  'Umroh Syawwal 2027 (Sesuai Sunnah)',
  'Umroh Reguler',
  true,
  'PAKET RESMI TERPUBLIKASI',
  '10 Hari',
  'Syawwal 2027 (Jadwal Resmi Terbuka)',
  'Kuota terbatas untuk 35 jamaah',
  'Maater Al Jiwar / Setaraf',
  'Jauhar Arrosyid / Setaraf',
  'IndiGo (Transit Mumbai)',
  'Bus Armada Terbaru (Full Trip)',
  'Rp 24.500.000',
  'DP mulai Rp 6.000.000',
  'Ustadz Abu Soleh Muslih (Pengurus Ponpes Tahfidzul Qur''an Ibnu Abbas, Morang Madiun)',
  '/images/brand/pamflet-syawal-2027.jpg',
  848,
  1200,
  'Pamflet Resmi Umroh Syawwal 2027 PT. EL IZZ TRAVEL GROUP',
  '[
    {"src": "/images/brand/pamflet-syawal-2027.jpg", "alt": "Pamflet Resmi Umroh Syawwal 2027 PT. EL IZZ TRAVEL GROUP", "label": "Pamflet Program"},
    {"src": "/images/brand/pamflet-fasilitas-syawal-2027.jpg", "alt": "Pamflet Rincian Fasilitas Umroh Syawwal 2027 PT. EL IZZ TRAVEL GROUP", "label": "Pamflet Fasilitas"}
  ]'::jsonb,
  '[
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
    "Rompi jamaah"
  ]'::jsonb,
  '[
    "Pembuatan atau perpanjangan paspor",
    "Vaksinasi kesehatan sesuai ketentuan berlaku",
    "Biaya perjalanan dari daerah asal ke Jakarta atau sebaliknya"
  ]'::jsonb,
  '[
    "Untuk Tasrih Roudhoh, jamaah mendaftar secara mandiri yang in syaa Allah akan dibantu langsung oleh pihak travel.",
    "Pelunasan pembayaran dilakukan paling lambat 40 hari sebelum keberangkatan.",
    "Transaksi hanya sah melalui rekening resmi PT EL IZZ TRAVEL GROUP: BSI 7360442197.",
    "Harga dapat berubah sewaktu-waktu sesuai kondisi dan regulasi yang berlaku."
  ]'::jsonb,
  'Program Umroh Syawwal 2027 berdurasi 10 hari dengan bimbingan ibadah sesuai Al-Qur''an dan As-Sunnah, fasilitas lengkap 19 poin termasuk perlengkapan jamaah dan akomodasi hotel.',
  1
),
(
  'umroh-awal-ramadhan-2027',
  'Umroh Awal Ramadhan 2027 / 1448H',
  'Umroh Ramadhan',
  true,
  'PAKET RESMI TERPUBLIKASI',
  '12 Hari',
  'Awal Ramadhan 2027 / 1448H (Starting Jakarta | Landing Jeddah)',
  'Kuota terbatas untuk 35 orang',
  'Tara Adzahabi (Jarak ± 450 m)',
  'Jauhar Arrosyid (Jarak ± 150 m)',
  'Garuda Indonesia / Saudia Airlines (No Transit)',
  'Bus New Armada (Full Trip)',
  'Rp 33.700.000',
  'Kontak resmi: Adhitya Wahyu (0813 5798 3009)',
  'Tour Guide & Mutowwif Resmi EL IZZ TRAVEL GROUP',
  '/images/brand/pamflet-awalramadhan-2027.jpeg',
  848,
  1200,
  'Pamflet Resmi Umroh Awal Ramadhan 2027 / 1448H PT. EL IZZ TRAVEL GROUP',
  '[
    {"src": "/images/brand/pamflet-awalramadhan-2027.jpeg", "alt": "Pamflet Resmi Umroh Awal Ramadhan 2027 / 1448H PT. EL IZZ TRAVEL GROUP", "label": "Pamflet Program"},
    {"src": "/images/brand/fasilitas-pamflet-awalramadhan-2027.jpeg", "alt": "Pamflet Fasilitas Umroh Awal Ramadhan 2027 / 1448H PT. EL IZZ TRAVEL GROUP", "label": "Pamflet Fasilitas"}
  ]'::jsonb,
  '[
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
    "Transportasi hotel-bandara Soetta PP",
    "Seragam batik",
    "Koper + cover paspor",
    "Name tag jamaah",
    "Rompi jamaah",
    "Bebas tip full trip"
  ]'::jsonb,
  '[
    "Paspor",
    "Vaksinasi",
    "Biaya dari daerah ke Jakarta atau sebaliknya"
  ]'::jsonb,
  '[
    "Untuk Tasrih Roudhoh, jama''ah mendaftar secara mandiri yang in syaa Alloh akan dibantu langsung oleh pihak travel.",
    "Pelunasan pembayaran dilakukan paling lambat 40 hari sebelum keberangkatan.",
    "Transaksi hanya sah melalui rekening resmi PT EL IZZ TRAVEL GROUP: BSI 7360442197.",
    "Harga dapat berubah sewaktu-waktu sesuai kondisi dan regulasi serta menyesuaikan dengan perubahan kurs dolar dan riyal terhadap rupiah."
  ]'::jsonb,
  'Program Umroh Awal Ramadhan 2027 / 1448H berdurasi 12 hari dengan penerbangan langsung (no transit) Garuda Indonesia / Saudia Airlines, akomodasi hotel dekat masjid, serta gratis mengunjungi Museum As Safiyyah dan Pasar Kakiyyah.',
  2
)
on conflict (slug) do nothing;

import Link from "next/link";

export default function NotFoundPage() {
  return (
    <section className="mx-auto flex min-h-[60vh] max-w-3xl flex-col items-center justify-center px-4 py-20 text-center">
      <p className="text-xs font-bold tracking-widest text-gold-ink uppercase">Halaman 404</p>
      <h1 className="mt-2 font-display text-4xl font-bold text-emerald-deep sm:text-5xl">
        Halaman Tidak Ditemukan
      </h1>
      <p className="mt-3 max-w-md text-sm text-ink-dark/80 sm:text-base">
        Maaf, halaman informasi Umroh yang Anda tuju belum tersedia atau alamat tautannya telah
        berubah.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center rounded-lg bg-emerald-deep px-6 py-2.5 text-sm font-semibold text-white hover:bg-emerald-forest"
        >
          Kembali ke Beranda
        </Link>
        <Link
          href="/#paket-umroh"
          className="inline-flex min-h-[44px] items-center rounded-lg border border-emerald-deep/30 px-6 py-2.5 text-sm font-semibold text-emerald-deep hover:bg-emerald-soft/40"
        >
          Lihat Paket Umroh
        </Link>
      </div>
    </section>
  );
}

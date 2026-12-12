"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Plus,
  Pencil,
  Trash2,
  ExternalLink,
  LogOut,
  RefreshCw,
  Upload,
  CheckCircle2,
  AlertCircle,
  Lock,
} from "lucide-react";
import type { PackageCategory } from "@/data/packages";
import {
  createPackageInDb,
  deletePackageInDb,
  fetchPackagesResult,
  seedInitialPackagesInDb,
  updatePackageInDb,
  type UmrahPackageRecord,
} from "@/lib/packages-repo";
import {
  SupabaseHttpError,
  refreshAuthSession,
  setRuntimeSupabaseConfig,
  signInWithPassword,
  uploadPackageImage,
  type SupabaseSession,
} from "@/lib/supabase";

const SESSION_KEY = "elizz_admin_session";
const CATEGORY_OPTIONS: PackageCategory[] = [
  "Umroh Reguler",
  "Umroh Ramadhan",
  "Umroh Plus",
  "Umroh VIP",
];

interface PackageFormState {
  name: string;
  slug: string;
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
  facilityPamphlet: string;
  summary: string;
  facilitiesText: string;
  notIncludedText: string;
  notesText: string;
  sortOrder: number;
}

function toSlug(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function splitLines(text: string): string[] {
  return text
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
}

function createEmptyForm(nextOrder: number): PackageFormState {
  return {
    name: "",
    slug: "",
    category: "Umroh Reguler",
    isOfficialPublished: true,
    statusLabel: "PAKET RESMI TERPUBLIKASI",
    duration: "",
    departureDate: "",
    quotaNote: "",
    hotelMakkah: "",
    hotelMadinah: "",
    airline: "",
    transport: "Bus Armada Terbaru (Full Trip)",
    priceDisplay: "",
    dpDisplay: "",
    guideName: "Pembimbing Ibadah Resmi EL IZZ TRAVEL GROUP",
    image: "/images/brand/pamflet-syawal-2027.jpg",
    facilityPamphlet: "",
    summary: "",
    facilitiesText: "Visa Umroh\nTiket pesawat PP\nTour Guide\nMutowwif\nAir Zam-zam",
    notIncludedText: "Paspor\nVaksinasi\nBiaya dari daerah ke Jakarta atau sebaliknya",
    notesText:
      "Pelunasan pembayaran dilakukan paling lambat 40 hari sebelum keberangkatan.\nTransaksi hanya sah melalui rekening resmi PT EL IZZ TRAVEL GROUP: BSI 7360442197.",
    sortOrder: nextOrder,
  };
}

function recordToForm(pkg: UmrahPackageRecord): PackageFormState {
  const facilityPamphlet =
    pkg.pamphletImages && pkg.pamphletImages.length > 1 ? pkg.pamphletImages[1].src : "";

  return {
    name: pkg.name,
    slug: pkg.slug,
    category: pkg.category,
    isOfficialPublished: pkg.isOfficialPublished,
    statusLabel: pkg.statusLabel,
    duration: pkg.duration,
    departureDate: pkg.departureDate,
    quotaNote: pkg.quotaNote,
    hotelMakkah: pkg.hotelMakkah,
    hotelMadinah: pkg.hotelMadinah,
    airline: pkg.airline,
    transport: pkg.transport,
    priceDisplay: pkg.priceDisplay,
    dpDisplay: pkg.dpDisplay,
    guideName: pkg.guideName,
    image: pkg.image,
    facilityPamphlet,
    summary: pkg.summary,
    facilitiesText: pkg.facilitiesIncluded.join("\n"),
    notIncludedText: pkg.notIncluded.join("\n"),
    notesText: pkg.notes.join("\n"),
    sortOrder: pkg.sortOrder,
  };
}

function formToPayload(form: PackageFormState): Omit<UmrahPackageRecord, "id" | "updatedAt"> {
  const cleanImage = form.image.trim() || "/images/brand/pamflet-syawal-2027.jpg";
  const cleanFacilityPamphlet = form.facilityPamphlet.trim();
  const pamphletImages = [
    {
      src: cleanImage,
      alt: `Pamflet Resmi ${form.name.trim()} PT. EL IZZ TRAVEL GROUP`,
      label: "Pamflet Program",
    },
    ...(cleanFacilityPamphlet
      ? [
          {
            src: cleanFacilityPamphlet,
            alt: `Pamflet Fasilitas ${form.name.trim()} PT. EL IZZ TRAVEL GROUP`,
            label: "Pamflet Fasilitas",
          },
        ]
      : []),
  ];

  return {
    slug: toSlug(form.slug || form.name),
    name: form.name.trim(),
    category: form.category,
    isOfficialPublished: form.isOfficialPublished,
    statusLabel: form.statusLabel.trim() || "PAKET RESMI TERPUBLIKASI",
    duration: form.duration.trim(),
    departureDate: form.departureDate.trim(),
    quotaNote: form.quotaNote.trim(),
    hotelMakkah: form.hotelMakkah.trim(),
    hotelMadinah: form.hotelMadinah.trim(),
    airline: form.airline.trim(),
    transport: form.transport.trim(),
    priceDisplay: form.priceDisplay.trim(),
    dpDisplay: form.dpDisplay.trim(),
    guideName: form.guideName.trim(),
    image: cleanImage,
    imageWidth: 848,
    imageHeight: 1200,
    imageAlt: `Pamflet Resmi ${form.name.trim()} PT. EL IZZ TRAVEL GROUP`,
    pamphletImages,
    facilitiesIncluded: splitLines(form.facilitiesText),
    notIncluded: splitLines(form.notIncludedText),
    notes: splitLines(form.notesText),
    summary: form.summary.trim(),
    sortOrder: Number.isFinite(form.sortOrder) ? form.sortOrder : 0,
  };
}

interface AdminPackagesClientProps {
  initialPackages: UmrahPackageRecord[];
  initialSource: "supabase" | "fallback";
  initialErrorCode?: string;
  initialErrorMessage?: string;
  runtimeSupabaseConfig?: { url: string; key: string } | null;
}

export function AdminPackagesClient({
  initialPackages,
  initialSource,
  initialErrorCode,
  initialErrorMessage,
  runtimeSupabaseConfig = null,
}: AdminPackagesClientProps) {
  setRuntimeSupabaseConfig(runtimeSupabaseConfig);
  const router = useRouter();

  const [session, setSession] = useState<SupabaseSession | null>(null);
  const [authChecked, setAuthChecked] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState("");

  const [packages, setPackages] = useState<UmrahPackageRecord[]>(initialPackages);
  const [dbSource, setDbSource] = useState<"supabase" | "fallback">(initialSource);
  const [dbErrorCode, setDbErrorCode] = useState(initialErrorCode);
  const [dbErrorMessage, setDbErrorMessage] = useState(initialErrorMessage);
  const [listLoading, setListLoading] = useState(false);

  const [editorMode, setEditorMode] = useState<"closed" | "create" | "edit">("closed");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [slugLocked, setSlugLocked] = useState(false);
  const [form, setForm] = useState<PackageFormState>(() => createEmptyForm(1));
  const [saving, setSaving] = useState(false);
  const [uploadingField, setUploadingField] = useState<"image" | "facilityPamphlet" | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ type: "success" | "error"; text: string } | null>(
    null
  );

  useEffect(() => {
    try {
      const raw = localStorage.getItem(SESSION_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as SupabaseSession;
        if (parsed?.access_token) {
          setSession(parsed);
        }
      }
    } catch {
      localStorage.removeItem(SESSION_KEY);
    } finally {
      setAuthChecked(true);
    }
  }, []);

  async function getValidToken(): Promise<string> {
    if (!session) throw new Error("Sesi admin tidak ditemukan.");
    const nowSec = Math.floor(Date.now() / 1000);
    if (session.expires_at > nowSec + 60) {
      return session.access_token;
    }
    try {
      const refreshed = await refreshAuthSession(session.refresh_token);
      setSession(refreshed);
      localStorage.setItem(SESSION_KEY, JSON.stringify(refreshed));
      return refreshed.access_token;
    } catch {
      localStorage.removeItem(SESSION_KEY);
      setSession(null);
      throw new Error("Sesi admin berakhir. Silakan login kembali.");
    }
  }

  async function reloadPackages() {
    setListLoading(true);
    try {
      const res = await fetchPackagesResult();
      setPackages(res.packages);
      setDbSource(res.source);
      setDbErrorCode(res.errorCode);
      setDbErrorMessage(res.errorMessage);
      router.refresh();
    } finally {
      setListLoading(false);
    }
  }

  async function handleLogin(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setAuthError("");
    setAuthLoading(true);
    try {
      const nextSession = await signInWithPassword(email.trim(), password);
      setSession(nextSession);
      localStorage.setItem(SESSION_KEY, JSON.stringify(nextSession));
      setPassword("");
    } catch (err) {
      const msg =
        err instanceof SupabaseHttpError
          ? err.message
          : "Login gagal. Periksa email dan kata sandi admin.";
      setAuthError(msg);
    } finally {
      setAuthLoading(false);
    }
  }

  function handleLogout() {
    setSession(null);
    localStorage.removeItem(SESSION_KEY);
    setEditorMode("closed");
    setFeedback(null);
  }

  function openCreate() {
    const nextOrder =
      packages.reduce((max, pkg) => Math.max(max, pkg.sortOrder || 0), 0) + 1;
    setForm(createEmptyForm(nextOrder));
    setEditingId(null);
    setSlugLocked(false);
    setEditorMode("create");
    setFeedback(null);
  }

  function openEdit(pkg: UmrahPackageRecord) {
    setForm(recordToForm(pkg));
    setEditingId(pkg.id ?? null);
    setSlugLocked(true);
    setEditorMode("edit");
    setFeedback(null);
  }

  async function handleUpload(field: "image" | "facilityPamphlet", file: File | undefined) {
    if (!file) return;
    setUploadingField(field);
    setFeedback(null);
    try {
      const token = await getValidToken();
      const publicUrl = await uploadPackageImage(file, token);
      setForm((prev) => ({ ...prev, [field]: publicUrl }));
      setFeedback({
        type: "success",
        text: "Gambar pamflet berhasil diunggah ke Supabase Storage.",
      });
    } catch (err) {
      setFeedback({
        type: "error",
        text:
          err instanceof Error
            ? `Gagal mengunggah gambar: ${err.message}`
            : "Gagal mengunggah gambar.",
      });
    } finally {
      setUploadingField(null);
    }
  }

  async function handleSave(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setFeedback(null);

    if (dbSource !== "supabase") {
      setFeedback({
        type: "error",
        text: "Tabel packages belum tersedia di Supabase. Jalankan supabase/schema.sql terlebih dahulu.",
      });
      return;
    }

    const payload = formToPayload(form);
    if (!payload.name || !payload.slug || !payload.priceDisplay || !payload.duration) {
      setFeedback({
        type: "error",
        text: "Nama paket, slug, durasi, dan harga wajib diisi.",
      });
      return;
    }

    setSaving(true);
    try {
      const token = await getValidToken();
      if (editorMode === "edit" && editingId) {
        await updatePackageInDb(editingId, payload, token);
        setFeedback({ type: "success", text: `Paket "${payload.name}" berhasil diperbarui.` });
      } else {
        await createPackageInDb(payload, token);
        setFeedback({ type: "success", text: `Paket "${payload.name}" berhasil ditambahkan.` });
      }
      setEditorMode("closed");
      setEditingId(null);
      await reloadPackages();
    } catch (err) {
      setFeedback({
        type: "error",
        text: err instanceof Error ? err.message : "Gagal menyimpan paket ke Supabase.",
      });
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(pkg: UmrahPackageRecord) {
    if (!pkg.id) {
      setFeedback({
        type: "error",
        text: "Data fallback tidak bisa dihapus sebelum tabel Supabase aktif.",
      });
      return;
    }
    setFeedback(null);
    try {
      const token = await getValidToken();
      await deletePackageInDb(pkg.id, token);
      setConfirmDeleteId(null);
      if (editingId === pkg.id) {
        setEditorMode("closed");
        setEditingId(null);
      }
      setFeedback({ type: "success", text: `Paket "${pkg.name}" berhasil dihapus.` });
      await reloadPackages();
    } catch (err) {
      setFeedback({
        type: "error",
        text: err instanceof Error ? err.message : "Gagal menghapus paket.",
      });
    }
  }

  async function handleSeedInitial() {
    setFeedback(null);
    setListLoading(true);
    try {
      const token = await getValidToken();
      await seedInitialPackagesInDb(token);
      setFeedback({
        type: "success",
        text: "2 paket awal (Syawal 2027 & Awal Ramadhan 2027) berhasil dimasukkan ke Supabase.",
      });
      await reloadPackages();
    } catch (err) {
      setFeedback({
        type: "error",
        text: err instanceof Error ? err.message : "Gagal mengisi data awal.",
      });
      setListLoading(false);
    }
  }

  return (
    <div className="min-h-[75vh] bg-surface-offwhite py-10 sm:py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Top Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-emerald-deep/15 pb-6 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-bold tracking-widest text-gold-ink uppercase">
              Panel Pengelola Paket
            </p>
            <h1 className="mt-1 font-display text-3xl font-bold text-emerald-deep sm:text-4xl">
              Kelola Paket Umroh
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href="/#paket-umroh"
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-emerald-deep/25 bg-white px-4 py-2 text-sm font-semibold text-emerald-deep hover:bg-emerald-soft/40"
            >
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              <span>Lihat Website</span>
            </Link>
            {session && (
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-red-200 bg-white px-4 py-2 text-sm font-semibold text-red-700 hover:bg-red-50"
              >
                <LogOut className="h-4 w-4" aria-hidden="true" />
                <span>Keluar</span>
              </button>
            )}
          </div>
        </div>

        {/* Database Setup Notice when config/table is missing */}
        {dbSource === "fallback" && (
          <div className="mt-6 rounded-xl border border-gold-accent/60 bg-white p-5">
            <div className="flex items-start gap-3">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-gold-ink" aria-hidden="true" />
              <div className="text-sm leading-relaxed text-ink-dark/90">
                {dbErrorCode === "MISSING_CONFIG" ? (
                  <>
                    <p className="font-bold text-emerald-deep">
                      Environment Variable Supabase belum terbaca pada deployment ini (MISSING_CONFIG)
                    </p>
                    <p className="mt-1">
                      Pastikan{" "}
                      <code className="rounded bg-surface-offwhite px-1.5 py-0.5">
                        NEXT_PUBLIC_SUPABASE_URL
                      </code>{" "}
                      dan{" "}
                      <code className="rounded bg-surface-offwhite px-1.5 py-0.5">
                        NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
                      </code>{" "}
                      (atau{" "}
                      <code className="rounded bg-surface-offwhite px-1.5 py-0.5">
                        NEXT_PUBLIC_SUPABASE_ANON_KEY
                      </code>
                      ) dicentang untuk <strong>Production</strong> di{" "}
                      <strong>Vercel Settings / Environment Variables</strong>, lalu lakukan{" "}
                      <strong>Redeploy</strong> agar build terbaru membacanya.
                    </p>
                  </>
                ) : (
                  <>
                    <p className="font-bold text-emerald-deep">
                      Tabel `public.packages` belum siap di Supabase ({dbErrorCode || "FALLBACK"})
                    </p>
                    <p className="mt-1">
                      Website masih menampilkan data cadangan lokal. Agar CRUD tersimpan ke database,
                      buka <strong>Supabase Dashboard / SQL Editor</strong> lalu jalankan seluruh
                      isi file{" "}
                      <code className="rounded bg-surface-offwhite px-1.5 py-0.5">
                        supabase/schema.sql
                      </code>
                      .
                    </p>
                  </>
                )}
                {dbErrorMessage && (
                  <p className="mt-1 text-xs text-ink-dark/65">Detail: {dbErrorMessage}</p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Auth Gate */}
        {!authChecked ? (
          <div className="mt-8 rounded-xl border border-emerald-deep/15 bg-white p-8 text-sm text-ink-dark/75">
            Memeriksa sesi admin...
          </div>
        ) : !session ? (
          <div className="mx-auto mt-10 max-w-md rounded-2xl border border-emerald-deep/15 bg-white p-6 shadow-sm sm:p-8">
            <div className="flex items-center gap-2.5 text-emerald-deep">
              <Lock className="h-5 w-5" aria-hidden="true" />
              <h2 className="font-display text-2xl font-bold">Masuk Admin Paket</h2>
            </div>
            <p className="mt-2 text-sm text-ink-dark/80">
              Masuk dengan akun Supabase Auth untuk menambah, mengubah, atau menghapus paket Umroh.
            </p>

            {authError && (
              <div
                role="alert"
                className="mt-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800"
              >
                {authError}
              </div>
            )}

            <form onSubmit={handleLogin} className="mt-5 space-y-4">
              <div>
                <label htmlFor="admin-email" className="block text-sm font-semibold text-ink-dark">
                  Email Admin
                </label>
                <input
                  id="admin-email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@domain.com"
                  className="mt-1.5 min-h-[44px] w-full rounded-lg border border-emerald-deep/25 bg-surface-offwhite px-3.5 py-2 text-sm text-ink-dark"
                />
              </div>
              <div>
                <label
                  htmlFor="admin-password"
                  className="block text-sm font-semibold text-ink-dark"
                >
                  Kata Sandi
                </label>
                <input
                  id="admin-password"
                  type="password"
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Masukkan kata sandi"
                  className="mt-1.5 min-h-[44px] w-full rounded-lg border border-emerald-deep/25 bg-surface-offwhite px-3.5 py-2 text-sm text-ink-dark"
                />
              </div>
              <button
                type="submit"
                disabled={authLoading}
                className="inline-flex min-h-[46px] w-full items-center justify-center rounded-lg bg-emerald-deep px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-forest disabled:opacity-60"
              >
                {authLoading ? "Memverifikasi..." : "Masuk"}
              </button>
            </form>

            <p className="mt-4 text-xs leading-relaxed text-ink-dark/70">
              Belum punya akun? Buat user baru di{" "}
              <strong>Supabase Dashboard / Authentication / Users / Add user</strong>{" "}
              (aktifkan Auto Confirm User).
            </p>
          </div>
        ) : (
          <div className="mt-6 space-y-6">
            {/* Action Bar */}
            <div className="flex flex-col justify-between gap-3 rounded-xl border border-emerald-deep/15 bg-white p-4 sm:flex-row sm:items-center">
              <div className="text-sm text-ink-dark/80">
                <span className="font-semibold text-emerald-deep">{session.user.email}</span>
                <span className="mx-2 text-ink-dark/30">|</span>
                <span>
                  {dbSource === "supabase"
                    ? `Supabase aktif (${packages.length} paket)`
                    : "Mode cadangan lokal (belum tersimpan ke Supabase)"}
                </span>
              </div>

              <div className="flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={reloadPackages}
                  disabled={listLoading}
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-emerald-deep/25 bg-surface-offwhite px-3.5 py-2 text-sm font-semibold text-emerald-deep hover:bg-emerald-soft/40 disabled:opacity-60"
                >
                  <RefreshCw
                    className={`h-4 w-4 ${listLoading ? "animate-spin" : ""}`}
                    aria-hidden="true"
                  />
                  <span>Muat Ulang</span>
                </button>
                <button
                  type="button"
                  onClick={openCreate}
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg bg-emerald-deep px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-forest"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  <span>Tambah Paket</span>
                </button>
              </div>
            </div>

            {/* Feedback Banner */}
            {feedback && (
              <div
                role="status"
                className={`flex items-start gap-2.5 rounded-xl border p-4 text-sm ${
                  feedback.type === "success"
                    ? "border-emerald-primary/30 bg-emerald-soft/40 text-emerald-deep"
                    : "border-red-200 bg-red-50 text-red-800"
                }`}
              >
                {feedback.type === "success" ? (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                ) : (
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                )}
                <span>{feedback.text}</span>
              </div>
            )}

            {/* Create / Edit Form */}
            {editorMode !== "closed" && (
              <form
                onSubmit={handleSave}
                className="rounded-2xl border border-emerald-deep/20 bg-white p-6 shadow-sm"
              >
                <div className="flex items-center justify-between border-b border-emerald-deep/10 pb-4">
                  <h2 className="font-display text-2xl font-bold text-emerald-deep">
                    {editorMode === "edit" ? `Edit Paket: ${form.name}` : "Tambah Paket Umroh Baru"}
                  </h2>
                  <button
                    type="button"
                    onClick={() => setEditorMode("closed")}
                    className="rounded-lg px-3 py-1.5 text-sm font-semibold text-ink-dark/70 hover:bg-surface-offwhite"
                  >
                    Tutup
                  </button>
                </div>

                <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div>
                    <label htmlFor="pkg-name" className="block text-sm font-semibold text-ink-dark">
                      Nama Paket *
                    </label>
                    <input
                      id="pkg-name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => {
                        const val = e.target.value;
                        setForm((prev) => ({
                          ...prev,
                          name: val,
                          slug: slugLocked ? prev.slug : toSlug(val),
                        }));
                      }}
                      placeholder="Contoh: Umroh Syawwal 2027"
                      className="mt-1.5 min-h-[44px] w-full rounded-lg border border-emerald-deep/25 bg-surface-offwhite px-3.5 py-2 text-sm"
                    />
                  </div>

                  <div>
                    <label htmlFor="pkg-slug" className="block text-sm font-semibold text-ink-dark">
                      Slug URL *
                    </label>
                    <input
                      id="pkg-slug"
                      type="text"
                      required
                      value={form.slug}
                      onChange={(e) => {
                        setSlugLocked(true);
                        setForm((prev) => ({ ...prev, slug: toSlug(e.target.value) }));
                      }}
                      placeholder="contoh-umroh-syawwal-2027"
                      className="mt-1.5 min-h-[44px] w-full rounded-lg border border-emerald-deep/25 bg-surface-offwhite px-3.5 py-2 text-sm"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="pkg-category"
                      className="block text-sm font-semibold text-ink-dark"
                    >
                      Kategori
                    </label>
                    <select
                      id="pkg-category"
                      value={form.category}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, category: e.target.value as PackageCategory }))
                      }
                      className="mt-1.5 min-h-[44px] w-full rounded-lg border border-emerald-deep/25 bg-surface-offwhite px-3.5 py-2 text-sm"
                    >
                      {CATEGORY_OPTIONS.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label
                        htmlFor="pkg-status"
                        className="block text-sm font-semibold text-ink-dark"
                      >
                        Label Status
                      </label>
                      <input
                        id="pkg-status"
                        type="text"
                        value={form.statusLabel}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, statusLabel: e.target.value }))
                        }
                        className="mt-1.5 min-h-[44px] w-full rounded-lg border border-emerald-deep/25 bg-surface-offwhite px-3.5 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="pkg-order"
                        className="block text-sm font-semibold text-ink-dark"
                      >
                        Urutan Tampil
                      </label>
                      <input
                        id="pkg-order"
                        type="number"
                        value={form.sortOrder}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            sortOrder: Number.parseInt(e.target.value || "0", 10),
                          }))
                        }
                        className="mt-1.5 min-h-[44px] w-full rounded-lg border border-emerald-deep/25 bg-surface-offwhite px-3.5 py-2 text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="pkg-price"
                      className="block text-sm font-semibold text-ink-dark"
                    >
                      Harga Tampil *
                    </label>
                    <input
                      id="pkg-price"
                      type="text"
                      required
                      value={form.priceDisplay}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, priceDisplay: e.target.value }))
                      }
                      placeholder="Contoh: Rp 24.500.000"
                      className="mt-1.5 min-h-[44px] w-full rounded-lg border border-emerald-deep/25 bg-surface-offwhite px-3.5 py-2 text-sm"
                    />
                  </div>

                  <div>
                    <label htmlFor="pkg-dp" className="block text-sm font-semibold text-ink-dark">
                      Info DP / Kontak
                    </label>
                    <input
                      id="pkg-dp"
                      type="text"
                      value={form.dpDisplay}
                      onChange={(e) => setForm((prev) => ({ ...prev, dpDisplay: e.target.value }))}
                      placeholder="Contoh: DP mulai Rp 6.000.000"
                      className="mt-1.5 min-h-[44px] w-full rounded-lg border border-emerald-deep/25 bg-surface-offwhite px-3.5 py-2 text-sm"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="pkg-duration"
                      className="block text-sm font-semibold text-ink-dark"
                    >
                      Durasi *
                    </label>
                    <input
                      id="pkg-duration"
                      type="text"
                      required
                      value={form.duration}
                      onChange={(e) => setForm((prev) => ({ ...prev, duration: e.target.value }))}
                      placeholder="Contoh: 10 Hari"
                      className="mt-1.5 min-h-[44px] w-full rounded-lg border border-emerald-deep/25 bg-surface-offwhite px-3.5 py-2 text-sm"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="pkg-departure"
                      className="block text-sm font-semibold text-ink-dark"
                    >
                      Jadwal Keberangkatan *
                    </label>
                    <input
                      id="pkg-departure"
                      type="text"
                      required
                      value={form.departureDate}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, departureDate: e.target.value }))
                      }
                      placeholder="Contoh: Syawwal 2027"
                      className="mt-1.5 min-h-[44px] w-full rounded-lg border border-emerald-deep/25 bg-surface-offwhite px-3.5 py-2 text-sm"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="pkg-quota"
                      className="block text-sm font-semibold text-ink-dark"
                    >
                      Catatan Kuota
                    </label>
                    <input
                      id="pkg-quota"
                      type="text"
                      value={form.quotaNote}
                      onChange={(e) => setForm((prev) => ({ ...prev, quotaNote: e.target.value }))}
                      placeholder="Contoh: Kuota terbatas untuk 35 jamaah"
                      className="mt-1.5 min-h-[44px] w-full rounded-lg border border-emerald-deep/25 bg-surface-offwhite px-3.5 py-2 text-sm"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="pkg-airline"
                      className="block text-sm font-semibold text-ink-dark"
                    >
                      Maskapai Penerbangan
                    </label>
                    <input
                      id="pkg-airline"
                      type="text"
                      value={form.airline}
                      onChange={(e) => setForm((prev) => ({ ...prev, airline: e.target.value }))}
                      placeholder="Contoh: Garuda Indonesia / Saudia Airlines"
                      className="mt-1.5 min-h-[44px] w-full rounded-lg border border-emerald-deep/25 bg-surface-offwhite px-3.5 py-2 text-sm"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="pkg-hotel-makkah"
                      className="block text-sm font-semibold text-ink-dark"
                    >
                      Hotel Makkah
                    </label>
                    <input
                      id="pkg-hotel-makkah"
                      type="text"
                      value={form.hotelMakkah}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, hotelMakkah: e.target.value }))
                      }
                      className="mt-1.5 min-h-[44px] w-full rounded-lg border border-emerald-deep/25 bg-surface-offwhite px-3.5 py-2 text-sm"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="pkg-hotel-madinah"
                      className="block text-sm font-semibold text-ink-dark"
                    >
                      Hotel Madinah
                    </label>
                    <input
                      id="pkg-hotel-madinah"
                      type="text"
                      value={form.hotelMadinah}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, hotelMadinah: e.target.value }))
                      }
                      className="mt-1.5 min-h-[44px] w-full rounded-lg border border-emerald-deep/25 bg-surface-offwhite px-3.5 py-2 text-sm"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="pkg-transport"
                      className="block text-sm font-semibold text-ink-dark"
                    >
                      Transportasi Darat
                    </label>
                    <input
                      id="pkg-transport"
                      type="text"
                      value={form.transport}
                      onChange={(e) => setForm((prev) => ({ ...prev, transport: e.target.value }))}
                      className="mt-1.5 min-h-[44px] w-full rounded-lg border border-emerald-deep/25 bg-surface-offwhite px-3.5 py-2 text-sm"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="pkg-guide"
                      className="block text-sm font-semibold text-ink-dark"
                    >
                      Pembimbing Ibadah
                    </label>
                    <input
                      id="pkg-guide"
                      type="text"
                      value={form.guideName}
                      onChange={(e) => setForm((prev) => ({ ...prev, guideName: e.target.value }))}
                      className="mt-1.5 min-h-[44px] w-full rounded-lg border border-emerald-deep/25 bg-surface-offwhite px-3.5 py-2 text-sm"
                    />
                  </div>

                  {/* Pamphlet Program URL + Upload */}
                  <div>
                    <label
                      htmlFor="pkg-image"
                      className="block text-sm font-semibold text-ink-dark"
                    >
                      Pamflet Program (Path / URL)
                    </label>
                    <div className="mt-1.5 flex gap-2">
                      <input
                        id="pkg-image"
                        type="text"
                        value={form.image}
                        onChange={(e) => setForm((prev) => ({ ...prev, image: e.target.value }))}
                        placeholder="/images/brand/pamflet-syawal-2027.jpg"
                        className="min-h-[44px] flex-1 rounded-lg border border-emerald-deep/25 bg-surface-offwhite px-3.5 py-2 text-sm"
                      />
                      <label className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-lg border border-emerald-deep/25 bg-white px-3 py-2 text-xs font-semibold text-emerald-deep hover:bg-emerald-soft/40">
                        <Upload className="h-4 w-4" aria-hidden="true" />
                        <span>{uploadingField === "image" ? "..." : "Upload"}</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="sr-only"
                          disabled={uploadingField !== null}
                          onChange={(e) => handleUpload("image", e.target.files?.[0])}
                        />
                      </label>
                    </div>
                  </div>

                  {/* Pamphlet Fasilitas URL + Upload */}
                  <div>
                    <label
                      htmlFor="pkg-facility-img"
                      className="block text-sm font-semibold text-ink-dark"
                    >
                      Pamflet Fasilitas (Opsional)
                    </label>
                    <div className="mt-1.5 flex gap-2">
                      <input
                        id="pkg-facility-img"
                        type="text"
                        value={form.facilityPamphlet}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, facilityPamphlet: e.target.value }))
                        }
                        placeholder="/images/brand/pamflet-fasilitas-syawal-2027.jpg"
                        className="min-h-[44px] flex-1 rounded-lg border border-emerald-deep/25 bg-surface-offwhite px-3.5 py-2 text-sm"
                      />
                      <label className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-lg border border-emerald-deep/25 bg-white px-3 py-2 text-xs font-semibold text-emerald-deep hover:bg-emerald-soft/40">
                        <Upload className="h-4 w-4" aria-hidden="true" />
                        <span>{uploadingField === "facilityPamphlet" ? "..." : "Upload"}</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="sr-only"
                          disabled={uploadingField !== null}
                          onChange={(e) => handleUpload("facilityPamphlet", e.target.files?.[0])}
                        />
                      </label>
                    </div>
                  </div>

                  <div className="md:col-span-2">
                    <label
                      htmlFor="pkg-summary"
                      className="block text-sm font-semibold text-ink-dark"
                    >
                      Ringkasan Program
                    </label>
                    <textarea
                      id="pkg-summary"
                      rows={2}
                      value={form.summary}
                      onChange={(e) => setForm((prev) => ({ ...prev, summary: e.target.value }))}
                      className="mt-1.5 w-full rounded-lg border border-emerald-deep/25 bg-surface-offwhite px-3.5 py-2.5 text-sm"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="pkg-facilities"
                      className="block text-sm font-semibold text-ink-dark"
                    >
                      Fasilitas Termasuk (1 baris per poin)
                    </label>
                    <textarea
                      id="pkg-facilities"
                      rows={6}
                      value={form.facilitiesText}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, facilitiesText: e.target.value }))
                      }
                      className="mt-1.5 w-full rounded-lg border border-emerald-deep/25 bg-surface-offwhite px-3.5 py-2.5 text-sm"
                    />
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label
                        htmlFor="pkg-not-included"
                        className="block text-sm font-semibold text-ink-dark"
                      >
                        Belum Termasuk (1 baris per poin)
                      </label>
                      <textarea
                        id="pkg-not-included"
                        rows={2}
                        value={form.notIncludedText}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, notIncludedText: e.target.value }))
                        }
                        className="mt-1.5 w-full rounded-lg border border-emerald-deep/25 bg-surface-offwhite px-3.5 py-2.5 text-sm"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="pkg-notes"
                        className="block text-sm font-semibold text-ink-dark"
                      >
                        Catatan Penting (1 baris per poin)
                      </label>
                      <textarea
                        id="pkg-notes"
                        rows={3}
                        value={form.notesText}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, notesText: e.target.value }))
                        }
                        className="mt-1.5 w-full rounded-lg border border-emerald-deep/25 bg-surface-offwhite px-3.5 py-2.5 text-sm"
                      />
                    </div>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-emerald-deep/10 pt-5">
                  <label className="inline-flex items-center gap-2 text-sm font-medium text-ink-dark">
                    <input
                      type="checkbox"
                      checked={form.isOfficialPublished}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, isOfficialPublished: e.target.checked }))
                      }
                      className="h-4 w-4 rounded border-emerald-deep/30 text-emerald-deep"
                    />
                    <span>Tandai sebagai Paket Resmi Terpublikasi</span>
                  </label>

                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={() => setEditorMode("closed")}
                      className="min-h-[44px] rounded-lg border border-emerald-deep/25 bg-white px-5 py-2 text-sm font-semibold text-ink-dark hover:bg-surface-offwhite"
                    >
                      Batal
                    </button>
                    <button
                      type="submit"
                      disabled={saving}
                      className="min-h-[44px] rounded-lg bg-emerald-deep px-6 py-2 text-sm font-semibold text-white hover:bg-emerald-forest disabled:opacity-60"
                    >
                      {saving
                        ? "Menyimpan..."
                        : editorMode === "edit"
                        ? "Simpan Perubahan"
                        : "Simpan Paket"}
                    </button>
                  </div>
                </div>
              </form>
            )}

            {/* Package List */}
            {packages.length === 0 ? (
              <div className="rounded-2xl border border-emerald-deep/15 bg-white p-10 text-center">
                <h2 className="font-display text-2xl font-bold text-emerald-deep">
                  Belum ada paket di Supabase
                </h2>
                <p className="mt-2 text-sm text-ink-dark/80">
                  Klik "Tambah Paket" untuk membuat paket baru atau muat 2 paket resmi awal.
                </p>
                <div className="mt-5 flex flex-wrap justify-center gap-3">
                  <button
                    type="button"
                    onClick={handleSeedInitial}
                    disabled={listLoading}
                    className="inline-flex min-h-[44px] items-center rounded-lg border border-emerald-deep bg-white px-5 py-2.5 text-sm font-semibold text-emerald-deep hover:bg-emerald-soft/40"
                  >
                    Isi 2 Paket Awal (Syawal & Awal Ramadhan)
                  </button>
                  <button
                    type="button"
                    onClick={openCreate}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg bg-emerald-deep px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-forest"
                  >
                    <Plus className="h-4 w-4" aria-hidden="true" />
                    <span>Tambah Paket Baru</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                {packages.map((pkg) => (
                  <article
                    key={pkg.id || pkg.slug}
                    className="flex flex-col justify-between gap-5 rounded-2xl border border-emerald-deep/15 bg-white p-4 sm:flex-row sm:items-center sm:p-5"
                  >
                    <div className="flex items-start gap-4">
                      <img
                        src={pkg.image}
                        alt={pkg.imageAlt}
                        width={84}
                        height={118}
                        className="h-28 w-20 shrink-0 rounded-lg border border-emerald-deep/10 bg-surface-offwhite object-contain"
                      />
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded bg-emerald-soft px-2 py-0.5 text-xs font-semibold text-emerald-deep">
                            {pkg.category}
                          </span>
                          <span className="text-xs font-medium text-ink-dark/65">
                            Urutan #{pkg.sortOrder}
                          </span>
                          <span className="text-xs font-semibold text-gold-ink">
                            {pkg.statusLabel}
                          </span>
                        </div>
                        <h3 className="mt-1.5 font-display text-2xl font-bold text-emerald-deep">
                          {pkg.name}
                        </h3>
                        <p className="mt-0.5 text-sm font-semibold text-ink-dark">
                          {pkg.priceDisplay} · {pkg.duration}
                        </p>
                        <p className="mt-0.5 text-xs text-ink-dark/70">
                          Slug: /paket/{pkg.slug} · Hotel: {pkg.hotelMakkah} / {pkg.hotelMadinah}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <Link
                        href={`/paket/${pkg.slug}`}
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-emerald-deep/20 bg-surface-offwhite px-3.5 py-2 text-xs font-semibold text-emerald-deep hover:bg-emerald-soft/40"
                      >
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Lihat</span>
                      </Link>
                      <button
                        type="button"
                        onClick={() => openEdit(pkg)}
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-emerald-deep bg-white px-3.5 py-2 text-xs font-semibold text-emerald-deep hover:bg-emerald-soft/40"
                      >
                        <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Edit</span>
                      </button>

                      {confirmDeleteId === (pkg.id || pkg.slug) ? (
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => handleDelete(pkg)}
                            className="inline-flex min-h-[40px] items-center rounded-lg bg-red-600 px-3 py-2 text-xs font-semibold text-white hover:bg-red-700"
                          >
                            Yakin Hapus
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(null)}
                            className="inline-flex min-h-[40px] items-center rounded-lg border border-ink-dark/20 bg-white px-3 py-2 text-xs font-semibold text-ink-dark"
                          >
                            Batal
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(pkg.id || pkg.slug)}
                          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-red-200 bg-white px-3.5 py-2 text-xs font-semibold text-red-700 hover:bg-red-50"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Hapus</span>
                        </button>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

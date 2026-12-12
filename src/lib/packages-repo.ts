import {
  UMRAH_PACKAGES,
  type PackageCategory,
  type UmrahPackage,
} from "@/data/packages";
import { SupabaseHttpError, getSupabaseConfig, supabaseRest } from "./supabase";

export interface UmrahPackageRecord extends UmrahPackage {
  id?: string;
  sortOrder: number;
  updatedAt?: string;
}

interface PackageDbRow {
  id: string;
  slug: string;
  name: string;
  category: string;
  is_official_published: boolean;
  status_label: string;
  duration: string;
  departure_date: string;
  quota_note: string;
  hotel_makkah: string;
  hotel_madinah: string;
  airline: string;
  transport: string;
  price_display: string;
  dp_display: string;
  guide_name: string;
  image: string;
  image_width: number;
  image_height: number;
  image_alt: string;
  pamphlet_images: unknown;
  facilities_included: unknown;
  not_included: unknown;
  notes: unknown;
  summary: string;
  sort_order: number;
  updated_at?: string;
}

export interface FetchPackagesResult {
  packages: UmrahPackageRecord[];
  source: "supabase" | "fallback";
  errorCode?: string;
  errorMessage?: string;
}

const VALID_CATEGORIES = new Set<PackageCategory>([
  "Umroh Reguler",
  "Umroh Plus",
  "Umroh Ramadhan",
  "Umroh VIP",
]);

function normalizeStringArray(val: unknown): string[] {
  if (!Array.isArray(val)) return [];
  return val.filter((item): item is string => typeof item === "string" && item.trim().length > 0);
}

function normalizePamphlets(
  val: unknown
): { src: string; alt: string; label: string }[] | undefined {
  if (!Array.isArray(val)) return undefined;
  const items = val
    .filter(
      (item): item is { src: string; alt?: string; label?: string } =>
        Boolean(item) && typeof item === "object" && typeof (item as { src?: unknown }).src === "string"
    )
    .map((item, idx) => ({
      src: item.src,
      alt: item.alt || "Pamflet resmi paket Umroh",
      label: item.label || (idx === 0 ? "Pamflet Program" : "Pamflet Fasilitas"),
    }));
  return items.length > 0 ? items : undefined;
}

function mapDbRowToPackage(row: PackageDbRow): UmrahPackageRecord {
  const category: PackageCategory = VALID_CATEGORIES.has(row.category as PackageCategory)
    ? (row.category as PackageCategory)
    : "Umroh Reguler";

  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    category,
    isOfficialPublished: Boolean(row.is_official_published),
    statusLabel: row.status_label || "PAKET RESMI TERPUBLIKASI",
    duration: row.duration,
    departureDate: row.departure_date,
    quotaNote: row.quota_note || "",
    hotelMakkah: row.hotel_makkah || "",
    hotelMadinah: row.hotel_madinah || "",
    airline: row.airline || "",
    transport: row.transport || "",
    priceDisplay: row.price_display,
    dpDisplay: row.dp_display || "",
    guideName: row.guide_name || "",
    image: row.image || "/images/brand/pamflet-syawal-2027.jpg",
    imageWidth: row.image_width || 848,
    imageHeight: row.image_height || 1200,
    imageAlt: row.image_alt || row.name,
    pamphletImages: normalizePamphlets(row.pamphlet_images),
    facilitiesIncluded: normalizeStringArray(row.facilities_included),
    notIncluded: normalizeStringArray(row.not_included),
    notes: normalizeStringArray(row.notes),
    summary: row.summary || "",
    sortOrder: typeof row.sort_order === "number" ? row.sort_order : 0,
    updatedAt: row.updated_at,
  };
}

export function mapPackageToDbPayload(
  pkg: Omit<UmrahPackageRecord, "id" | "updatedAt">
): Record<string, unknown> {
  return {
    slug: pkg.slug,
    name: pkg.name,
    category: pkg.category,
    is_official_published: pkg.isOfficialPublished,
    status_label: pkg.statusLabel,
    duration: pkg.duration,
    departure_date: pkg.departureDate,
    quota_note: pkg.quotaNote,
    hotel_makkah: pkg.hotelMakkah,
    hotel_madinah: pkg.hotelMadinah,
    airline: pkg.airline,
    transport: pkg.transport,
    price_display: pkg.priceDisplay,
    dp_display: pkg.dpDisplay,
    guide_name: pkg.guideName,
    image: pkg.image,
    image_width: pkg.imageWidth,
    image_height: pkg.imageHeight,
    image_alt: pkg.imageAlt,
    pamphlet_images: pkg.pamphletImages ?? [],
    facilities_included: pkg.facilitiesIncluded,
    not_included: pkg.notIncluded,
    notes: pkg.notes,
    summary: pkg.summary,
    sort_order: pkg.sortOrder,
  };
}

const STATIC_FALLBACK_RECORDS: UmrahPackageRecord[] = UMRAH_PACKAGES.map((pkg, idx) => ({
  ...pkg,
  sortOrder: idx + 1,
}));

export async function fetchPackagesResult(): Promise<FetchPackagesResult> {
  if (!getSupabaseConfig()) {
    return {
      packages: STATIC_FALLBACK_RECORDS,
      source: "fallback",
      errorCode: "MISSING_CONFIG",
      errorMessage: "Konfigurasi Supabase belum diatur.",
    };
  }

  try {
    const rows = await supabaseRest<PackageDbRow[]>(
      "packages?select=*&order=sort_order.asc,created_at.asc"
    );
    return {
      packages: (rows ?? []).map(mapDbRowToPackage),
      source: "supabase",
    };
  } catch (err) {
    const httpErr = err instanceof SupabaseHttpError ? err : null;
    return {
      packages: STATIC_FALLBACK_RECORDS,
      source: "fallback",
      errorCode: httpErr?.code || "FETCH_ERROR",
      errorMessage: httpErr?.message || "Gagal mengambil data paket dari Supabase.",
    };
  }
}

export async function fetchPackages(): Promise<UmrahPackageRecord[]> {
  const result = await fetchPackagesResult();
  return result.packages;
}

export async function fetchPackageBySlug(slug: string): Promise<UmrahPackageRecord | null> {
  if (!getSupabaseConfig()) {
    return STATIC_FALLBACK_RECORDS.find((p) => p.slug === slug) ?? null;
  }

  try {
    const rows = await supabaseRest<PackageDbRow[]>(
      `packages?select=*&slug=eq.${encodeURIComponent(slug)}&limit=1`
    );
    if (!rows || rows.length === 0) return null;
    return mapDbRowToPackage(rows[0]);
  } catch {
    return STATIC_FALLBACK_RECORDS.find((p) => p.slug === slug) ?? null;
  }
}

export async function createPackageInDb(
  pkg: Omit<UmrahPackageRecord, "id" | "updatedAt">,
  token: string
): Promise<UmrahPackageRecord> {
  const rows = await supabaseRest<PackageDbRow[]>("packages", {
    method: "POST",
    body: mapPackageToDbPayload(pkg),
    token,
    prefer: "return=representation",
  });
  return mapDbRowToPackage(rows[0]);
}

export async function updatePackageInDb(
  id: string,
  pkg: Omit<UmrahPackageRecord, "id" | "updatedAt">,
  token: string
): Promise<UmrahPackageRecord> {
  const rows = await supabaseRest<PackageDbRow[]>(
    `packages?id=eq.${encodeURIComponent(id)}`,
    {
      method: "PATCH",
      body: mapPackageToDbPayload(pkg),
      token,
      prefer: "return=representation",
    }
  );
  return mapDbRowToPackage(rows[0]);
}

export async function deletePackageInDb(id: string, token: string): Promise<void> {
  await supabaseRest<void>(`packages?id=eq.${encodeURIComponent(id)}`, {
    method: "DELETE",
    token,
  });
}

export async function seedInitialPackagesInDb(token: string): Promise<UmrahPackageRecord[]> {
  const payload = STATIC_FALLBACK_RECORDS.map((pkg) => mapPackageToDbPayload(pkg));
  const rows = await supabaseRest<PackageDbRow[]>("packages?on_conflict=slug", {
    method: "POST",
    body: payload,
    token,
    prefer: "return=representation,resolution=ignore-duplicates",
  });
  return (rows ?? []).map(mapDbRowToPackage);
}

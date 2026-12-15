"use client";

import { useEffect, useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Expand,
  ExternalLink,
  Film,
  Instagram,
  Layers,
  X,
} from "lucide-react";
import type {
  InstagramFeedResult,
  InstagramGalleryItem,
  InstagramMediaType,
} from "@/lib/instagram";
import { MotionReveal } from "./MotionReveal";

interface GallerySectionProps {
  initialFeed: InstagramFeedResult;
}

const MEDIA_TYPE_ORDER: InstagramMediaType[] = ["Foto", "Album", "Video"];
const AUTO_SYNC_INTERVAL_MS = 60 * 1000;
const MIN_SYNC_GAP_MS = 30 * 1000;

function formatPostDate(timestamp: number | null): string {
  if (!timestamp) return "Instagram @elizztravelgroup";
  try {
    return new Intl.DateTimeFormat("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(new Date(timestamp * 1000));
  } catch {
    return "Instagram @elizztravelgroup";
  }
}

function getItemTitle(item: InstagramGalleryItem): string {
  if (item.caption) {
    const firstLine = item.caption.split(/\r?\n/)[0]?.trim() ?? "";
    if (firstLine.length > 72) {
      return `${firstLine.slice(0, 69)}...`;
    }
    return firstLine;
  }
  const dateLabel = formatPostDate(item.takenAt);
  if (item.mediaType === "Video") return `Reels Instagram (${dateLabel})`;
  if (item.mediaType === "Album") return `Album Instagram (${dateLabel})`;
  return `Kiriman Instagram (${dateLabel})`;
}

function getItemAlt(item: InstagramGalleryItem): string {
  if (item.caption) {
    return `Dokumentasi Instagram @elizztravelgroup: ${item.caption.slice(0, 140)}`;
  }
  return `Dokumentasi Instagram EL IZZ TRAVEL GROUP (@elizztravelgroup) pada ${formatPostDate(item.takenAt)}`;
}

export function GallerySection({ initialFeed }: GallerySectionProps) {
  const [feed, setFeed] = useState<InstagramFeedResult>(initialFeed);
  const [activeFilter, setActiveFilter] = useState<"Semua" | InstagramMediaType>("Semua");
  const [lightboxShortcode, setLightboxShortcode] = useState<string | null>(null);
  const [isSyncing, setIsSyncing] = useState(false);
  const lastSyncRef = useRef<number>(Date.now());
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const closeLightboxBtnRef = useRef<HTMLButtonElement | null>(null);

  const availableFilters: Array<"Semua" | InstagramMediaType> = [
    "Semua",
    ...MEDIA_TYPE_ORDER.filter((type) => feed.items.some((item) => item.mediaType === type)),
  ];

  const visibleItems =
    activeFilter === "Semua"
      ? feed.items
      : feed.items.filter((item) => item.mediaType === activeFilter);

  const lightboxIndex =
    lightboxShortcode === null
      ? null
      : visibleItems.findIndex((item) => item.shortcode === lightboxShortcode);

  const resolvedLightboxIndex =
    lightboxIndex !== null && lightboxIndex >= 0 ? lightboxIndex : null;

  useEffect(() => {
    let active = true;

    const syncFromInstagram = async (force = false) => {
      if (document.visibilityState !== "visible") return;
      const now = Date.now();
      if (!force && now - lastSyncRef.current < MIN_SYNC_GAP_MS) return;

      lastSyncRef.current = now;
      if (active) setIsSyncing(true);

      try {
        const res = await fetch("/api/instagram", { cache: "no-store" });
        if (!res.ok) return;
        const nextFeed = (await res.json()) as InstagramFeedResult;
        if (!active) return;

        if (nextFeed.items.length > 0) {
          setFeed(nextFeed);
        } else {
          setFeed((prev) => (prev.items.length > 0 ? prev : nextFeed));
        }
      } catch {
        // Keep current gallery items quietly if background sync fails
      } finally {
        if (active) setIsSyncing(false);
      }
    };

    const intervalId = window.setInterval(() => {
      void syncFromInstagram(true);
    }, AUTO_SYNC_INTERVAL_MS);

    const handleVisibilityOrFocus = () => {
      if (document.visibilityState === "visible") {
        void syncFromInstagram(false);
      }
    };

    const handleOnline = () => {
      void syncFromInstagram(true);
    };

    window.addEventListener("focus", handleVisibilityOrFocus);
    document.addEventListener("visibilitychange", handleVisibilityOrFocus);
    window.addEventListener("online", handleOnline);

    return () => {
      active = false;
      window.clearInterval(intervalId);
      window.removeEventListener("focus", handleVisibilityOrFocus);
      document.removeEventListener("visibilitychange", handleVisibilityOrFocus);
      window.removeEventListener("online", handleOnline);
    };
  }, []);

  useEffect(() => {
    if (resolvedLightboxIndex === null) return;
    closeLightboxBtnRef.current?.focus();

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxShortcode(null);
        lastTriggerRef.current?.focus();
      } else if (e.key === "ArrowRight") {
        setLightboxShortcode((prev) => {
          if (prev === null || visibleItems.length === 0) return null;
          const cur = visibleItems.findIndex((item) => item.shortcode === prev);
          const next = cur >= 0 ? (cur + 1) % visibleItems.length : 0;
          return visibleItems[next].shortcode;
        });
      } else if (e.key === "ArrowLeft") {
        setLightboxShortcode((prev) => {
          if (prev === null || visibleItems.length === 0) return null;
          const cur = visibleItems.findIndex((item) => item.shortcode === prev);
          const prevIdx = cur >= 0 ? (cur - 1 + visibleItems.length) % visibleItems.length : 0;
          return visibleItems[prevIdx].shortcode;
        });
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [resolvedLightboxIndex, visibleItems]);

  const closeLightbox = () => {
    setLightboxShortcode(null);
    lastTriggerRef.current?.focus();
  };

  const activeItem =
    resolvedLightboxIndex !== null ? visibleItems[resolvedLightboxIndex] : null;
  const hasStats =
    feed.profile.postsCount !== null && feed.profile.followersCount !== null;

  return (
    <section
      id="galeri"
      aria-labelledby="gallery-heading"
      className="bg-surface-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <MotionReveal className="flex flex-col justify-between gap-6 border-b border-emerald-deep/15 pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-bold tracking-widest text-gold-ink uppercase">
              Instagram Resmi @{feed.profile.username}
            </p>
            <h2
              id="gallery-heading"
              className="mt-2 font-display text-3xl font-bold text-emerald-deep sm:text-4xl lg:text-[2.75rem]"
            >
              Galeri Perjalanan Umroh
            </h2>
            <p className="mt-2 text-sm text-ink-dark/75">
              Dokumentasi otomatis terbaru dari akun Instagram{" "}
              <a
                href={feed.profile.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-emerald-deep underline-offset-2 hover:underline"
              >
                @{feed.profile.username}
              </a>
              {hasStats
                ? ` (${feed.profile.postsCount} kiriman, ${feed.profile.followersCount} pengikut)`
                : ""}
              .
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {availableFilters.length > 2 && (
              <div
                role="tablist"
                aria-label="Filter jenis kiriman Instagram"
                className="flex flex-wrap gap-2"
              >
                {availableFilters.map((filter) => {
                  const selected = activeFilter === filter;
                  return (
                    <button
                      key={filter}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => {
                        setActiveFilter(filter);
                        setLightboxShortcode(null);
                      }}
                      className={`min-h-[44px] rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${selected
                          ? "bg-emerald-deep text-white"
                          : "border border-emerald-deep/20 bg-surface-offwhite text-emerald-deep hover:bg-emerald-soft/50"
                        }`}
                    >
                      {filter}
                    </button>
                  );
                })}
              </div>
            )}

            <a
              href={feed.profile.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-emerald-deep px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-emerald-forest"
            >
              <Instagram className="h-4 w-4 text-gold-light" aria-hidden="true" />
              <span>Buka Instagram</span>
            </a>
          </div>
        </MotionReveal>

        {/* Loading state when recovering empty feed automatically */}
        {isSyncing && feed.items.length === 0 && (
          <div
            role="status"
            aria-live="polite"
            className="mt-8 rounded-2xl border border-emerald-deep/15 bg-surface-offwhite p-6 text-center text-sm text-emerald-deep"
          >
            Menghubungkan galeri dengan kiriman terbaru Instagram @{feed.profile.username}...
          </div>
        )}

        {/* Empty / Error State when no IG items loaded */}
        {!isSyncing && feed.items.length === 0 && (
          <div
            role={feed.errorMessage ? "alert" : "status"}
            className="mt-10 rounded-2xl border border-emerald-deep/20 bg-surface-offwhite p-8 text-center"
          >
            <Instagram
              className="mx-auto h-10 w-10 text-emerald-deep"
              aria-hidden="true"
            />
            <h3 className="mt-4 font-display text-2xl font-bold text-emerald-deep">
              {feed.errorMessage
                ? "Kiriman Instagram Sementara Tidak Dapat Dimuat"
                : "Belum Ada Kiriman Instagram"}
            </h3>
            <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-ink-dark/80">
              {feed.errorMessage
                ? `Koneksi otomatis ke galeri @${feed.profile.username} sedang terkendala (${feed.errorMessage}). Anda dapat membuka profil Instagram resmi kami secara langsung sementara sinkronisasi otomatis berjalan kembali.`
                : `Galeri mengambil dokumentasi otomatis dari @${feed.profile.username}. Saat ini belum ada kiriman yang ditampilkan.`}
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <a
                href={feed.profile.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-emerald-deep px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-forest"
              >
                <ExternalLink className="h-4 w-4 text-gold-light" aria-hidden="true" />
                <span>Kunjungi @{feed.profile.username}</span>
              </a>
            </div>
          </div>
        )}

        {/* Filtered Empty State */}
        {feed.items.length > 0 && visibleItems.length === 0 && (
          <div className="mt-10 rounded-2xl border border-emerald-deep/15 bg-surface-offwhite p-8 text-center">
            <p className="text-sm text-ink-dark/80">
              Tidak ada kiriman Instagram untuk filter <strong>{activeFilter}</strong>.
            </p>
            <button
              type="button"
              onClick={() => setActiveFilter("Semua")}
              className="mt-4 inline-flex min-h-[44px] items-center rounded-lg bg-emerald-deep px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-forest"
            >
              Tampilkan Semua Kiriman
            </button>
          </div>
        )}

        {/* Instagram Masonry Grid */}
        {visibleItems.length > 0 && (
          <div className="mt-10 columns-1 gap-5 space-y-5 sm:columns-2 lg:columns-3">
            {visibleItems.map((item) => {
              const title = getItemTitle(item);
              const dateLabel = formatPostDate(item.takenAt);
              return (
                <div key={item.id} className="break-inside-avoid">
                  <button
                    type="button"
                    onClick={(e) => {
                      lastTriggerRef.current = e.currentTarget;
                      setLightboxShortcode(item.shortcode);
                    }}
                    aria-label={`Perbesar kiriman Instagram: ${title}`}
                    className="group relative block w-full overflow-hidden rounded-xl border border-emerald-deep/15 bg-surface-offwhite text-left"
                  >
                    <img
                      src={item.imageUrl}
                      alt={getItemAlt(item)}
                      width={item.width}
                      height={item.height}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="h-auto w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 flex flex-col justify-between bg-gradient-to-t from-[#042f24]/92 via-[#042f24]/25 to-transparent p-4 opacity-95 transition-opacity sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100">
                      <div className="flex items-center justify-between gap-2">
                        {item.mediaType !== "Foto" ? (
                          <span className="inline-flex items-center gap-1.5 rounded bg-emerald-deep/90 px-2.5 py-1 text-[11px] font-semibold text-gold-light">
                            {item.mediaType === "Video" ? (
                              <Film className="h-3.5 w-3.5" aria-hidden="true" />
                            ) : (
                              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                            )}
                            <span>{item.mediaType === "Video" ? "Reels" : "Album"}</span>
                          </span>
                        ) : (
                          <span className="rounded bg-emerald-deep/90 px-2.5 py-1 text-[11px] font-semibold text-gold-light">
                            @{feed.profile.username}
                          </span>
                        )}
                        <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white/95 text-emerald-deep">
                          <Expand className="h-4 w-4" aria-hidden="true" />
                        </span>
                      </div>
                      <div>
                        <p className="text-[11px] font-semibold text-gold-light">{dateLabel}</p>
                        <h3 className="mt-0.5 line-clamp-2 font-display text-lg font-bold text-white">
                          {title}
                        </h3>
                      </div>
                    </div>
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Accessible Lightbox Dialog */}
      {activeItem && resolvedLightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Pratinjau kiriman Instagram: ${getItemTitle(activeItem)}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
          onClick={closeLightbox}
        >
          <div
            className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-xl border border-gold-accent/40 bg-emerald-deep text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/15 px-4 py-3 sm:px-6">
              <div>
                <p className="text-xs font-semibold text-gold-light">
                  @{feed.profile.username} · {activeItem.mediaType} ·{" "}
                  {formatPostDate(activeItem.takenAt)}
                </p>
                <h3 className="font-display text-xl font-bold text-white">
                  {getItemTitle(activeItem)}
                </h3>
              </div>
              <button
                ref={closeLightboxBtnRef}
                type="button"
                onClick={closeLightbox}
                aria-label="Tutup lightbox galeri"
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/25 text-white hover:bg-emerald-forest"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative flex flex-1 items-center justify-center bg-black/40 p-3 sm:p-6">
              <img
                src={activeItem.imageUrl}
                alt={getItemAlt(activeItem)}
                width={activeItem.width}
                height={activeItem.height}
                referrerPolicy="no-referrer"
                className="max-h-[60vh] w-auto rounded object-contain"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/15 px-4 py-3 sm:px-6">
              <div className="max-w-xl space-y-2">
                <p className="text-xs leading-relaxed text-white/90 sm:text-sm">
                  {activeItem.caption ||
                    `Dokumentasi resmi dari Instagram @${feed.profile.username}.`}
                </p>
                <a
                  href={activeItem.permalink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-gold-accent/50 bg-emerald-forest px-4 py-2 text-xs font-semibold text-gold-light hover:bg-emerald-primary sm:text-sm"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {activeItem.isVideo ? "Tonton Reels di Instagram" : "Buka Kiriman di Instagram"}
                  </span>
                </a>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    const prev =
                      (resolvedLightboxIndex - 1 + visibleItems.length) % visibleItems.length;
                    setLightboxShortcode(visibleItems[prev].shortcode);
                  }}
                  aria-label="Kiriman sebelumnya"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/25 hover:bg-emerald-forest"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <span className="px-2 text-xs font-semibold text-gold-light">
                  {resolvedLightboxIndex + 1} / {visibleItems.length}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    const next = (resolvedLightboxIndex + 1) % visibleItems.length;
                    setLightboxShortcode(visibleItems[next].shortcode);
                  }}
                  aria-label="Kiriman berikutnya"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/25 hover:bg-emerald-forest"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

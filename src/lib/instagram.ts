import { COMPANY_INFO } from "@/lib/whatsapp";

export type InstagramMediaType = "Foto" | "Album" | "Video";

export interface InstagramGalleryItem {
  id: string;
  shortcode: string;
  mediaType: InstagramMediaType;
  isVideo: boolean;
  imageUrl: string;
  width: number;
  height: number;
  caption: string;
  takenAt: number | null;
  permalink: string;
}

export interface InstagramProfile {
  username: string;
  fullName: string;
  profilePicUrl: string;
  followersCount: number | null;
  postsCount: number | null;
  profileUrl: string;
}

export interface InstagramFeedResult {
  profile: InstagramProfile;
  items: InstagramGalleryItem[];
  fetchedAt: string;
  source: "instagram" | "cache" | "unavailable";
  errorMessage?: string;
}

export const INSTAGRAM_USERNAME = "elizztravelgroup";
export const INSTAGRAM_PROFILE_URL = COMPANY_INFO.socials.instagramUrl;
const INSTAGRAM_EMBED_URL = `https://www.instagram.com/${INSTAGRAM_USERNAME}/embed/`;
const CACHE_TTL_MS = 30 * 1000;

interface CachedFeed {
  data: InstagramFeedResult;
  expiresAt: number;
}

let memoryCache: CachedFeed | null = null;

interface RawShortcodeMedia {
  __typename?: string;
  id?: string;
  shortcode?: string;
  is_video?: boolean;
  dimensions?: { width?: number; height?: number };
  display_url?: string;
  taken_at_timestamp?: number;
  edge_media_to_caption?: {
    edges?: Array<{ node?: { text?: string } }>;
  };
}

interface RawEmbedContext {
  username?: string;
  full_name?: string;
  profile_pic_url?: string;
  followers_count?: number;
  posts_count?: number;
  graphql_media?: Array<{ shortcode_media?: RawShortcodeMedia }>;
}

function isSafeHttpsUrl(value: unknown): value is string {
  if (typeof value !== "string" || !value.startsWith("https://")) return false;
  try {
    const parsed = new URL(value);
    return parsed.protocol === "https:";
  } catch {
    return false;
  }
}

function sanitizeShortcode(value: unknown): string | null {
  if (typeof value !== "string") return null;
  return /^[A-Za-z0-9_-]+$/.test(value) ? value : null;
}

function extractEmbedContext(html: string): RawEmbedContext | null {
  const marker = '"contextJSON":"';
  const start = html.indexOf(marker);
  if (start === -1) return null;

  const jsonStringStart = start + '"contextJSON":'.length;
  let i = start + marker.length;
  let escaped = false;

  for (; i < html.length; i++) {
    if (escaped) {
      escaped = false;
      continue;
    }
    if (html[i] === "\\") {
      escaped = true;
      continue;
    }
    if (html[i] === '"') {
      break;
    }
  }

  if (i >= html.length) return null;

  const unescapedJson = JSON.parse(html.slice(jsonStringStart, i + 1)) as string;
  const parsed = JSON.parse(unescapedJson) as { context?: RawEmbedContext };
  return parsed?.context ?? null;
}

function mapMediaItem(raw: RawShortcodeMedia): InstagramGalleryItem | null {
  const shortcode = sanitizeShortcode(raw.shortcode);
  if (!shortcode || !isSafeHttpsUrl(raw.display_url)) return null;

  const isVideo = Boolean(raw.is_video) || raw.__typename === "GraphVideo";
  const mediaType: InstagramMediaType = isVideo
    ? "Video"
    : raw.__typename === "GraphSidecar"
      ? "Album"
      : "Foto";

  const width =
    typeof raw.dimensions?.width === "number" && raw.dimensions.width > 0
      ? raw.dimensions.width
      : 1080;
  const height =
    typeof raw.dimensions?.height === "number" && raw.dimensions.height > 0
      ? raw.dimensions.height
      : 1080;

  const caption = raw.edge_media_to_caption?.edges?.[0]?.node?.text?.trim() ?? "";

  return {
    id: raw.id ? String(raw.id) : shortcode,
    shortcode,
    mediaType,
    isVideo,
    imageUrl: raw.display_url,
    width,
    height,
    caption,
    takenAt: typeof raw.taken_at_timestamp === "number" ? raw.taken_at_timestamp : null,
    permalink: isVideo
      ? `https://www.instagram.com/reel/${shortcode}/`
      : `https://www.instagram.com/p/${shortcode}/`,
  };
}

function buildDefaultProfile(): InstagramProfile {
  return {
    username: INSTAGRAM_USERNAME,
    fullName: COMPANY_INFO.brandName,
    profilePicUrl: "",
    followersCount: null,
    postsCount: null,
    profileUrl: INSTAGRAM_PROFILE_URL,
  };
}

export async function fetchInstagramGallery(options?: {
  bypassCache?: boolean;
}): Promise<InstagramFeedResult> {
  const bypassCache = Boolean(options?.bypassCache);
  const now = Date.now();

  if (!bypassCache && memoryCache && now < memoryCache.expiresAt) {
    return memoryCache.data;
  }

  try {
    const res = await fetch(INSTAGRAM_EMBED_URL, {
      headers: {
        "User-Agent": "Mozilla/5.0",
      },
      cache: "no-store",
      signal: AbortSignal.timeout(6500),
    });
    if (!res.ok) {
      throw new Error(`Instagram embed merespons status ${res.status}`);
    }

    const html = await res.text();
    const ctx = extractEmbedContext(html);
    if (!ctx || !Array.isArray(ctx.graphql_media)) {
      throw new Error("Data kiriman Instagram tidak ditemukan pada respons embed.");
    }

    const items = ctx.graphql_media
      .map((entry) => (entry.shortcode_media ? mapMediaItem(entry.shortcode_media) : null))
      .filter((item): item is InstagramGalleryItem => item !== null);

    const profile: InstagramProfile = {
      username: ctx.username || INSTAGRAM_USERNAME,
      fullName: ctx.full_name || COMPANY_INFO.brandName,
      profilePicUrl: isSafeHttpsUrl(ctx.profile_pic_url) ? ctx.profile_pic_url : "",
      followersCount: typeof ctx.followers_count === "number" ? ctx.followers_count : null,
      postsCount: typeof ctx.posts_count === "number" ? ctx.posts_count : null,
      profileUrl: INSTAGRAM_PROFILE_URL,
    };

    const result: InstagramFeedResult = {
      profile,
      items,
      fetchedAt: new Date().toISOString(),
      source: "instagram",
    };

    if (items.length > 0) {
      memoryCache = {
        data: result,
        expiresAt: now + CACHE_TTL_MS,
      };
    }

    return result;
  } catch (err) {
    if (memoryCache && memoryCache.data.items.length > 0) {
      return {
        ...memoryCache.data,
        source: "cache",
      };
    }

    const message =
      err instanceof Error
        ? err.message
        : "Gagal terhubung ke Instagram @elizztravelgroup.";

    return {
      profile: buildDefaultProfile(),
      items: [],
      fetchedAt: new Date().toISOString(),
      source: "unavailable",
      errorMessage: message,
    };
  }
}

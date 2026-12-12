export interface SupabaseSession {
  access_token: string;
  refresh_token: string;
  expires_at: number;
  user: {
    id: string;
    email?: string;
  };
}

export class SupabaseHttpError extends Error {
  status: number;
  code?: string;

  constructor(message: string, status: number, code?: string) {
    super(message);
    this.name = "SupabaseHttpError";
    this.status = status;
    this.code = code;
  }
}

export function getSupabaseConfig(): { url: string; key: string } | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim().replace(/\/+$/, "");
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim();
  if (!url || !key) return null;
  return { url, key };
}

async function parseErrorResponse(res: Response): Promise<SupabaseHttpError> {
  let message = `Request gagal (${res.status})`;
  let code: string | undefined;
  try {
    const data = (await res.json()) as {
      message?: string;
      error_description?: string;
      msg?: string;
      code?: string;
      error?: string;
    };
    code = data.code || data.error;
    message = data.message || data.error_description || data.msg || message;
  } catch {
    // Ignore non-JSON error body
  }
  return new SupabaseHttpError(message, res.status, code);
}

export async function signInWithPassword(
  email: string,
  password: string
): Promise<SupabaseSession> {
  const cfg = getSupabaseConfig();
  if (!cfg) {
    throw new SupabaseHttpError("Konfigurasi Supabase belum diisi di .env.local.", 500);
  }

  const res = await fetch(`${cfg.url}/auth/v1/token?grant_type=password`, {
    method: "POST",
    headers: {
      apikey: cfg.key,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, password }),
  });

  if (!res.ok) {
    throw await parseErrorResponse(res);
  }

  const data = (await res.json()) as {
    access_token: string;
    refresh_token: string;
    expires_in: number;
    user: { id: string; email?: string };
  };

  return {
    access_token: data.access_token,
    refresh_token: data.refresh_token,
    expires_at: Math.floor(Date.now() / 1000) + (data.expires_in || 3600),
    user: data.user,
  };
}

export async function refreshAuthSession(refreshToken: string): Promise<SupabaseSession> {
  const cfg = getSupabaseConfig();
  if (!cfg) {
    throw new SupabaseHttpError("Konfigurasi Supabase belum diisi.", 500);
  }

  const res = await fetch(`${cfg.url}/auth/v1/token?grant_type=refresh_token`, {
    method: "POST",
    headers: {
      apikey: cfg.key,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ refresh_token: refreshToken }),
  });

  if (!res.ok) {
    throw await parseErrorResponse(res);
  }

  const data = (await res.json()) as {
    access_token: string;
    refresh_token: string;
    expires_in: number;
    user: { id: string; email?: string };
  };

  return {
    access_token: data.access_token,
    refresh_token: data.refresh_token,
    expires_at: Math.floor(Date.now() / 1000) + (data.expires_in || 3600),
    user: data.user,
  };
}

export async function supabaseRest<T>(
  path: string,
  options?: {
    method?: "GET" | "POST" | "PATCH" | "DELETE";
    body?: unknown;
    token?: string;
    prefer?: string;
  }
): Promise<T> {
  const cfg = getSupabaseConfig();
  if (!cfg) {
    throw new SupabaseHttpError("Konfigurasi Supabase belum diisi.", 500, "MISSING_CONFIG");
  }

  const headers: Record<string, string> = {
    apikey: cfg.key,
  };

  if (options?.token) {
    headers["Authorization"] = `Bearer ${options.token}`;
  }

  if (options?.body !== undefined) {
    headers["Content-Type"] = "application/json";
  }
  if (options?.prefer) {
    headers["Prefer"] = options.prefer;
  }

  const res = await fetch(`${cfg.url}/rest/v1/${path}`, {
    method: options?.method ?? "GET",
    headers,
    body: options?.body !== undefined ? JSON.stringify(options.body) : undefined,
    cache: "no-store",
  });

  if (!res.ok) {
    throw await parseErrorResponse(res);
  }

  if (res.status === 204) {
    return undefined as T;
  }

  const text = await res.text();
  return (text ? JSON.parse(text) : undefined) as T;
}

export async function uploadPackageImage(file: File, token: string): Promise<string> {
  const cfg = getSupabaseConfig();
  if (!cfg) {
    throw new SupabaseHttpError("Konfigurasi Supabase belum diisi.", 500);
  }

  const ext = file.name.split(".").pop()?.toLowerCase().replace(/[^a-z0-9]/g, "") || "jpg";
  const baseName = file.name
    .replace(/\.[^.]+$/, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 40) || "pamflet";
  const objectPath = `${Date.now()}-${baseName}.${ext}`;

  const res = await fetch(`${cfg.url}/storage/v1/object/package-images/${objectPath}`, {
    method: "POST",
    headers: {
      apikey: cfg.key,
      Authorization: `Bearer ${token}`,
      "Content-Type": file.type || "image/jpeg",
      "x-upsert": "true",
    },
    body: file,
  });

  if (!res.ok) {
    throw await parseErrorResponse(res);
  }

  return `${cfg.url}/storage/v1/object/public/package-images/${objectPath}`;
}

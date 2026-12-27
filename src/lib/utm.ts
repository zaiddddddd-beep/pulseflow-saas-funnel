import type { UtmParams } from "./types";

export const UTM_STORAGE_KEY = "pulseflow_utm_params_v1";

export const UTM_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
] as const;

export const SIMULATED_PAID_AD_UTM: UtmParams = {
  utm_source: "google",
  utm_medium: "cpc",
  utm_campaign: "q4_saas_attribution_nonbrand",
  utm_term: "conversion_funnel_analytics",
  utm_content: "hero_roi_calculator_v2",
};

function sanitizeUtmValue(raw: string | null): string | undefined {
  if (!raw) return undefined;
  const cleaned = raw.trim().slice(0, 120);
  return cleaned.length > 0 ? cleaned : undefined;
}

export function parseUtmParams(search: string): UtmParams {
  const query = search.startsWith("?") ? search.slice(1) : search;
  const params = new URLSearchParams(query);
  const result: UtmParams = {};

  for (const key of UTM_KEYS) {
    const value = sanitizeUtmValue(params.get(key));
    if (value) {
      result[key] = value;
    }
  }

  return result;
}

export function hasAnyUtm(utm: UtmParams): boolean {
  return UTM_KEYS.some((key) => Boolean(utm[key]));
}

export function loadUtmParams(storage?: Storage): UtmParams {
  const store = storage ?? (typeof window !== "undefined" ? window.sessionStorage : undefined);
  if (!store) return {};

  try {
    const raw = store.getItem(UTM_STORAGE_KEY);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return {};

    const record = parsed as Record<string, unknown>;
    const normalized: UtmParams = {};
    for (const key of UTM_KEYS) {
      const value = record[key];
      if (typeof value === "string" && value.trim().length > 0) {
        normalized[key] = value.trim().slice(0, 120);
      }
    }
    return normalized;
  } catch {
    return {};
  }
}

export function persistUtmParams(params: UtmParams, storage?: Storage): UtmParams {
  const store = storage ?? (typeof window !== "undefined" ? window.sessionStorage : undefined);
  const existing = loadUtmParams(store);
  const merged: UtmParams = hasAnyUtm(params) ? { ...existing, ...params } : existing;

  if (store && hasAnyUtm(merged)) {
    try {
      store.setItem(UTM_STORAGE_KEY, JSON.stringify(merged));
    } catch {
      // Ignore storage quota or privacy-mode errors gracefully
    }
  }

  return merged;
}

export function clearUtmParams(storage?: Storage): void {
  const store = storage ?? (typeof window !== "undefined" ? window.sessionStorage : undefined);
  if (!store) return;
  try {
    store.removeItem(UTM_STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}

export function buildUtmQueryString(utm: UtmParams): string {
  const params = new URLSearchParams();
  for (const key of UTM_KEYS) {
    const val = utm[key];
    if (val) {
      params.set(key, val);
    }
  }
  const qs = params.toString();
  return qs ? `?${qs}` : "";
}

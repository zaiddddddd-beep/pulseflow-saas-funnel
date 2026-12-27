import type { ExperimentVariant } from "./types";

export const VARIANT_STORAGE_KEY = "pulseflow_ab_variant_v1";

export interface VariantConfig {
  id: ExperimentVariant;
  label: string;
  hypothesis: string;
  badgeText: string;
  heroHeadline: string;
  heroHighlight: string;
  heroSubheadline: string;
  primaryCta: string;
  secondaryCta: string;
  ctaClasses: string;
  accentTextClass: string;
  accentBgSoftClass: string;
  accentBorderClass: string;
  accentRingClass: string;
  metricCallout: {
    value: string;
    label: string;
  };
}

export const VARIANTS: Record<ExperimentVariant, VariantConfig> = {
  A: {
    id: "A",
    label: "Variant A · ROI-Focused",
    hypothesis: "Quantifying revenue lift and payback period increases qualified demo starts.",
    badgeText: "Revenue Attribution + Experimentation",
    heroHeadline: "Turn wasted ad spend into",
    heroHighlight: "predictable pipeline ROI.",
    heroSubheadline:
      "PulseFlow unifies multi-touch attribution, live funnel telemetry, and zero-flicker A/B testing so growth teams recover 24% more revenue from the traffic they already pay for.",
    primaryCta: "Calculate My Revenue Lift",
    secondaryCta: "Start 3-Step Audit",
    ctaClasses:
      "bg-emerald-600 text-white hover:bg-emerald-700 focus-visible:ring-emerald-600 shadow-sm shadow-emerald-600/20",
    accentTextClass: "text-emerald-700",
    accentBgSoftClass: "bg-emerald-50",
    accentBorderClass: "border-emerald-200",
    accentRingClass: "focus:ring-emerald-500",
    metricCallout: {
      value: "+24.3%",
      label: "Median conversion lift within 45 days",
    },
  },
  B: {
    id: "B",
    label: "Variant B · Speed-Focused",
    hypothesis: "Emphasizing 10-minute setup and zero engineering bottlenecks accelerates activation.",
    badgeText: "Ship Growth Tests in Minutes",
    heroHeadline: "Launch conversion tests in",
    heroHighlight: "10 minutes, not 2 sprints.",
    heroSubheadline:
      "Stop waiting on backend deploys to measure UTM attribution or test landing copy. Drop in PulseFlow’s 4KB SDK and ship revenue-verified experiments the same afternoon.",
    primaryCta: "Launch Your First Test Free",
    secondaryCta: "Estimate Speed-to-ROI",
    ctaClasses:
      "bg-indigo-600 text-white hover:bg-indigo-700 focus-visible:ring-indigo-600 shadow-sm shadow-indigo-600/20",
    accentTextClass: "text-indigo-700",
    accentBgSoftClass: "bg-indigo-50",
    accentBorderClass: "border-indigo-200",
    accentRingClass: "focus:ring-indigo-500",
    metricCallout: {
      value: "4.1 KB",
      label: "Edge-cached SDK with zero CLS impact",
    },
  },
};

export function isValidVariant(value: unknown): value is ExperimentVariant {
  return value === "A" || value === "B";
}

export function getStoredVariant(storage?: Storage): ExperimentVariant | null {
  const store = storage ?? (typeof window !== "undefined" ? window.localStorage : undefined);
  if (!store) return null;
  try {
    const raw = store.getItem(VARIANT_STORAGE_KEY);
    return isValidVariant(raw) ? raw : null;
  } catch {
    return null;
  }
}

export function storeVariant(variant: ExperimentVariant, storage?: Storage): void {
  const store = storage ?? (typeof window !== "undefined" ? window.localStorage : undefined);
  if (!store) return;
  try {
    store.setItem(VARIANT_STORAGE_KEY, variant);
  } catch {
    // Ignore storage errors in restricted contexts
  }
}

export function assignInitialVariant(
  storage?: Storage,
  randomFn: () => number = Math.random
): { variant: ExperimentVariant; source: "persisted" | "assigned" } {
  const existing = getStoredVariant(storage);
  if (existing) {
    return { variant: existing, source: "persisted" };
  }
  const assigned: ExperimentVariant = randomFn() < 0.5 ? "A" : "B";
  storeVariant(assigned, storage);
  return { variant: assigned, source: "assigned" };
}

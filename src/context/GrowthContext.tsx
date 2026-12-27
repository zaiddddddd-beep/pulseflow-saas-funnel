"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import type {
  ExperimentVariant,
  TelemetryEvent,
  TelemetryEventName,
  TelemetryPropertyValue,
  UtmParams,
} from "@/lib/types";
import { assignInitialVariant, storeVariant, VARIANTS, type VariantConfig } from "@/lib/experiments";
import {
  buildUtmQueryString,
  clearUtmParams,
  hasAnyUtm,
  loadUtmParams,
  parseUtmParams,
  persistUtmParams,
  SIMULATED_PAID_AD_UTM,
} from "@/lib/utm";
import { createTelemetryLogger, type TelemetryLogger } from "@/lib/telemetry";

interface GrowthContextValue {
  variant: ExperimentVariant;
  variantConfig: VariantConfig;
  setVariant: (next: ExperimentVariant) => void;
  utm: UtmParams;
  simulatePaidAdClick: () => void;
  resetUtm: () => void;
  events: TelemetryEvent[];
  trackEvent: (
    event: TelemetryEventName,
    properties?: Record<string, TelemetryPropertyValue>
  ) => void;
  clearEvents: () => void;
  isDrawerOpen: boolean;
  setIsDrawerOpen: (open: boolean) => void;
}

const GrowthContext = createContext<GrowthContextValue | null>(null);

interface GrowthProviderProps {
  children: React.ReactNode;
  initialVariant?: ExperimentVariant;
}

export function GrowthProvider({ children, initialVariant }: GrowthProviderProps) {
  const loggerRef = useRef<TelemetryLogger | null>(null);
  if (!loggerRef.current) {
    loggerRef.current = createTelemetryLogger();
  }

  const [variant, setVariantState] = useState<ExperimentVariant>(initialVariant ?? "A");
  const [utm, setUtm] = useState<UtmParams>({});
  const [events, setEvents] = useState<TelemetryEvent[]>([]);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const variantRef = useRef<ExperimentVariant>(variant);
  variantRef.current = variant;

  useEffect(() => {
    const logger = loggerRef.current;
    if (!logger) return;
    const unsubscribe = logger.subscribe((snapshot) => {
      setEvents(snapshot);
    });
    return unsubscribe;
  }, []);

  useEffect(() => {
    const logger = loggerRef.current;
    if (!logger) return;

    const assigned = initialVariant
      ? { variant: initialVariant, source: "persisted" as const }
      : assignInitialVariant();

    setVariantState(assigned.variant);
    variantRef.current = assigned.variant;

    const urlUtm =
      typeof window !== "undefined" ? parseUtmParams(window.location.search) : {};
    const mergedUtm = hasAnyUtm(urlUtm) ? persistUtmParams(urlUtm) : loadUtmParams();
    setUtm(mergedUtm);

    logger.track("ab_variant_assigned", assigned.variant, {
      experiment_id: "hero_value_prop_v1",
      assignment_source: assigned.source,
      variant_label: VARIANTS[assigned.variant].label,
    });

    if (hasAnyUtm(mergedUtm)) {
      logger.track("utm_captured", assigned.variant, {
        utm_source: mergedUtm.utm_source ?? null,
        utm_medium: mergedUtm.utm_medium ?? null,
        utm_campaign: mergedUtm.utm_campaign ?? null,
        utm_term: mergedUtm.utm_term ?? null,
        utm_content: mergedUtm.utm_content ?? null,
        capture_origin: hasAnyUtm(urlUtm) ? "url_query" : "session_storage",
      });
    }

    logger.track("page_view", assigned.variant, {
      path: typeof window !== "undefined" ? window.location.pathname : "/",
      has_utm: hasAnyUtm(mergedUtm),
      utm_source: mergedUtm.utm_source ?? "direct",
    });
  }, [initialVariant]);

  const trackEvent = useCallback(
    (
      event: TelemetryEventName,
      properties: Record<string, TelemetryPropertyValue> = {}
    ) => {
      loggerRef.current?.track(event, variantRef.current, properties);
    },
    []
  );

  const setVariant = useCallback((next: ExperimentVariant) => {
    setVariantState(next);
    variantRef.current = next;
    storeVariant(next);
    loggerRef.current?.track("ab_variant_assigned", next, {
      experiment_id: "hero_value_prop_v1",
      assignment_source: "manual_switcher",
      variant_label: VARIANTS[next].label,
    });
  }, []);

  const simulatePaidAdClick = useCallback(() => {
    const persisted = persistUtmParams(SIMULATED_PAID_AD_UTM);
    setUtm(persisted);

    if (typeof window !== "undefined" && window.history?.replaceState) {
      const nextUrl = `${window.location.pathname}${buildUtmQueryString(persisted)}${window.location.hash}`;
      window.history.replaceState({}, "", nextUrl);
    }

    loggerRef.current?.track("utm_captured", variantRef.current, {
      utm_source: persisted.utm_source ?? null,
      utm_medium: persisted.utm_medium ?? null,
      utm_campaign: persisted.utm_campaign ?? null,
      utm_term: persisted.utm_term ?? null,
      utm_content: persisted.utm_content ?? null,
      capture_origin: "simulated_paid_ad_click",
    });
  }, []);

  const resetUtm = useCallback(() => {
    clearUtmParams();
    setUtm({});
    if (typeof window !== "undefined" && window.history?.replaceState) {
      const cleanUrl = `${window.location.pathname}${window.location.hash}`;
      window.history.replaceState({}, "", cleanUrl);
    }
  }, []);

  const clearEvents = useCallback(() => {
    loggerRef.current?.clear();
  }, []);

  const value = useMemo<GrowthContextValue>(
    () => ({
      variant,
      variantConfig: VARIANTS[variant],
      setVariant,
      utm,
      simulatePaidAdClick,
      resetUtm,
      events,
      trackEvent,
      clearEvents,
      isDrawerOpen,
      setIsDrawerOpen,
    }),
    [
      variant,
      setVariant,
      utm,
      simulatePaidAdClick,
      resetUtm,
      events,
      trackEvent,
      clearEvents,
      isDrawerOpen,
    ]
  );

  return <GrowthContext.Provider value={value}>{children}</GrowthContext.Provider>;
}

export function useGrowth(): GrowthContextValue {
  const ctx = useContext(GrowthContext);
  if (!ctx) {
    throw new Error("useGrowth must be used within a GrowthProvider");
  }
  return ctx;
}

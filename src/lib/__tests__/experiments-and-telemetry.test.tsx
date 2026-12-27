import React from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import {
  assignInitialVariant,
  getStoredVariant,
  storeVariant,
  VARIANTS,
  VARIANT_STORAGE_KEY,
} from "../experiments";
import { createTelemetryLogger } from "../telemetry";
import { GrowthProvider } from "@/context/GrowthContext";
import { HeroSection } from "@/components/HeroSection";
import { GrowthToolbar } from "@/components/GrowthToolbar";
import { TelemetryDrawer } from "@/components/TelemetryDrawer";

describe("A/B Variant Persistence & Telemetry Logger", () => {
  beforeEach(() => {
    window.localStorage.clear();
    window.sessionStorage.clear();
  });

  it("assigns a deterministic initial variant and persists it to localStorage", () => {
    const first = assignInitialVariant(window.localStorage, () => 0.8);
    expect(first).toEqual({ variant: "B", source: "assigned" });
    expect(getStoredVariant(window.localStorage)).toBe("B");

    const second = assignInitialVariant(window.localStorage, () => 0.1);
    expect(second).toEqual({ variant: "B", source: "persisted" });

    storeVariant("A", window.localStorage);
    expect(window.localStorage.getItem(VARIANT_STORAGE_KEY)).toBe("A");
  });

  it("tracks structured events in reverse-chronological order and notifies subscribers", () => {
    const logger = createTelemetryLogger();
    const listener = vi.fn();
    const unsubscribe = logger.subscribe(listener);

    logger.track("page_view", "A", { path: "/" });
    logger.track("ab_variant_assigned", "B", { experiment_id: "hero_v1" });

    const events = logger.getEvents();
    expect(events).toHaveLength(2);
    expect(events[0]?.event).toBe("ab_variant_assigned");
    expect(events[0]?.variant).toBe("B");
    expect(events[1]?.event).toBe("page_view");
    expect(listener).toHaveBeenCalledTimes(2);

    logger.clear();
    expect(logger.getEvents()).toHaveLength(0);
    unsubscribe();
  });

  it("switches live hero copy between Variant A and B and streams events in TelemetryDrawer", () => {
    render(
      <GrowthProvider initialVariant="A">
        <HeroSection />
        <GrowthToolbar />
        <TelemetryDrawer />
      </GrowthProvider>
    );

    // Starts on Variant A (ROI-focused)
    expect(screen.getByText(VARIANTS.A.heroHighlight)).toBeInTheDocument();

    // Switch to Variant B (Speed-focused)
    fireEvent.click(screen.getByRole("button", { name: /Var B · Speed/i }));
    expect(screen.getByText(VARIANTS.B.heroHighlight)).toBeInTheDocument();
    expect(window.localStorage.getItem(VARIANT_STORAGE_KEY)).toBe("B");

    // Simulate paid ad click
    fireEvent.click(screen.getByRole("button", { name: /Simulate Paid Ad Click/i }));
    expect(screen.getByRole("button", { name: /UTM Active/i })).toBeInTheDocument();

    // Open Event Log drawer and verify structured telemetry entries
    fireEvent.click(screen.getByRole("button", { name: /Event Log/i }));
    expect(
      screen.getByRole("dialog", { name: /Live Analytics Telemetry Drawer/i })
    ).toBeInTheDocument();
    expect(screen.getAllByText("ab_variant_assigned").length).toBeGreaterThanOrEqual(2);
    expect(screen.getByText("utm_captured")).toBeInTheDocument();
  });
});

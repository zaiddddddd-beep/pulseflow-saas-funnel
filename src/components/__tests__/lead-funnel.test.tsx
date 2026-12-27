import React from "react";
import { beforeEach, describe, expect, it } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { GrowthProvider } from "@/context/GrowthContext";
import { LeadFunnel } from "@/components/LeadFunnel";
import { GrowthToolbar } from "@/components/GrowthToolbar";
import { getSavedLeads } from "@/lib/leadService";

describe("Multi-Step Lead Capture Funnel UI", () => {
  beforeEach(() => {
    window.localStorage.clear();
    window.sessionStorage.clear();
  });

  it("validates required fields at Step 1 before advancing", () => {
    render(
      <GrowthProvider initialVariant="A">
        <LeadFunnel />
      </GrowthProvider>
    );

    // Attempt to continue with empty email and no company size
    fireEvent.click(screen.getByRole("button", { name: /Continue/i }));
    expect(screen.getByText(/Work email is required/i)).toBeInTheDocument();
    expect(screen.getByText(/Select your company size/i)).toBeInTheDocument();

    // Invalid email format
    fireEvent.change(screen.getByLabelText(/Work Email/i), {
      target: { value: "not-an-email" },
    });
    fireEvent.click(screen.getByRole("button", { name: /Continue/i }));
    expect(screen.getByText(/Enter a valid work email address/i)).toBeInTheDocument();
  });

  it("completes all 3 steps, attaches simulated UTM & A/B variant metadata, and renders a structured lead receipt", async () => {
    render(
      <GrowthProvider initialVariant="B">
        <GrowthToolbar />
        <LeadFunnel />
      </GrowthProvider>
    );

    // Inject UTM parameters via toolbar
    fireEvent.click(screen.getByRole("button", { name: /Simulate Paid Ad Click/i }));

    // Step 1: Work Email + Company Size
    fireEvent.change(screen.getByLabelText(/Work Email/i), {
      target: { value: "maya@meridiancloud.io" },
    });
    fireEvent.click(screen.getByRole("radio", { name: "51-200" }));
    fireEvent.click(screen.getByRole("button", { name: /Continue/i }));

    // Step 2: Validation check then select channels + monthly spend
    fireEvent.click(screen.getByRole("button", { name: /Continue/i }));
    expect(
      screen.getByText(/Select at least one primary marketing channel/i)
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Paid Search" }));
    fireEvent.click(screen.getByRole("button", { name: "Organic SEO" }));
    fireEvent.click(screen.getByRole("radio", { name: "$50k - $150k / mo" }));
    fireEvent.click(screen.getByRole("button", { name: /Continue/i }));

    // Step 3: Select growth goal and submit
    fireEvent.click(
      screen.getByRole("radio", { name: "Attribute multi-touch paid spend" })
    );
    fireEvent.click(
      screen.getByRole("button", { name: /Generate Audit Receipt/i })
    );

    const receiptEl = await screen.findByTestId("lead-receipt");
    expect(receiptEl).toBeInTheDocument();
    expect(receiptEl.textContent).toContain("maya@meridiancloud.io");
    expect(receiptEl.textContent).toContain("q4_saas_attribution_nonbrand");
    expect(receiptEl.textContent).toContain('"variant": "B"');

    // Verify receipt was persisted to localStorage
    await waitFor(() => {
      const saved = getSavedLeads(window.localStorage);
      expect(saved).toHaveLength(1);
      expect(saved[0]?.attribution.variant).toBe("B");
      expect(saved[0]?.attribution.utm.utm_source).toBe("google");
    });
  });
});

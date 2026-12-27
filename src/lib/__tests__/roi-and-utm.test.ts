import { describe, expect, it, beforeEach } from "vitest";
import {
  calculateRoi,
  DEFAULT_ROI_INPUTS,
  formatCurrency,
  getEstimatedPlanCost,
} from "../roi";
import {
  buildUtmQueryString,
  clearUtmParams,
  hasAnyUtm,
  loadUtmParams,
  parseUtmParams,
  persistUtmParams,
  SIMULATED_PAID_AD_UTM,
} from "../utm";

describe("ROI Calculator Math", () => {
  it("calculates expected monthly lift, annual gain, and payback days for default inputs", () => {
    const res = calculateRoi(DEFAULT_ROI_INPUTS);

    // $25,000 / $2.50 CPC = 10,000 clicks
    expect(res.estimatedMonthlyClicks).toBe(10000);
    // 10,000 * 2.8% = 280 conversions
    expect(res.currentMonthlyConversions).toBe(280);
    // 2.8% * 1.24 = 3.47%
    expect(res.projectedConversionRate).toBe(3.47);
    expect(res.projectedMonthlyConversions).toBe(347);
    expect(res.monthlyRevenueLift).toBeGreaterThan(30000);
    expect(res.annualRevenueGain).toBe(res.monthlyRevenueLift * 12);
    expect(res.estimatedPlanCost).toBe(799);
    expect(res.paybackDays).toBeGreaterThanOrEqual(1);
    expect(res.netAnnualRoiPercent).toBeGreaterThan(100);
  });

  it("assigns plan cost tiers based on monthly ad spend", () => {
    expect(getEstimatedPlanCost(5000)).toBe(399);
    expect(getEstimatedPlanCost(25000)).toBe(799);
    expect(getEstimatedPlanCost(75000)).toBe(1499);
  });

  it("clamps extreme or non-finite inputs safely", () => {
    const res = calculateRoi({
      monthlyAdSpend: Number.NaN,
      currentConversionRate: -5,
      averageOrderValue: 9999999,
    });

    expect(res.estimatedMonthlyClicks).toBe(400); // clamped to $1000 / 2.5
    expect(res.monthlyRevenueLift).toBeGreaterThanOrEqual(0);
    expect(res.paybackDays).toBeGreaterThanOrEqual(1);
  });

  it("formats USD currency without decimal places", () => {
    expect(formatCurrency(384000)).toBe("$384,000");
  });
});

describe("UTM Parsing & Session Persistence", () => {
  beforeEach(() => {
    window.sessionStorage.clear();
  });

  it("parses all five standard UTM parameters and ignores unrelated query params", () => {
    const parsed = parseUtmParams(
      "?utm_source=linkedin&utm_medium=paid_social&utm_campaign=abm_q4&utm_term=saas_cro&utm_content=carousel_a&ref=ignored"
    );

    expect(parsed).toEqual({
      utm_source: "linkedin",
      utm_medium: "paid_social",
      utm_campaign: "abm_q4",
      utm_term: "saas_cro",
      utm_content: "carousel_a",
    });
    expect(hasAnyUtm(parsed)).toBe(true);
  });

  it("returns an empty object when no UTM parameters are present", () => {
    const parsed = parseUtmParams("?foo=bar");
    expect(parsed).toEqual({});
    expect(hasAnyUtm(parsed)).toBe(false);
  });

  it("persists and reloads UTM parameters via sessionStorage", () => {
    persistUtmParams(SIMULATED_PAID_AD_UTM, window.sessionStorage);
    const loaded = loadUtmParams(window.sessionStorage);

    expect(loaded).toEqual(SIMULATED_PAID_AD_UTM);

    clearUtmParams(window.sessionStorage);
    expect(loadUtmParams(window.sessionStorage)).toEqual({});
  });

  it("builds a clean query string from UTM params", () => {
    const qs = buildUtmQueryString({
      utm_source: "google",
      utm_medium: "cpc",
    });
    expect(qs).toBe("?utm_source=google&utm_medium=cpc");
  });
});

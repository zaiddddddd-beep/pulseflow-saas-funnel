import type { RoiInputs, RoiResult } from "./types";

export const DEFAULT_ROI_INPUTS: RoiInputs = {
  monthlyAdSpend: 25000,
  currentConversionRate: 2.8,
  averageOrderValue: 480,
};

/**
 * Transparent benchmark constants used for the PulseFlow ROI projection:
 * - Assumed blended CPC of $2.50 to estimate monthly paid clicks.
 * - Conservative 24% relative conversion rate lift from funnel experimentation & attribution.
 */
const ASSUMED_BLENDED_CPC = 2.5;
const RELATIVE_CONVERSION_LIFT = 0.24;

function clamp(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min;
  return Math.min(Math.max(value, min), max);
}

export function getEstimatedPlanCost(monthlyAdSpend: number): number {
  if (monthlyAdSpend >= 50000) return 1499;
  if (monthlyAdSpend >= 15000) return 799;
  return 399;
}

export function calculateRoi(rawInputs: RoiInputs): RoiResult {
  const monthlyAdSpend = clamp(rawInputs.monthlyAdSpend, 1000, 500000);
  const currentConversionRate = clamp(rawInputs.currentConversionRate, 0.2, 25);
  const averageOrderValue = clamp(rawInputs.averageOrderValue, 25, 25000);

  const estimatedMonthlyClicks = Math.round(monthlyAdSpend / ASSUMED_BLENDED_CPC);
  const currentMonthlyConversions =
    estimatedMonthlyClicks * (currentConversionRate / 100);
  const projectedConversionRate = Number(
    (currentConversionRate * (1 + RELATIVE_CONVERSION_LIFT)).toFixed(2)
  );
  const projectedMonthlyConversions =
    estimatedMonthlyClicks * (projectedConversionRate / 100);

  const incrementalConversions =
    projectedMonthlyConversions - currentMonthlyConversions;
  const monthlyRevenueLift = Math.round(incrementalConversions * averageOrderValue);
  const annualRevenueGain = monthlyRevenueLift * 12;

  const estimatedPlanCost = getEstimatedPlanCost(monthlyAdSpend);
  const annualPlanCost = estimatedPlanCost * 12;

  const paybackDays =
    monthlyRevenueLift > 0
      ? Math.max(1, Math.round((estimatedPlanCost / monthlyRevenueLift) * 30))
      : 0;

  const netAnnualRoiPercent =
    annualPlanCost > 0
      ? Math.round(((annualRevenueGain - annualPlanCost) / annualPlanCost) * 100)
      : 0;

  return {
    estimatedMonthlyClicks,
    currentMonthlyConversions: Math.round(currentMonthlyConversions),
    projectedMonthlyConversions: Math.round(projectedMonthlyConversions),
    projectedConversionRate,
    monthlyRevenueLift,
    annualRevenueGain,
    estimatedPlanCost,
    paybackDays,
    netAnnualRoiPercent,
  };
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatNumber(value: number): string {
  return new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0,
  }).format(value);
}

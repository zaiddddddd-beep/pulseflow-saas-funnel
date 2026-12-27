"use client";

import React, { useMemo, useRef, useState } from "react";
import { ArrowUpRight, Calculator, TrendingUp } from "lucide-react";
import {
  calculateRoi,
  DEFAULT_ROI_INPUTS,
  formatCurrency,
  formatNumber,
} from "@/lib/roi";
import type { RoiInputs } from "@/lib/types";
import { useGrowth } from "@/context/GrowthContext";

export function RoiCalculator() {
  const { variantConfig, trackEvent } = useGrowth();
  const [inputs, setInputs] = useState<RoiInputs>(DEFAULT_ROI_INPUTS);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const result = useMemo(() => calculateRoi(inputs), [inputs]);

  const handleInputChange = (field: keyof RoiInputs, value: number) => {
    const next: RoiInputs = { ...inputs, [field]: value };
    setInputs(next);

    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }
    debounceRef.current = setTimeout(() => {
      const computed = calculateRoi(next);
      trackEvent("roi_calculated", {
        monthly_ad_spend: next.monthlyAdSpend,
        current_cvr_pct: next.currentConversionRate,
        aov_usd: next.averageOrderValue,
        monthly_revenue_lift_usd: computed.monthlyRevenueLift,
        annual_revenue_gain_usd: computed.annualRevenueGain,
        payback_days: computed.paybackDays,
      });
    }, 350);
  };

  return (
    <section
      id="roi-calculator"
      className="border-y border-slate-200/80 bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-emerald-700">
              <Calculator className="h-3.5 w-3.5" aria-hidden="true" />
              Interactive ROI Model
            </p>
            <h2 className="mt-2.5 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
              Model your projected conversion lift before booking a call.
            </h2>
          </div>
          <p className="max-w-sm text-xs leading-relaxed text-slate-500">
            Assumes $2.50 blended CPC and a conservative 24% relative conversion lift from funnel optimization &amp; attribution routing.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Sliders Panel */}
          <div className="space-y-7 rounded-2xl border border-slate-200 bg-[#FAFAFA] p-6 sm:p-8 lg:col-span-7">
            {/* Monthly Ad Spend */}
            <div>
              <div className="flex items-baseline justify-between">
                <label
                  htmlFor="roi-ad-spend"
                  className="text-sm font-semibold text-slate-900"
                >
                  Monthly Paid Ad Spend
                </label>
                <span className="font-mono text-lg font-semibold text-slate-900">
                  {formatCurrency(inputs.monthlyAdSpend)}
                </span>
              </div>
              <input
                id="roi-ad-spend"
                type="range"
                min={2000}
                max={200000}
                step={1000}
                value={inputs.monthlyAdSpend}
                onChange={(e) =>
                  handleInputChange("monthlyAdSpend", Number(e.target.value))
                }
                className="pf-slider mt-3 w-full"
              />
              <div className="mt-1.5 flex justify-between font-mono text-[11px] text-slate-400">
                <span>$2k</span>
                <span>$50k</span>
                <span>$100k</span>
                <span>$200k</span>
              </div>
            </div>

            {/* Current Conversion Rate */}
            <div>
              <div className="flex items-baseline justify-between">
                <label
                  htmlFor="roi-cvr"
                  className="text-sm font-semibold text-slate-900"
                >
                  Current Landing Conversion Rate
                </label>
                <span className="font-mono text-lg font-semibold text-slate-900">
                  {inputs.currentConversionRate.toFixed(1)}%
                </span>
              </div>
              <input
                id="roi-cvr"
                type="range"
                min={0.5}
                max={10}
                step={0.1}
                value={inputs.currentConversionRate}
                onChange={(e) =>
                  handleInputChange(
                    "currentConversionRate",
                    Number(e.target.value)
                  )
                }
                className="pf-slider mt-3 w-full"
              />
              <div className="mt-1.5 flex justify-between font-mono text-[11px] text-slate-400">
                <span>0.5%</span>
                <span>3.0%</span>
                <span>6.0%</span>
                <span>10.0%</span>
              </div>
            </div>

            {/* Average Order Value */}
            <div>
              <div className="flex items-baseline justify-between">
                <label
                  htmlFor="roi-aov"
                  className="text-sm font-semibold text-slate-900"
                >
                  Average Order / Contract Value
                </label>
                <span className="font-mono text-lg font-semibold text-slate-900">
                  {formatCurrency(inputs.averageOrderValue)}
                </span>
              </div>
              <input
                id="roi-aov"
                type="range"
                min={100}
                max={5000}
                step={20}
                value={inputs.averageOrderValue}
                onChange={(e) =>
                  handleInputChange("averageOrderValue", Number(e.target.value))
                }
                className="pf-slider mt-3 w-full"
              />
              <div className="mt-1.5 flex justify-between font-mono text-[11px] text-slate-400">
                <span>$100</span>
                <span>$1,500</span>
                <span>$3,000</span>
                <span>$5,000</span>
              </div>
            </div>

            {/* Baseline Context Strip */}
            <div className="grid grid-cols-3 gap-3 rounded-xl border border-slate-200/80 bg-white p-4 text-center">
              <div>
                <div className="font-mono text-xs text-slate-400">Est. Clicks/mo</div>
                <div className="mt-1 font-mono text-sm font-semibold text-slate-900">
                  {formatNumber(result.estimatedMonthlyClicks)}
                </div>
              </div>
              <div>
                <div className="font-mono text-xs text-slate-400">Current Conv.</div>
                <div className="mt-1 font-mono text-sm font-semibold text-slate-900">
                  {formatNumber(result.currentMonthlyConversions)}/mo
                </div>
              </div>
              <div>
                <div className="font-mono text-xs text-slate-400">Projected CVR</div>
                <div className="mt-1 font-mono text-sm font-semibold text-emerald-700">
                  {result.projectedConversionRate.toFixed(2)}%
                </div>
              </div>
            </div>
          </div>

          {/* Output Summary Panel */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-900 bg-slate-900 p-6 text-white shadow-lg sm:p-8 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs uppercase tracking-wider text-slate-400">
                  Projected Impact
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-1 font-mono text-xs font-medium text-emerald-300">
                  <TrendingUp className="h-3.5 w-3.5" aria-hidden="true" />
                  +24% CVR Lift
                </span>
              </div>

              <div className="mt-6 border-b border-slate-800 pb-6">
                <p className="text-xs font-medium text-slate-400">
                  Projected Annual Revenue Gain
                </p>
                <p
                  data-testid="roi-annual-gain"
                  className="mt-1.5 font-mono text-4xl font-semibold tracking-tight text-white sm:text-5xl"
                >
                  {formatCurrency(result.annualRevenueGain)}
                </p>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-4">
                <div className="rounded-xl border border-slate-800 bg-slate-800/50 p-4">
                  <p className="text-xs text-slate-400">Monthly Lift</p>
                  <p
                    data-testid="roi-monthly-lift"
                    className="mt-1 font-mono text-xl font-semibold text-emerald-400"
                  >
                    +{formatCurrency(result.monthlyRevenueLift)}
                  </p>
                </div>

                <div className="rounded-xl border border-slate-800 bg-slate-800/50 p-4">
                  <p className="text-xs text-slate-400">Payback Period</p>
                  <p
                    data-testid="roi-payback-days"
                    className="mt-1 font-mono text-xl font-semibold text-white"
                  >
                    {result.paybackDays} {result.paybackDays === 1 ? "day" : "days"}
                  </p>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between rounded-xl border border-slate-800 px-4 py-3 text-xs">
                <span className="text-slate-400">
                  Est. Plan ({formatCurrency(result.estimatedPlanCost)}/mo)
                </span>
                <span className="font-mono font-semibold text-indigo-300">
                  {formatNumber(result.netAnnualRoiPercent)}% Net Annual ROI
                </span>
              </div>
            </div>

            <a
              href="#lead-funnel"
              className={`mt-8 inline-flex w-full items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900 ${variantConfig.ctaClasses}`}
            >
              <span>Lock In Your Custom Funnel Audit</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

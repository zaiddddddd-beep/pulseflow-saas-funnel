"use client";

import React from "react";
import { ArrowRight, CheckCircle2, FlaskConical, ShieldCheck, Sparkles } from "lucide-react";
import { useGrowth } from "@/context/GrowthContext";
import { hasAnyUtm } from "@/lib/utm";

const SOCIAL_PROOF_BRANDS = [
  { name: "Meridian Cloud", sector: "B2B Infra" },
  { name: "Kestrel Ops", sector: "DevTools" },
  { name: "Northstar Fin", sector: "FinTech" },
  { name: "Loomis Data", sector: "Analytics" },
  { name: "VantaGrid", sector: "Security" },
];

export function HeroSection() {
  const { variant, variantConfig, utm, simulatePaidAdClick } = useGrowth();
  const utmActive = hasAnyUtm(utm);

  return (
    <section id="top" className="relative overflow-hidden border-b border-slate-200/80 bg-white">
      {/* Subtle architectural grid lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#e2e8f033_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f033_1px,transparent_1px)] bg-[size:48px_48px]"
      />

      <div className="relative mx-auto max-w-6xl px-4 pb-20 pt-16 sm:px-6 sm:pt-24 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Column: Editorial Headline & CTAs */}
          <div className="lg:col-span-7">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-700 shadow-sm">
              <FlaskConical className={`h-3.5 w-3.5 ${variantConfig.accentTextClass}`} aria-hidden="true" />
              <span>{variantConfig.badgeText}</span>
              <span className="text-slate-300">|</span>
              <span className="font-mono text-[11px] text-slate-500">
                Active: Variant {variant}
              </span>
            </div>

            <h1 className="text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl lg:text-[54px] lg:leading-[1.08]">
              {variantConfig.heroHeadline}{" "}
              <span className={variantConfig.accentTextClass}>
                {variantConfig.heroHighlight}
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-600">
              {variantConfig.heroSubheadline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href={variant === "A" ? "#roi-calculator" : "#lead-funnel"}
                className={`inline-flex items-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${variantConfig.ctaClasses}`}
              >
                <span>{variantConfig.primaryCta}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={variant === "A" ? "#lead-funnel" : "#roi-calculator"}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50"
              >
                <span>{variantConfig.secondaryCta}</span>
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-500">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                Zero layout shift (CLS 0.00)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-slate-700" aria-hidden="true" />
                First-party session UTM persistence
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="h-4 w-4 text-indigo-600" aria-hidden="true" />
                Live telemetry inspector below
              </span>
            </div>
          </div>

          {/* Right Column: Live Attribution & Experiment Telemetry Card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_8px_30px_rgb(15,23,42,0.06)]">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-slate-400">
                    Live Session Telemetry
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-slate-900">
                    Attribution & Experiment Context
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 font-mono text-[11px] font-medium text-emerald-700">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  LIVE
                </span>
              </div>

              <div className="mt-4 space-y-3">
                <div className="flex items-center justify-between rounded-lg border border-slate-100 bg-slate-50/80 px-3.5 py-2.5">
                  <span className="text-xs font-medium text-slate-500">Experiment Bucket</span>
                  <span className="font-mono text-xs font-semibold text-slate-900">
                    {variantConfig.label}
                  </span>
                </div>

                <div className="flex items-center justify-between rounded-lg border border-slate-100 bg-slate-50/80 px-3.5 py-2.5">
                  <span className="text-xs font-medium text-slate-500">Key Benchmark</span>
                  <span className={`font-mono text-xs font-semibold ${variantConfig.accentTextClass}`}>
                    {variantConfig.metricCallout.value} · {variantConfig.metricCallout.label.split(" ").slice(0, 3).join(" ")}
                  </span>
                </div>

                <div className="rounded-lg border border-slate-200/90 bg-slate-900 p-3.5 text-slate-100">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] text-slate-400">
                      sessionStorage.utm_payload
                    </span>
                    {!utmActive && (
                      <button
                        type="button"
                        onClick={simulatePaidAdClick}
                        className="rounded bg-white/10 px-2 py-0.5 font-mono text-[11px] font-medium text-emerald-300 transition-colors hover:bg-white/20"
                      >
                        + Simulate Ad Click
                      </button>
                    )}
                  </div>
                  <pre className="mt-2 overflow-x-auto font-mono text-[11px] leading-relaxed text-slate-200">
                    {utmActive
                      ? JSON.stringify(utm, null, 2)
                      : JSON.stringify(
                          {
                            utm_source: "direct",
                            status: "waiting_for_paid_click",
                          },
                          null,
                          2
                        )}
                  </pre>
                </div>
              </div>

              <p className="mt-4 text-xs leading-relaxed text-slate-500">
                Toggle <strong className="font-medium text-slate-700">Variant A / B</strong> or simulate a paid ad click in the bottom-right toolbar to watch copy, CTAs, and telemetry update in real time.
              </p>
            </div>
          </div>
        </div>

        {/* Social Proof Bar */}
        <div className="mt-16 border-t border-slate-200/80 pt-10">
          <p className="text-center font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-slate-400">
            Trusted by growth &amp; revenue engineering teams at
          </p>
          <div className="mt-6 grid grid-cols-2 items-center gap-6 sm:grid-cols-3 lg:grid-cols-5">
            {SOCIAL_PROOF_BRANDS.map((brand) => (
              <div
                key={brand.name}
                className="flex flex-col items-center justify-center rounded-xl border border-slate-100 bg-slate-50/50 px-4 py-3 text-center"
              >
                <span className="text-sm font-semibold tracking-tight text-slate-800">
                  {brand.name}
                </span>
                <span className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-slate-400">
                  {brand.sector}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

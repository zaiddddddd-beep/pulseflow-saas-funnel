"use client";

import React from "react";
import { BarChart3, Gauge, GitBranch, Link2 } from "lucide-react";

export function FeatureBento() {
  return (
    <section id="features" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-indigo-600">
            Growth Architecture
          </p>
          <h2 className="mt-2.5 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
            Every conversion signal, captured without slowing down your funnel.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            Designed like an internal growth engineering stack: deterministic variant assignment, resilient UTM storage, and structured event telemetry out of the box.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-12">
          {/* Card 1: Multi-Touch UTM Persistence */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:col-span-7">
            <div>
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-200 bg-emerald-50 text-emerald-700">
                <Link2 className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-slate-900">
                First-Party UTM Persistence Across Navigation
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Standard analytics lose query parameters the moment a buyer clicks a pricing anchor or refreshes. PulseFlow captures all five UTM keys on landing, persists them in <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs text-slate-800">sessionStorage</code>, and attaches them directly to every lead receipt.
              </p>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-3 border-t border-slate-100 pt-5 font-mono text-xs">
              <div className="rounded-lg bg-slate-50 p-3">
                <div className="text-[10px] uppercase text-slate-400">Source</div>
                <div className="mt-1 font-semibold text-slate-800">google / cpc</div>
              </div>
              <div className="rounded-lg bg-slate-50 p-3">
                <div className="text-[10px] uppercase text-slate-400">Retention</div>
                <div className="mt-1 font-semibold text-emerald-700">99.4% intact</div>
              </div>
              <div className="rounded-lg bg-slate-50 p-3">
                <div className="text-[10px] uppercase text-slate-400">CRM Sync</div>
                <div className="mt-1 font-semibold text-slate-800">&lt; 120ms</div>
              </div>
            </div>
          </div>

          {/* Card 2: Zero-Flicker A/B Routing */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:col-span-5">
            <div>
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-200 bg-indigo-50 text-indigo-700">
                <GitBranch className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-slate-900">
                Deterministic A/B Experimentation
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Sticky bucket assignment in <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs text-slate-800">localStorage</code> ensures returning visitors see consistent messaging while every exposure event logs cleanly.
              </p>
            </div>

            <div className="mt-6 space-y-3 border-t border-slate-100 pt-5">
              <div>
                <div className="flex justify-between text-xs font-medium">
                  <span className="text-slate-700">Variant A (ROI Copy)</span>
                  <span className="font-mono text-emerald-700">4.62% CVR</span>
                </div>
                <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                  <div className="h-full w-[76%] rounded-full bg-emerald-500" />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-xs font-medium">
                  <span className="text-slate-700">Variant B (Speed Copy)</span>
                  <span className="font-mono text-indigo-700">4.18% CVR</span>
                </div>
                <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                  <div className="h-full w-[68%] rounded-full bg-indigo-500" />
                </div>
              </div>
            </div>
          </div>

          {/* Card 3: Step-Level Funnel Drop-Off Telemetry */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:col-span-5">
            <div>
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-100 text-slate-800">
                <BarChart3 className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-slate-900">
                Step-Level Drop-Off Telemetry
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Identify exactly which form field or qualification step causes high-intent prospects to bounce—with GA4 and PostHog-compatible JSON payloads.
              </p>
            </div>

            <div className="mt-6 space-y-2 border-t border-slate-100 pt-5 font-mono text-xs">
              <div className="flex items-center justify-between">
                <span className="text-slate-600">Step 1 · Work Email</span>
                <span className="font-semibold text-slate-900">100%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-600">Step 2 · Channels &amp; Spend</span>
                <span className="font-semibold text-slate-900">74%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-600">Step 3 · Qualified Receipt</span>
                <span className="font-semibold text-emerald-700">61%</span>
              </div>
            </div>
          </div>

          {/* Card 4: Core Web Vitals First */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:col-span-7">
            <div>
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-100 text-slate-800">
                <Gauge className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-slate-900">
                Engineered for 98+ Lighthouse &amp; Core Web Vitals
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Bloated third-party tag managers silently tax conversion rates by adding 800ms+ to Largest Contentful Paint. PulseFlow ships statically exported, edge-cached markup with zero blocking scripts.
              </p>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-4 border-t border-slate-100 pt-5">
              <div>
                <div className="font-mono text-2xl font-semibold text-slate-900">0.9s</div>
                <div className="mt-0.5 text-xs text-slate-500">Target LCP</div>
              </div>
              <div>
                <div className="font-mono text-2xl font-semibold text-emerald-700">0.00</div>
                <div className="mt-0.5 text-xs text-slate-500">Cumulative Layout Shift</div>
              </div>
              <div>
                <div className="font-mono text-2xl font-semibold text-indigo-700">18ms</div>
                <div className="mt-0.5 text-xs text-slate-500">Interaction to Next Paint</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

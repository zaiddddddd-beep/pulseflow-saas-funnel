"use client";

import React from "react";
import { Check, Minus, Quote } from "lucide-react";

interface ComparisonRow {
  capability: string;
  pulseflow: string;
  legacyTagManager: string;
  diyScripts: string;
}

const COMPARISON_ROWS: ComparisonRow[] = [
  {
    capability: "Zero-flicker A/B variant switching",
    pulseflow: "Native & sticky (localStorage)",
    legacyTagManager: "Client flicker (+350ms LCP)",
    diyScripts: "Manual cookie hacks",
  },
  {
    capability: "Multi-touch UTM session persistence",
    pulseflow: "Automatic across all routes",
    legacyTagManager: "Lost on client transitions",
    diyScripts: "Fragile query parsing",
  },
  {
    capability: "Step-level funnel drop-off telemetry",
    pulseflow: "Typed JSON events built-in",
    legacyTagManager: "Brittle CSS selector triggers",
    diyScripts: "Requires custom dataLayer",
  },
  {
    capability: "Core Web Vitals impact",
    pulseflow: "4.1 KB · CLS 0.00",
    legacyTagManager: "85–140 KB blocking scripts",
    diyScripts: "Unoptimized bundle bloat",
  },
  {
    capability: "Setup time to first live test",
    pulseflow: "10 minutes",
    legacyTagManager: "3–5 days (QA + tag publish)",
    diyScripts: "1–2 engineering sprints",
  },
];

const TESTIMONIALS = [
  {
    quote:
      "We were losing UTM attribution on 38% of paid search clicks before prospects reached our demo form. PulseFlow closed that gap in an afternoon and paid for itself in nine days.",
    author: "Hannah Lindqvist",
    role: "VP of Growth, Meridian Cloud",
    metric: "+27% attributed pipeline",
  },
  {
    quote:
      "Replacing our bloated tag manager with PulseFlow cut landing page LCP from 2.9s to 1.0s. Paid search conversion rate jumped immediately without touching ad creative.",
    author: "Devon Patel",
    role: "Head of Demand Gen, Kestrel Ops",
    metric: "-1.9s mobile LCP",
  },
  {
    quote:
      "Our marketers can inspect exact step-level drop-offs and test ROI vs. speed messaging without waiting two weeks for a backend sprint.",
    author: "Claire Takahashi",
    role: "Director of Revenue Ops, Northstar Fin",
    metric: "4.2x experiment velocity",
  },
];

export function ComparisonSection() {
  return (
    <section id="compare" className="border-t border-slate-200/80 bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-emerald-700">
            Side-by-Side Comparison
          </p>
          <h2 className="mt-2.5 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
            Why growth engineers switch from legacy tag managers
          </h2>
        </div>

        <div className="mt-10 overflow-x-auto rounded-2xl border border-slate-200">
          <table className="w-full min-w-[640px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50">
                <th className="px-5 py-4 font-semibold text-slate-700">Capability</th>
                <th className="bg-slate-900 px-5 py-4 font-semibold text-white">
                  PulseFlow
                </th>
                <th className="px-5 py-4 font-semibold text-slate-600">
                  Legacy Tag Managers
                </th>
                <th className="px-5 py-4 font-semibold text-slate-600">DIY Scripts</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white">
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.capability}>
                  <td className="px-5 py-4 font-medium text-slate-900">
                    {row.capability}
                  </td>
                  <td className="bg-emerald-50/40 px-5 py-4 font-medium text-slate-900">
                    <span className="inline-flex items-center gap-2">
                      <Check className="h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                      {row.pulseflow}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-slate-600">
                    <span className="inline-flex items-center gap-2">
                      <Minus className="h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
                      {row.legacyTagManager}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-slate-600">
                    <span className="inline-flex items-center gap-2">
                      <Minus className="h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
                      {row.diyScripts}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Testimonials */}
        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((item) => (
            <figure
              key={item.author}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#FAFAFA] p-6"
            >
              <div>
                <div className="flex items-center justify-between">
                  <Quote className="h-5 w-5 text-slate-400" aria-hidden="true" />
                  <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-700">
                    {item.metric}
                  </span>
                </div>
                <blockquote className="mt-4 text-sm leading-relaxed text-slate-700">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
              </div>
              <figcaption className="mt-6 border-t border-slate-200/80 pt-4">
                <div className="text-sm font-semibold text-slate-900">{item.author}</div>
                <div className="text-xs text-slate-500">{item.role}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

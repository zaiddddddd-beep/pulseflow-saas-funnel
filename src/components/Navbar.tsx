"use client";

import React from "react";
import { Activity, ArrowRight, Tag } from "lucide-react";
import { useGrowth } from "@/context/GrowthContext";
import { hasAnyUtm } from "@/lib/utm";

export function Navbar() {
  const { variant, variantConfig, utm, setIsDrawerOpen, events } = useGrowth();
  const utmActive = hasAnyUtm(utm);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-[#FAFAFA]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#top" className="flex items-center gap-2.5 text-slate-900">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-900 text-white">
            <Activity className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="text-base font-semibold tracking-tight">PulseFlow</span>
          <span className="hidden rounded-full border border-slate-200 bg-white px-2 py-0.5 font-mono text-[11px] font-medium text-slate-600 sm:inline-flex">
            Var {variant}
          </span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-7 text-sm font-medium text-slate-600 md:flex">
          <a href="#features" className="transition-colors hover:text-slate-900">
            Capabilities
          </a>
          <a href="#roi-calculator" className="transition-colors hover:text-slate-900">
            ROI Model
          </a>
          <a href="#compare" className="transition-colors hover:text-slate-900">
            Compare
          </a>
          <a href="#faq" className="transition-colors hover:text-slate-900">
            FAQ
          </a>
        </nav>

        <div className="flex items-center gap-2.5">
          {utmActive && (
            <button
              type="button"
              onClick={() => setIsDrawerOpen(true)}
              className="hidden items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-2.5 py-1 font-mono text-[11px] font-medium text-amber-800 transition-colors hover:bg-amber-100 lg:inline-flex"
              title="Active UTM session captured — click to inspect event log"
            >
              <Tag className="h-3 w-3" aria-hidden="true" />
              {utm.utm_source ?? "utm"} / {utm.utm_medium ?? "tracked"}
            </button>
          )}

          <button
            type="button"
            onClick={() => setIsDrawerOpen(true)}
            className="hidden rounded-lg border border-slate-200 bg-white px-3 py-1.5 font-mono text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 sm:inline-flex"
          >
            Events ({events.length})
          </button>

          <a
            href="#lead-funnel"
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${variantConfig.ctaClasses}`}
          >
            <span>Get Audit</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </header>
  );
}

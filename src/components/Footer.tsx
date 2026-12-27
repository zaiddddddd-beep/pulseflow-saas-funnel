"use client";

import React from "react";
import { Activity } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white pb-24 pt-12">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <div className="flex items-center gap-2 text-slate-900">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-slate-900 text-white">
              <Activity className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <span className="text-sm font-semibold tracking-tight">PulseFlow</span>
          </div>
          <p className="mt-2 text-xs text-slate-500">
            Growth Engineering Portfolio Case Study · Next.js 15, TypeScript, Tailwind CSS &amp; Vitest.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-slate-500">
          <a href="#features" className="hover:text-slate-900">
            Capabilities
          </a>
          <a href="#roi-calculator" className="hover:text-slate-900">
            ROI Model
          </a>
          <a href="#lead-funnel" className="hover:text-slate-900">
            3-Step Audit
          </a>
          <a href="#faq" className="hover:text-slate-900">
            FAQ
          </a>
        </div>
      </div>
    </footer>
  );
}

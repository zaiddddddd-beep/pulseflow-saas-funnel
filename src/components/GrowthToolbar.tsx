"use client";

import React from "react";
import { FlaskConical, MousePointerClick, Terminal, X } from "lucide-react";
import { useGrowth } from "@/context/GrowthContext";
import { hasAnyUtm } from "@/lib/utm";

export function GrowthToolbar() {
  const {
    variant,
    setVariant,
    utm,
    simulatePaidAdClick,
    resetUtm,
    events,
    setIsDrawerOpen,
  } = useGrowth();

  const utmActive = hasAnyUtm(utm);

  return (
    <aside
      aria-label="Growth Engineer Toolbar"
      className="fixed bottom-4 right-4 z-40 max-w-[calc(100vw-2rem)] rounded-2xl border border-slate-800 bg-slate-950/95 p-3 text-white shadow-2xl backdrop-blur-md"
    >
      <div className="flex flex-wrap items-center gap-2.5">
        {/* Variant Switcher */}
        <div className="flex items-center gap-1.5 rounded-xl bg-slate-900 p-1">
          <span className="hidden items-center gap-1 px-2 font-mono text-[10px] uppercase tracking-wider text-slate-400 sm:inline-flex">
            <FlaskConical className="h-3 w-3" aria-hidden="true" />
            A/B
          </span>
          <button
            type="button"
            onClick={() => setVariant("A")}
            aria-pressed={variant === "A"}
            className={`rounded-lg px-2.5 py-1.5 font-mono text-xs font-medium transition-colors ${
              variant === "A"
                ? "bg-emerald-600 text-white"
                : "text-slate-300 hover:bg-slate-800 hover:text-white"
            }`}
          >
            Var A · ROI
          </button>
          <button
            type="button"
            onClick={() => setVariant("B")}
            aria-pressed={variant === "B"}
            className={`rounded-lg px-2.5 py-1.5 font-mono text-xs font-medium transition-colors ${
              variant === "B"
                ? "bg-indigo-600 text-white"
                : "text-slate-300 hover:bg-slate-800 hover:text-white"
            }`}
          >
            Var B · Speed
          </button>
        </div>

        {/* Simulate Paid Ad Click / Reset UTM */}
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={simulatePaidAdClick}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 font-mono text-xs font-medium transition-colors ${
              utmActive
                ? "border-amber-500/40 bg-amber-500/15 text-amber-200 hover:bg-amber-500/25"
                : "border-slate-700 bg-slate-900 text-slate-200 hover:bg-slate-800"
            }`}
          >
            <MousePointerClick className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{utmActive ? "UTM Active" : "Simulate Paid Ad Click"}</span>
          </button>
          {utmActive && (
            <button
              type="button"
              onClick={resetUtm}
              aria-label="Clear UTM parameters"
              title="Clear UTM parameters"
              className="rounded-xl border border-slate-700 bg-slate-900 p-2 text-slate-400 transition-colors hover:bg-slate-800 hover:text-white"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>

        {/* Event Log Drawer Trigger */}
        <button
          type="button"
          onClick={() => setIsDrawerOpen(true)}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-white px-3 py-2 font-mono text-xs font-semibold text-slate-900 transition-colors hover:bg-slate-100"
        >
          <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Event Log</span>
          <span className="rounded-full bg-slate-900 px-1.5 py-0.5 text-[10px] text-white">
            {events.length}
          </span>
        </button>
      </div>
    </aside>
  );
}

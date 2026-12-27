"use client";

import React from "react";
import { Activity, Trash2, X } from "lucide-react";
import { useGrowth } from "@/context/GrowthContext";
import type { TelemetryEventName } from "@/lib/types";

const EVENT_BADGE_STYLES: Record<TelemetryEventName, string> = {
  page_view: "bg-slate-800 text-slate-200 border-slate-700",
  ab_variant_assigned: "bg-indigo-500/20 text-indigo-300 border-indigo-500/30",
  utm_captured: "bg-amber-500/20 text-amber-300 border-amber-500/30",
  roi_calculated: "bg-sky-500/20 text-sky-300 border-sky-500/30",
  funnel_step_completed: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
  funnel_step_abandoned: "bg-rose-500/20 text-rose-300 border-rose-500/30",
  lead_submitted: "bg-emerald-500/30 text-emerald-200 border-emerald-400/50",
};

export function TelemetryDrawer() {
  const { isDrawerOpen, setIsDrawerOpen, events, clearEvents } = useGrowth();

  if (!isDrawerOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Live Analytics Telemetry Drawer"
    >
      <div
        className="fixed inset-0"
        onClick={() => setIsDrawerOpen(false)}
        aria-hidden="true"
      />

      <div className="relative z-10 flex h-full w-full max-w-lg flex-col border-l border-slate-800 bg-slate-950 text-slate-100 shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-800 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-400">
              <Activity className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <h2 className="text-sm font-semibold text-white">
                Live Analytics Telemetry
              </h2>
              <p className="font-mono text-[11px] text-slate-400">
                GA4 / PostHog-compatible event stream ({events.length})
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={clearEvents}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-800 bg-slate-900 px-2.5 py-1.5 font-mono text-[11px] text-slate-300 transition-colors hover:bg-slate-800 hover:text-white"
            >
              <Trash2 className="h-3 w-3" aria-hidden="true" />
              Clear
            </button>
            <button
              type="button"
              onClick={() => setIsDrawerOpen(false)}
              aria-label="Close telemetry drawer"
              className="rounded-lg border border-slate-800 bg-slate-900 p-1.5 text-slate-400 transition-colors hover:bg-slate-800 hover:text-white"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="flex-1 space-y-3 overflow-y-auto p-5">
          {events.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-800 p-8 text-center">
              <p className="font-mono text-xs text-slate-400">
                No events recorded yet. Interact with the A/B switcher, ROI sliders, or 3-step funnel to stream live telemetry.
              </p>
            </div>
          ) : (
            events.map((evt) => (
              <article
                key={evt.id}
                className="rounded-xl border border-slate-800 bg-slate-900/70 p-3.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center rounded-md border px-2 py-0.5 font-mono text-[11px] font-semibold ${EVENT_BADGE_STYLES[evt.event]}`}
                  >
                    {evt.event}
                  </span>
                  <div className="flex items-center gap-2 font-mono text-[10px] text-slate-400">
                    <span>Var {evt.variant}</span>
                    <span>·</span>
                    <time dateTime={evt.timestamp}>
                      {new Date(evt.timestamp).toLocaleTimeString()}
                    </time>
                  </div>
                </div>
                <pre className="mt-2.5 overflow-x-auto rounded-lg bg-slate-950 p-2.5 font-mono text-[11px] leading-relaxed text-slate-300">
                  {JSON.stringify(evt.properties, null, 2)}
                </pre>
              </article>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

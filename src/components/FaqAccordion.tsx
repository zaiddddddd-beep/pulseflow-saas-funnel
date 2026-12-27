"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

interface FaqItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    question: "How does PulseFlow persist UTM parameters without third-party cookies?",
    answer:
      "On initial landing, PulseFlow parses utm_source, utm_medium, utm_campaign, utm_term, and utm_content from the URL query string and stores them in first-party sessionStorage. Even as a visitor navigates sections or interacts with the ROI calculator, the attribution payload remains intact and attaches to the final lead receipt.",
  },
  {
    question: "How is A/B variant assignment kept consistent across page reloads?",
    answer:
      "Each visitor is deterministically assigned Variant A or Variant B and persisted in localStorage. Every exposure and manual override emits a structured ab_variant_assigned event with the experiment ID and source so downstream analytics stay clean.",
  },
  {
    question: "Does the telemetry schema work with GA4, PostHog, or Segment?",
    answer:
      "Yes. All events (page_view, ab_variant_assigned, roi_calculated, funnel_step_completed, lead_submitted) follow a flat snake_case property convention with ISO-8601 timestamps, making them drop-in compatible with GA4 Measurement Protocol, PostHog, Amplitude, and Segment.",
  },
  {
    question: "Can this funnel run on static edge hosting like GitHub Pages or Cloudflare Pages?",
    answer:
      "Yes. PulseFlow is engineered for static export (zero server cold starts) with instant client-side validation, typed async lead receipts, and full technical SEO including JSON-LD SoftwareApplication metadata, sitemap.xml, and robots.txt.",
  },
];

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="border-t border-slate-200/80 py-20 sm:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-indigo-600">
            Technical &amp; Growth FAQ
          </p>
          <h2 className="mt-2.5 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
            Common questions from growth &amp; engineering teams
          </h2>
        </div>

        <div className="mt-10 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            return (
              <div key={item.question} className="px-6 py-5">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 text-left"
                >
                  <span className="text-sm font-semibold text-slate-900 sm:text-base">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-slate-500 transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-slate-900" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <p
                    id={panelId}
                    className="mt-3 pr-6 text-sm leading-relaxed text-slate-600"
                  >
                    {item.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

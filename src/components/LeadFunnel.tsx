"use client";

import React, { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Loader2,
  RotateCcw,
  Terminal,
} from "lucide-react";
import { useGrowth } from "@/context/GrowthContext";
import { submitLead } from "@/lib/leadService";
import type {
  CompanySize,
  GrowthGoal,
  LeadFormState,
  LeadReceipt,
  MarketingChannel,
  MonthlySpendTier,
} from "@/lib/types";
import { hasAnyUtm } from "@/lib/utm";
import {
  COMPANY_SIZES,
  GROWTH_GOALS,
  MARKETING_CHANNELS,
  MONTHLY_SPEND_TIERS,
  validateStep1,
  validateStep2,
  validateStep3,
} from "@/lib/validation";

const INITIAL_FORM: LeadFormState = {
  email: "",
  companySize: "",
  channels: [],
  monthlySpend: "",
  goal: "",
};

const STEP_LABELS = [
  "1. Work Profile",
  "2. Acquisition Mix",
  "3. Primary Goal",
] as const;

export function LeadFunnel() {
  const { variant, variantConfig, utm, trackEvent, setIsDrawerOpen } = useGrowth();

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [form, setForm] = useState<LeadFormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [receipt, setReceipt] = useState<LeadReceipt | null>(null);

  const toggleChannel = (channel: MarketingChannel) => {
    setForm((prev) => {
      const exists = prev.channels.includes(channel);
      return {
        ...prev,
        channels: exists
          ? prev.channels.filter((c) => c !== channel)
          : [...prev.channels, channel],
      };
    });
    setErrors((prev) => {
      const copy = { ...prev };
      delete copy.channels;
      return copy;
    });
  };

  const handleNext = () => {
    if (step === 1) {
      const result = validateStep1(form);
      if (!result.valid) {
        setErrors(result.errors);
        return;
      }
      setErrors({});
      trackEvent("funnel_step_completed", {
        step_number: 1,
        step_name: "work_profile",
        company_size: form.companySize,
      });
      setStep(2);
      return;
    }

    if (step === 2) {
      const result = validateStep2(form);
      if (!result.valid) {
        setErrors(result.errors);
        return;
      }
      setErrors({});
      trackEvent("funnel_step_completed", {
        step_number: 2,
        step_name: "acquisition_mix",
        channels: form.channels,
        monthly_spend: form.monthlySpend,
      });
      setStep(3);
    }
  };

  const handleBack = () => {
    trackEvent("funnel_step_abandoned", {
      from_step: step,
      to_step: step - 1,
      reason: "user_navigated_back",
    });
    setErrors({});
    setStep((prev) => (prev === 3 ? 2 : 1));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const result = validateStep3(form);
    if (!result.valid) {
      setErrors(result.errors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    trackEvent("funnel_step_completed", {
      step_number: 3,
      step_name: "goal_confirmation",
      goal: form.goal,
    });

    const response = await submitLead({
      email: form.email.trim(),
      companySize: form.companySize,
      channels: form.channels,
      monthlySpend: form.monthlySpend,
      goal: form.goal,
      variant,
      utm,
    });

    setIsSubmitting(false);

    if (!response.ok || !response.receipt) {
      setErrors(response.errors ?? { root: "Unable to process submission." });
      return;
    }

    setReceipt(response.receipt);
    trackEvent("lead_submitted", {
      lead_id: response.receipt.leadId,
      priority_score: response.receipt.priorityScore,
      status: response.receipt.status,
      company_size: response.receipt.companySize,
      monthly_spend: response.receipt.monthlySpend,
      has_paid_attribution: response.receipt.attribution.hasPaidAttribution,
      utm_source: response.receipt.attribution.utm.utm_source ?? "direct",
    });
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setErrors({});
    setReceipt(null);
    setStep(1);
  };

  const progressPct = receipt ? 100 : step === 1 ? 33 : step === 2 ? 66 : 100;

  return (
    <section id="lead-funnel" className="py-20 sm:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-indigo-600">
            Multi-Step Conversion Funnel
          </p>
          <h2 className="mt-2.5 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
            Get your tailored attribution &amp; CRO blueprint
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Three quick steps. Every step emits structured telemetry and attaches your live A/B variant and UTM session parameters.
          </p>
        </div>

        <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_8px_30px_rgb(15,23,42,0.05)] sm:p-8">
          {/* Progress Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between text-xs font-medium text-slate-500">
              {STEP_LABELS.map((label, idx) => {
                const stepNum = (idx + 1) as 1 | 2 | 3;
                const isActive = !receipt && step === stepNum;
                const isDone = Boolean(receipt) || step > stepNum;
                return (
                  <span
                    key={label}
                    className={`flex items-center gap-1.5 ${
                      isActive
                        ? "font-semibold text-slate-900"
                        : isDone
                          ? "text-emerald-700"
                          : "text-slate-400"
                    }`}
                  >
                    {isDone && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                    {label}
                  </span>
                );
              })}
            </div>
            <div
              role="progressbar"
              aria-valuenow={progressPct}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Funnel completion progress"
              className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-100"
            >
              <div
                className="h-full rounded-full bg-slate-900 transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>

          {receipt ? (
            <div data-testid="lead-receipt" className="space-y-6">
              <div className="flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50/70 p-4">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" />
                <div>
                  <h3 className="text-base font-semibold text-slate-900">
                    Lead Qualified &amp; Routed ({receipt.assignedPlaybook})
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">
                    Receipt <span className="font-mono font-medium text-slate-900">{receipt.leadId}</span> saved locally with Priority Score{" "}
                    <span className="font-mono font-semibold text-emerald-700">
                      {receipt.priorityScore}/100
                    </span>
                    .
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-950 p-4 text-slate-100">
                <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
                  <span className="font-mono text-xs text-slate-400">
                    Structured Lead Attribution Receipt (JSON)
                  </span>
                  <span className="rounded bg-emerald-500/20 px-2 py-0.5 font-mono text-[11px] text-emerald-300">
                    Variant {receipt.attribution.variant}
                  </span>
                </div>
                <pre className="mt-3 overflow-x-auto font-mono text-xs leading-relaxed text-slate-200">
                  {JSON.stringify(receipt, null, 2)}
                </pre>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setIsDrawerOpen(true)}
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-800 transition-colors hover:bg-slate-50"
                >
                  <Terminal className="h-4 w-4" aria-hidden="true" />
                  Inspect Event Log
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-slate-800"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  Submit Another Test Lead
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              {/* STEP 1 */}
              {step === 1 && (
                <div className="space-y-6">
                  <div>
                    <label
                      htmlFor="funnel-email"
                      className="block text-sm font-semibold text-slate-900"
                    >
                      Work Email
                    </label>
                    <input
                      id="funnel-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="alex@company.com"
                      value={form.email}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, email: e.target.value }));
                        setErrors((prev) => {
                          const copy = { ...prev };
                          delete copy.email;
                          return copy;
                        });
                      }}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? "funnel-email-error" : undefined}
                      className={`mt-2 block w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                        errors.email
                          ? "border-rose-400 focus:ring-rose-500"
                          : `border-slate-300 ${variantConfig.accentRingClass}`
                      }`}
                    />
                    {errors.email && (
                      <p id="funnel-email-error" role="alert" className="mt-1.5 text-xs font-medium text-rose-600">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <span className="block text-sm font-semibold text-slate-900">
                      Company Size
                    </span>
                    <div
                      role="radiogroup"
                      aria-label="Company Size"
                      className="mt-2.5 grid grid-cols-2 gap-2.5 sm:grid-cols-5"
                    >
                      {COMPANY_SIZES.map((size: CompanySize) => {
                        const selected = form.companySize === size;
                        return (
                          <button
                            key={size}
                            type="button"
                            role="radio"
                            aria-checked={selected}
                            onClick={() => {
                              setForm((prev) => ({ ...prev, companySize: size }));
                              setErrors((prev) => {
                                const copy = { ...prev };
                                delete copy.companySize;
                                return copy;
                              });
                            }}
                            className={`rounded-lg border px-3 py-2.5 text-center font-mono text-xs font-medium transition-all ${
                              selected
                                ? "border-slate-900 bg-slate-900 text-white"
                                : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50"
                            }`}
                          >
                            {size}
                          </button>
                        );
                      })}
                    </div>
                    {errors.companySize && (
                      <p role="alert" className="mt-1.5 text-xs font-medium text-rose-600">
                        {errors.companySize}
                      </p>
                    )}
                  </div>
                </div>
              )}

              {/* STEP 2 */}
              {step === 2 && (
                <div className="space-y-6">
                  <div>
                    <span className="block text-sm font-semibold text-slate-900">
                      Primary Marketing Channels{" "}
                      <span className="font-normal text-slate-500">(select all that apply)</span>
                    </span>
                    <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {MARKETING_CHANNELS.map((channel) => {
                        const active = form.channels.includes(channel);
                        return (
                          <button
                            key={channel}
                            type="button"
                            aria-pressed={active}
                            onClick={() => toggleChannel(channel)}
                            className={`flex items-center justify-between rounded-lg border px-3.5 py-2.5 text-left text-sm font-medium transition-all ${
                              active
                                ? "border-slate-900 bg-slate-900 text-white"
                                : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50"
                            }`}
                          >
                            <span>{channel}</span>
                            {active && <Check className="h-4 w-4" aria-hidden="true" />}
                          </button>
                        );
                      })}
                    </div>
                    {errors.channels && (
                      <p role="alert" className="mt-1.5 text-xs font-medium text-rose-600">
                        {errors.channels}
                      </p>
                    )}
                  </div>

                  <div>
                    <span className="block text-sm font-semibold text-slate-900">
                      Monthly Paid Acquisition Spend
                    </span>
                    <div
                      role="radiogroup"
                      aria-label="Monthly Paid Acquisition Spend"
                      className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2"
                    >
                      {MONTHLY_SPEND_TIERS.map((tier: MonthlySpendTier) => {
                        const selected = form.monthlySpend === tier;
                        return (
                          <button
                            key={tier}
                            type="button"
                            role="radio"
                            aria-checked={selected}
                            onClick={() => {
                              setForm((prev) => ({ ...prev, monthlySpend: tier }));
                              setErrors((prev) => {
                                const copy = { ...prev };
                                delete copy.monthlySpend;
                                return copy;
                              });
                            }}
                            className={`rounded-lg border px-3.5 py-2.5 text-left font-mono text-xs font-medium transition-all ${
                              selected
                                ? "border-slate-900 bg-slate-900 text-white"
                                : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50"
                            }`}
                          >
                            {tier}
                          </button>
                        );
                      })}
                    </div>
                    {errors.monthlySpend && (
                      <p role="alert" className="mt-1.5 text-xs font-medium text-rose-600">
                        {errors.monthlySpend}
                      </p>
                    )}
                  </div>
                </div>
              )}

              {/* STEP 3 */}
              {step === 3 && (
                <div className="space-y-6">
                  <div>
                    <span className="block text-sm font-semibold text-slate-900">
                      What is your #1 growth priority this quarter?
                    </span>
                    <div
                      role="radiogroup"
                      aria-label="Primary Growth Goal"
                      className="mt-2.5 space-y-2.5"
                    >
                      {GROWTH_GOALS.map((goal: GrowthGoal) => {
                        const selected = form.goal === goal;
                        return (
                          <button
                            key={goal}
                            type="button"
                            role="radio"
                            aria-checked={selected}
                            onClick={() => {
                              setForm((prev) => ({ ...prev, goal }));
                              setErrors((prev) => {
                                const copy = { ...prev };
                                delete copy.goal;
                                return copy;
                              });
                            }}
                            className={`flex w-full items-center justify-between rounded-lg border px-4 py-3 text-left text-sm font-medium transition-all ${
                              selected
                                ? "border-slate-900 bg-slate-900 text-white"
                                : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50"
                            }`}
                          >
                            <span>{goal}</span>
                            {selected && <Check className="h-4 w-4 shrink-0" aria-hidden="true" />}
                          </button>
                        );
                      })}
                    </div>
                    {errors.goal && (
                      <p role="alert" className="mt-1.5 text-xs font-medium text-rose-600">
                        {errors.goal}
                      </p>
                    )}
                  </div>

                  {/* Confirmation Summary */}
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs text-slate-600">
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                      Submission Summary &amp; Attached Metadata
                    </p>
                    <dl className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      <div>
                        <dt className="text-slate-400">Work Email</dt>
                        <dd className="font-medium text-slate-900">{form.email}</dd>
                      </div>
                      <div>
                        <dt className="text-slate-400">Company / Spend</dt>
                        <dd className="font-medium text-slate-900">
                          {form.companySize} · {form.monthlySpend}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-slate-400">A/B Experiment</dt>
                        <dd className="font-mono font-medium text-slate-900">
                          {variantConfig.label}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-slate-400">UTM Attribution</dt>
                        <dd className="font-mono font-medium text-slate-900">
                          {hasAnyUtm(utm)
                            ? `${utm.utm_source ?? "—"} / ${utm.utm_campaign ?? "—"}`
                            : "direct (no UTM)"}
                        </dd>
                      </div>
                    </dl>
                  </div>
                </div>
              )}

              {errors.root && (
                <p role="alert" className="mt-4 text-xs font-medium text-rose-600">
                  {errors.root}
                </p>
              )}

              {/* Navigation Footer */}
              <div className="mt-8 flex items-center justify-between border-t border-slate-100 pt-6">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={handleBack}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50"
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    Back
                  </button>
                ) : (
                  <span className="font-mono text-[11px] text-slate-400">
                    Step 1 of 3 · No credit card required
                  </span>
                )}

                {step < 3 ? (
                  <button
                    type="button"
                    onClick={handleNext}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-5 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${variantConfig.ctaClasses}`}
                  >
                    <span>Continue</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-60 ${variantConfig.ctaClasses}`}
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        Generating Receipt…
                      </>
                    ) : (
                      <>
                        <span>Generate Audit Receipt</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </>
                    )}
                  </button>
                )}
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

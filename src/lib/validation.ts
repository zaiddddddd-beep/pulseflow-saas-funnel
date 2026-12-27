import type {
  CompanySize,
  GrowthGoal,
  LeadFormState,
  LeadPayload,
  MarketingChannel,
  MonthlySpendTier,
} from "./types";
import { isValidVariant } from "./experiments";

export const COMPANY_SIZES: CompanySize[] = [
  "1-10",
  "11-50",
  "51-200",
  "201-500",
  "500+",
];

export const MARKETING_CHANNELS: MarketingChannel[] = [
  "Paid Search",
  "Paid Social",
  "Organic SEO",
  "Outbound / ABM",
  "Lifecycle Email",
  "Partner / Referral",
];

export const MONTHLY_SPEND_TIERS: MonthlySpendTier[] = [
  "< $10k / mo",
  "$10k - $50k / mo",
  "$50k - $150k / mo",
  "$150k+ / mo",
];

export const GROWTH_GOALS: GrowthGoal[] = [
  "Increase demo-to-close conversion",
  "Attribute multi-touch paid spend",
  "Ship A/B tests without eng bottlenecks",
  "Reduce CAC across paid channels",
];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export interface StepValidationResult {
  valid: boolean;
  errors: Record<string, string>;
}

export function validateStep1(state: Pick<LeadFormState, "email" | "companySize">): StepValidationResult {
  const errors: Record<string, string> = {};
  const trimmedEmail = state.email.trim();

  if (!trimmedEmail) {
    errors.email = "Work email is required.";
  } else if (!EMAIL_REGEX.test(trimmedEmail)) {
    errors.email = "Enter a valid work email address.";
  }

  if (!state.companySize || !COMPANY_SIZES.includes(state.companySize)) {
    errors.companySize = "Select your company size.";
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateStep2(
  state: Pick<LeadFormState, "channels" | "monthlySpend">
): StepValidationResult {
  const errors: Record<string, string> = {};

  if (!Array.isArray(state.channels) || state.channels.length === 0) {
    errors.channels = "Select at least one primary marketing channel.";
  } else if (!state.channels.every((ch) => MARKETING_CHANNELS.includes(ch))) {
    errors.channels = "One or more selected channels are invalid.";
  }

  if (!state.monthlySpend || !MONTHLY_SPEND_TIERS.includes(state.monthlySpend)) {
    errors.monthlySpend = "Select your approximate monthly ad spend.";
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateStep3(state: Pick<LeadFormState, "goal">): StepValidationResult {
  const errors: Record<string, string> = {};

  if (!state.goal || !GROWTH_GOALS.includes(state.goal)) {
    errors.goal = "Choose your primary growth goal.";
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateLeadPayload(body: unknown): {
  valid: boolean;
  errors: Record<string, string>;
  data?: LeadPayload;
} {
  if (!body || typeof body !== "object") {
    return { valid: false, errors: { root: "Invalid JSON payload." } };
  }

  const record = body as Record<string, unknown>;
  const email = typeof record.email === "string" ? record.email.trim() : "";
  const companySize = record.companySize as CompanySize | "";
  const channels = Array.isArray(record.channels)
    ? (record.channels as MarketingChannel[])
    : [];
  const monthlySpend = record.monthlySpend as MonthlySpendTier | "";
  const goal = record.goal as GrowthGoal | "";
  const variant = record.variant;

  const s1 = validateStep1({ email, companySize });
  const s2 = validateStep2({ channels, monthlySpend });
  const s3 = validateStep3({ goal });

  const errors: Record<string, string> = {
    ...s1.errors,
    ...s2.errors,
    ...s3.errors,
  };

  if (!isValidVariant(variant)) {
    errors.variant = "Experiment variant must be 'A' or 'B'.";
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors };
  }

  const rawUtm =
    record.utm && typeof record.utm === "object"
      ? (record.utm as Record<string, unknown>)
      : {};

  const utm = {
    ...(typeof rawUtm.utm_source === "string" && rawUtm.utm_source ? { utm_source: rawUtm.utm_source.slice(0, 120) } : {}),
    ...(typeof rawUtm.utm_medium === "string" && rawUtm.utm_medium ? { utm_medium: rawUtm.utm_medium.slice(0, 120) } : {}),
    ...(typeof rawUtm.utm_campaign === "string" && rawUtm.utm_campaign ? { utm_campaign: rawUtm.utm_campaign.slice(0, 120) } : {}),
    ...(typeof rawUtm.utm_term === "string" && rawUtm.utm_term ? { utm_term: rawUtm.utm_term.slice(0, 120) } : {}),
    ...(typeof rawUtm.utm_content === "string" && rawUtm.utm_content ? { utm_content: rawUtm.utm_content.slice(0, 120) } : {}),
  };

  return {
    valid: true,
    errors: {},
    data: {
      email,
      companySize: companySize as CompanySize,
      channels,
      monthlySpend: monthlySpend as MonthlySpendTier,
      goal: goal as GrowthGoal,
      variant: variant as "A" | "B",
      utm,
    },
  };
}

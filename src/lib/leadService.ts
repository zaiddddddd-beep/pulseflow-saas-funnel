import type { LeadPayload, LeadReceipt } from "./types";
import { hasAnyUtm } from "./utm";
import { validateLeadPayload } from "./validation";

export const LEADS_STORAGE_KEY = "pulseflow_submitted_leads_v1";

export interface LeadSubmissionResult {
  ok: boolean;
  receipt?: LeadReceipt;
  errors?: Record<string, string>;
}

function computePriorityScore(payload: LeadPayload): number {
  let score = 45;

  if (payload.monthlySpend === "$150k+ / mo") score += 30;
  else if (payload.monthlySpend === "$50k - $150k / mo") score += 22;
  else if (payload.monthlySpend === "$10k - $50k / mo") score += 14;
  else score += 6;

  if (payload.companySize === "500+" || payload.companySize === "201-500") {
    score += 15;
  } else if (payload.companySize === "51-200") {
    score += 10;
  } else {
    score += 5;
  }

  if (payload.channels.length >= 3) score += 6;
  if (hasAnyUtm(payload.utm)) score += 4;

  return Math.min(score, 100);
}

function pickPlaybook(payload: LeadPayload): string {
  switch (payload.goal) {
    case "Attribute multi-touch paid spend":
      return "Multi-Touch Paid Attribution Blueprint";
    case "Ship A/B tests without eng bottlenecks":
      return "Zero-Flicker Edge Experimentation Kit";
    case "Reduce CAC across paid channels":
      return "Paid CAC Recovery & Funnel Audit";
    case "Increase demo-to-close conversion":
    default:
      return "High-Intent Funnel Conversion Playbook";
  }
}

export function getSavedLeads(storage?: Storage): LeadReceipt[] {
  const store = storage ?? (typeof window !== "undefined" ? window.localStorage : undefined);
  if (!store) return [];
  try {
    const raw = store.getItem(LEADS_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as LeadReceipt[]) : [];
  } catch {
    return [];
  }
}

function saveLeadReceipt(receipt: LeadReceipt, storage?: Storage): void {
  const store = storage ?? (typeof window !== "undefined" ? window.localStorage : undefined);
  if (!store) return;
  try {
    const existing = getSavedLeads(store);
    const updated = [receipt, ...existing].slice(0, 25);
    store.setItem(LEADS_STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // Gracefully ignore storage errors
  }
}

/**
 * Client-side typed async lead submission service compatible with static hosting
 * (GitHub Pages). Validates payloads, persists receipts to localStorage, and
 * returns a structured attribution receipt.
 */
export async function submitLead(
  rawPayload: unknown,
  options?: { storage?: Storage; simulatedDelayMs?: number }
): Promise<LeadSubmissionResult> {
  const delay = options?.simulatedDelayMs ?? 280;
  if (delay > 0) {
    await new Promise((resolve) => setTimeout(resolve, delay));
  }

  const validation = validateLeadPayload(rawPayload);
  if (!validation.valid || !validation.data) {
    return {
      ok: false,
      errors: validation.errors,
    };
  }

  const payload = validation.data;
  const priorityScore = computePriorityScore(payload);
  const receipt: LeadReceipt = {
    leadId: `pf_lead_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
    receivedAt: new Date().toISOString(),
    status: priorityScore >= 70 ? "qualified" : "routed",
    priorityScore,
    assignedPlaybook: pickPlaybook(payload),
    email: payload.email,
    companySize: payload.companySize,
    channels: payload.channels,
    monthlySpend: payload.monthlySpend,
    goal: payload.goal,
    attribution: {
      variant: payload.variant,
      utm: payload.utm,
      hasPaidAttribution: hasAnyUtm(payload.utm),
    },
  };

  saveLeadReceipt(receipt, options?.storage);

  return {
    ok: true,
    receipt,
  };
}

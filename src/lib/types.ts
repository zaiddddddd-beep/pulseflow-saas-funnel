export type ExperimentVariant = "A" | "B";

export interface UtmParams {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_term?: string;
  utm_content?: string;
}

export type TelemetryEventName =
  | "page_view"
  | "ab_variant_assigned"
  | "utm_captured"
  | "roi_calculated"
  | "funnel_step_completed"
  | "funnel_step_abandoned"
  | "lead_submitted";

export type TelemetryPrimitive = string | number | boolean | null | undefined;
export type TelemetryPropertyValue = TelemetryPrimitive | string[];

export interface TelemetryEvent {
  id: string;
  event: TelemetryEventName;
  timestamp: string;
  variant: ExperimentVariant;
  properties: Record<string, TelemetryPropertyValue>;
}

export interface RoiInputs {
  monthlyAdSpend: number;
  currentConversionRate: number;
  averageOrderValue: number;
}

export interface RoiResult {
  estimatedMonthlyClicks: number;
  currentMonthlyConversions: number;
  projectedMonthlyConversions: number;
  projectedConversionRate: number;
  monthlyRevenueLift: number;
  annualRevenueGain: number;
  estimatedPlanCost: number;
  paybackDays: number;
  netAnnualRoiPercent: number;
}

export type CompanySize = "1-10" | "11-50" | "51-200" | "201-500" | "500+";

export type MarketingChannel =
  | "Paid Search"
  | "Paid Social"
  | "Organic SEO"
  | "Outbound / ABM"
  | "Lifecycle Email"
  | "Partner / Referral";

export type MonthlySpendTier =
  | "< $10k / mo"
  | "$10k - $50k / mo"
  | "$50k - $150k / mo"
  | "$150k+ / mo";

export type GrowthGoal =
  | "Increase demo-to-close conversion"
  | "Attribute multi-touch paid spend"
  | "Ship A/B tests without eng bottlenecks"
  | "Reduce CAC across paid channels";

export interface LeadFormState {
  email: string;
  companySize: CompanySize | "";
  channels: MarketingChannel[];
  monthlySpend: MonthlySpendTier | "";
  goal: GrowthGoal | "";
}

export interface LeadPayload {
  email: string;
  companySize: CompanySize;
  channels: MarketingChannel[];
  monthlySpend: MonthlySpendTier;
  goal: GrowthGoal;
  variant: ExperimentVariant;
  utm: UtmParams;
  roiSnapshot?: RoiResult;
}

export interface LeadReceipt {
  leadId: string;
  receivedAt: string;
  status: "qualified" | "routed";
  priorityScore: number;
  assignedPlaybook: string;
  email: string;
  companySize: CompanySize;
  channels: MarketingChannel[];
  monthlySpend: MonthlySpendTier;
  goal: GrowthGoal;
  attribution: {
    variant: ExperimentVariant;
    utm: UtmParams;
    hasPaidAttribution: boolean;
  };
}

# PulseFlow — High-Converting SaaS Landing Page & Multi-Step Conversion Funnel

A production-grade Growth Engineering & Frontend case study built with **Next.js 15 (App Router)**, **React 19**, **TypeScript (strict)**, **Tailwind CSS v3**, and **Vitest**, configured for zero-cold-start static export on **GitHub Pages** or **Vercel**.

## Growth & Frontend Engineering Highlights

| Capability | Implementation | Why It Matters for Growth |
| --- | --- | --- |
| **Live A/B Experimentation** | Sticky Variant A (ROI-focused, Emerald CTA) vs. Variant B (Speed-focused, Indigo CTA) persisted in `localStorage` with a live recruiter switcher | Eliminates experiment flicker and keeps messaging consistent across return visits |
| **UTM Attribution Persistence** | Parses `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content` on landing, persists to `sessionStorage`, and attaches them to lead receipts (plus a 1-click **Simulate Paid Ad Click** button) | Prevents attribution loss across anchor jumps and multi-step forms |
| **Interactive ROI Calculator** | Accessible sliders for Monthly Ad Spend, Current CVR, and AOV with real-time monthly lift, annual gain, and payback days calculation | Moves high-intent buyers from curiosity to quantified business case |
| **3-Step Lead Capture Funnel** | Step-level validation, progress bar, drop-off/back telemetry, and typed async lead receipt service (`src/lib/leadService.ts`) persisted in `localStorage` | Higher completion rates than monolithic forms, with granular step drop-off visibility |
| **Live Analytics Telemetry Drawer** | Slide-over inspector displaying GA4/PostHog-style structured events (`page_view`, `ab_variant_assigned`, `utm_captured`, `roi_calculated`, `funnel_step_completed`, `lead_submitted`) | Makes instrumentation auditable in real time |
| **Technical SEO & Core Web Vitals** | Full Open Graph & Twitter metadata, JSON-LD `SoftwareApplication` schema, static `sitemap.ts` & `robots.ts`, `next/font` swap loading, and static export (`output: 'export'`) | Fast LCP, zero CLS, and clean search indexing |

## Local Development

```bash
npm install
npm run dev
```

## Verification & Testing

```bash
# Run all Vitest unit and component tests
npm test

# Build static export (generates ./out)
npm run build
```

## Deployment

### GitHub Pages (Included Workflow)
This repository includes `.github/workflows/deploy.yml`, which runs `npm test`, builds the static export with `NEXT_PUBLIC_BASE_PATH="/<repo-name>"`, and deploys `./out` to GitHub Pages automatically on push to `main`.

### Vercel
Connect the repository in Vercel with default Next.js settings (`npm run build`). Leave `NEXT_PUBLIC_BASE_PATH` unset for root-domain hosting.

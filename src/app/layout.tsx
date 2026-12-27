import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { GrowthProvider } from "@/context/GrowthContext";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const SITE_URL = "https://pulseflow.example.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "PulseFlow — Revenue Attribution & Conversion Funnel Intelligence",
    template: "%s | PulseFlow",
  },
  description:
    "Unify multi-touch UTM attribution, live conversion funnel telemetry, and zero-flicker A/B testing so B2B SaaS growth teams turn paid traffic into predictable pipeline ROI.",
  keywords: [
    "SaaS conversion optimization",
    "UTM attribution",
    "A/B testing platform",
    "funnel analytics",
    "revenue attribution",
    "growth engineering",
  ],
  authors: [{ name: "PulseFlow Growth Engineering" }],
  creator: "PulseFlow",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "PulseFlow",
    title: "PulseFlow — Turn Paid Traffic Into Predictable Pipeline ROI",
    description:
      "Multi-touch UTM persistence, interactive ROI modeling, and live A/B experimentation built for modern SaaS growth teams.",
  },
  twitter: {
    card: "summary_large_image",
    title: "PulseFlow — Revenue Attribution & Conversion Funnel Intelligence",
    description:
      "Recover 24% more pipeline from existing ad spend with zero-flicker A/B testing and real-time UTM attribution.",
    creator: "@pulseflow_io",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
    },
  },
};

const softwareAppJsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "PulseFlow",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  url: SITE_URL,
  description:
    "Revenue attribution, multi-step funnel telemetry, and edge A/B experimentation platform for B2B SaaS growth teams.",
  offers: {
    "@type": "AggregateOffer",
    lowPrice: "399",
    highPrice: "1499",
    priceCurrency: "USD",
    offerCount: "3",
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    ratingCount: "148",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="font-sans antialiased selection:bg-slate-900 selection:text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareAppJsonLd) }}
        />
        <GrowthProvider>{children}</GrowthProvider>
      </body>
    </html>
  );
}

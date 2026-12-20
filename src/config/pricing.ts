export type StreamCount = 1 | 2;

export interface SubscriptionPlan {
  id: string;
  tierLabel: string;
  name: string;
  durationMonths: number;
  durationLabel: string;
  streams: StreamCount;
  /**
   * Editable GBP price. Review and confirm all UK retail pricing
   * prior to production publication.
   */
  priceGbp: number;
  highlighted?: boolean;
  badge?: string;
  features: string[];
}

export interface ResellerPackage {
  id: string;
  credits: number;
  title: string;
  /**
   * Editable GBP wholesale reseller package price.
   * Confirm pricing before launch.
   */
  priceGbp: number;
  highlighted?: boolean;
  badge?: string;
  features: string[];
}

/**
 * Editable UK Pricing Configuration (GBP £)
 * Change prices, plan names, durations, or features here and every
 * page (Homepage, Subscription, 4K IPTV, Free Trial, Checkout) updates automatically.
 */
export const PRICING_DISCLAIMER =
  "All prices are shown in GBP (£). Pricing and promotional discounts are configurable and should be confirmed against your current UK rate card prior to launch.";

const COMMON_FEATURES = [
  "UK Regional, Entertainment & Sports Categories",
  "On-Demand Films & Box-Set Library",
  "SD / HD / Full HD & 4K UHD Streams (where available)",
  "Electronic Programme Guide (EPG) Support",
  "Compatible with Firestick, Smart TV, Apple TV & Android",
  "UK-Focused Technical Setup Guidance",
  "No Long-Term Contract — Flexible Renewal",
];

export const SUBSCRIPTION_PLANS: SubscriptionPlan[] = [
  // 1 Stream Plans
  {
    id: "1m-1s",
    tierLabel: "[Basic Plan]",
    name: "Basic — 1 Month (1 Stream)",
    durationMonths: 1,
    durationLabel: "/ 1 Month",
    streams: 1,
    priceGbp: 9.99,
    features: ["1 Simultaneous Connection", ...COMMON_FEATURES],
  },
  {
    id: "3m-1s",
    tierLabel: "[Plus Plan]",
    name: "Plus — 3 Months (1 Stream)",
    durationMonths: 3,
    durationLabel: "/ 3 Months",
    streams: 1,
    priceGbp: 19.99,
    features: ["1 Simultaneous Connection", ...COMMON_FEATURES],
  },
  {
    id: "6m-1s",
    tierLabel: "[Premium Plan]",
    name: "Premium — 6 Months (1 Stream)",
    durationMonths: 6,
    durationLabel: "/ 6 Months",
    streams: 1,
    priceGbp: 32.99,
    badge: "Popular",
    features: ["1 Simultaneous Connection", ...COMMON_FEATURES],
  },
  {
    id: "12m-1s",
    tierLabel: "[Ultimate Plan]",
    name: "Ultimate — 12 Months (1 Stream)",
    durationMonths: 12,
    durationLabel: "/ 12 Months",
    streams: 1,
    priceGbp: 49.99,
    highlighted: true,
    badge: "Best Value",
    features: ["1 Simultaneous Connection", ...COMMON_FEATURES],
  },

  // 2 Streams Plans (Multi-Room UK Households)
  {
    id: "1m-2s",
    tierLabel: "[Basic Plan]",
    name: "Basic — 1 Month (2 Streams)",
    durationMonths: 1,
    durationLabel: "/ 1 Month",
    streams: 2,
    priceGbp: 18.99,
    features: ["2 Simultaneous Connections", ...COMMON_FEATURES],
  },
  {
    id: "3m-2s",
    tierLabel: "[Plus Plan]",
    name: "Plus — 3 Months (2 Streams)",
    durationMonths: 3,
    durationLabel: "/ 3 Months",
    streams: 2,
    priceGbp: 36.99,
    features: ["2 Simultaneous Connections", ...COMMON_FEATURES],
  },
  {
    id: "6m-2s",
    tierLabel: "[Premium Plan]",
    name: "Premium — 6 Months (2 Streams)",
    durationMonths: 6,
    durationLabel: "/ 6 Months",
    streams: 2,
    priceGbp: 54.99,
    badge: "Multi-Room",
    features: ["2 Simultaneous Connections", ...COMMON_FEATURES],
  },
  {
    id: "12m-2s",
    tierLabel: "[Ultimate Plan]",
    name: "Ultimate — 12 Months (2 Streams)",
    durationMonths: 12,
    durationLabel: "/ 12 Months",
    streams: 2,
    priceGbp: 74.99,
    highlighted: true,
    badge: "Best Value",
    features: ["2 Simultaneous Connections", ...COMMON_FEATURES],
  },
];

export const RESELLER_PACKAGES: ResellerPackage[] = [
  {
    id: "reseller-60",
    credits: 60,
    title: "60 CREDITS",
    priceGbp: 105,
    features: [
      "Full Web-Based Management Panel",
      "Create 1, 3, 6 & 12-Month UK Accounts",
      "Generate 24-Hour Customer Trials",
      "Credits Never Expire",
      "Dedicated UK Partner Onboarding",
    ],
  },
  {
    id: "reseller-120",
    credits: 120,
    title: "120 CREDITS",
    priceGbp: 195,
    highlighted: true,
    badge: "Most Popular",
    features: [
      "Full Web-Based Management Panel",
      "Lower Per-Credit Wholesale Rate",
      "Sub-Reseller Account Creation",
      "Instant Line Management & EPG Controls",
      "Priority UK Partner Support",
    ],
  },
  {
    id: "reseller-180",
    credits: 180,
    title: "180 CREDITS",
    priceGbp: 295,
    features: [
      "Enterprise Reseller Dashboard",
      "Best Wholesale Margin Tier",
      "Unlimited Trial Line Generation (Fair Use)",
      "Custom Bouquet & UK Category Templates",
      "Dedicated Account Assistance",
    ],
  },
];

export const RESELLER_CREDIT_RATES = [
  { duration: "1 Month Subscription", credits: 1 },
  { duration: "3 Months Subscription", credits: 3 },
  { duration: "6 Months Subscription", credits: 6 },
  { duration: "12 Months Subscription", credits: 12 },
];

export function formatGbp(amount: number): string {
  return new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "GBP",
    minimumFractionDigits: amount % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function getPlanById(planId: string | null | undefined): SubscriptionPlan | undefined {
  if (!planId) return undefined;
  return SUBSCRIPTION_PLANS.find((p) => p.id === planId);
}

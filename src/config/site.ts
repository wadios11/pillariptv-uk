export const siteConfig = {
  /**
   * Central brand & UK market configuration.
   * Update these fields once before going live — all pages, metadata,
   * structured data, legal policies, and support CTAs read from this file.
   */
  brandName: "Pillar IPTV UK",
  shortName: "Pillar IPTV",
  tagline: "UK IPTV Streaming Guides, Compatible Apps & Subscription Plans",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://pillariptv.uk",
  locale: "en_GB",
  country: "United Kingdom",
  countryCode: "GB",
  currency: "GBP",
  currencySymbol: "£",
  supportEmail: "support@pillariptv.uk",
  notificationEmail: "zulachiads1@gmail.com",
  analytics: {
    ga4MeasurementId:
      process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "G-V0BF94P72Y",
    gscVerificationToken:
      process.env.NEXT_PUBLIC_GSC_VERIFICATION ||
      "IRjU-HMFKMDWdwt6KwhdQRs7M83QAV-lKuRGuAVU-vc",
  },
  // Verified WhatsApp business number in international format (no + or spaces)
  whatsappNumber: "212722664673",
  whatsappDisplay: "+212 722 664 673",
  supportHours: "Daily, 08:00 – 23:00 GMT/BST (with out-of-hours ticket support)",
  promoCode: {
    code: "UK10",
    discountPercent: 10,
    label: 'Use promo code "UK10" for 10% OFF selected plans (verify eligibility at checkout)',
    active: true,
  },
  // Editable headline highlights — verify against your actual service capabilities before publishing
  serviceHighlights: {
    trialHours: 24,
    supportedResolutions: "SD / HD / Full HD / 4K UHD (where available)",
    deviceCountLabel: "All Major Streaming Devices",
    regionsCovered: ["England", "Scotland", "Wales", "Northern Ireland"],
  },
  navLinks: [
    { label: "Home", href: "/" },
    { label: "Subscription", href: "/subscription" },
    { label: "Channels", href: "/channels" },
    { label: "Free Trial", href: "/free-trial" },
    { label: "Reseller", href: "/reseller" },
    { label: "Installation", href: "/installation" },
    { label: "Blog", href: "/blog" },
    { label: "Contact Us", href: "/contact" },
  ],
  footerLinks: {
    quickLinks: [
      { label: "Home", href: "/" },
      { label: "Pricing & Plans", href: "/subscription" },
      { label: "UK Channels", href: "/channels" },
      { label: "24-Hour Free Trial", href: "/free-trial" },
      { label: "4K IPTV UK", href: "/4k-iptv" },
      { label: "Reseller Programme", href: "/reseller" },
    ],
    resources: [
      { label: "Installation Guides", href: "/installation" },
      { label: "UK IPTV Blog", href: "/blog" },
      { label: "FAQ Hub", href: "/faq" },
      { label: "About Us", href: "/about" },
      { label: "Contact & Support", href: "/contact" },
    ],
    legal: [
      { label: "Terms of Service", href: "/terms-of-service" },
      { label: "Privacy Policy (UK GDPR)", href: "/privacy-policy" },
      { label: "Refund Policy", href: "/refund-policy" },
    ],
  },
} as const;

export function getWhatsAppUrl(message: string): string {
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

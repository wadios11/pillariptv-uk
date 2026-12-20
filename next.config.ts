import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  async headers() {
    return [
      {
        source: "/images/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/fonts/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/:path*",
        headers: [
          {
            key: "Strict-Transport-Security",
            value: "max-age=31536000; includeSubDomains; preload",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      // Legacy / US reference page URLs -> UK equivalents (301 Permanent)
      { source: "/iptv-subscription-plans", destination: "/subscription", permanent: true },
      { source: "/iptv-subscription-service", destination: "/subscription", permanent: true },
      { source: "/iptv-subscription-usa", destination: "/subscription", permanent: true },
      { source: "/pricing", destination: "/subscription", permanent: true },
      { source: "/channels-list", destination: "/channels", permanent: true },
      { source: "/iptv-reseller-panel", destination: "/reseller", permanent: true },
      { source: "/iptv-reseller-package", destination: "/reseller", permanent: true },
      { source: "/iptv-reseller", destination: "/reseller", permanent: true },
      { source: "/installation-guide", destination: "/installation", permanent: true },
      { source: "/install-pillar-iptv", destination: "/installation", permanent: true },
      { source: "/pillariptv-setup-guide", destination: "/installation", permanent: true },
      { source: "/iptv-free-trial", destination: "/free-trial", permanent: true },
      { source: "/free-trial-iptv", destination: "/free-trial", permanent: true },
      { source: "/iptv-free-trial-usa", destination: "/free-trial", permanent: true },
      { source: "/iptv-4k", destination: "/4k-iptv", permanent: true },
      { source: "/pillariptv-blogs", destination: "/blog", permanent: true },
      { source: "/contact-us", destination: "/contact", permanent: true },
      { source: "/contact-pillar-iptv-usa", destination: "/contact", permanent: true },
      { source: "/contact-pillariptv", destination: "/contact", permanent: true },
      { source: "/about-us", destination: "/about", permanent: true },
      { source: "/about-pillar-iptv-usa", destination: "/about", permanent: true },
      { source: "/about-pillariptv", destination: "/about", permanent: true },
      { source: "/refund-policy-pillariptv", destination: "/refund-policy", permanent: true },
      { source: "/pillariptv-refund-policy", destination: "/refund-policy", permanent: true },

      // Reference root-level blog post slugs -> /blog/[uk-slug] (301 Permanent)
      { source: "/best-iptv-players-firestick", destination: "/blog/best-iptv-players-firestick-uk", permanent: true },
      { source: "/iptv-free-trial-guide", destination: "/blog/iptv-free-trial-guide-uk", permanent: true },
      { source: "/iptv-vs-netflix", destination: "/blog/iptv-vs-netflix-uk", permanent: true },
      { source: "/iptv-troubleshooting-guide", destination: "/blog/iptv-troubleshooting-guide", permanent: true },
      { source: "/how-to-setup-iptv-on-ibo-pro-player", destination: "/blog/how-to-setup-iptv-on-ibo-pro-player", permanent: true },
      { source: "/best-firestick-for-iptv", destination: "/blog/best-firestick-for-iptv-uk", permanent: true },
      { source: "/how-to-setup-iptv-on-samsung-smart-tv", destination: "/blog/how-to-setup-iptv-on-samsung-smart-tv-uk", permanent: true },
      { source: "/why-you-need-a-vpn-for-iptv", destination: "/blog/why-you-need-a-vpn-for-iptv-uk", permanent: true },
      { source: "/iptv-on-a-budget", destination: "/blog/iptv-on-a-budget-uk", permanent: true },
      { source: "/iptv-smarters-failed-to-authorize", destination: "/blog/iptv-smarters-failed-to-authorise", permanent: true },
      { source: "/iptv-buffering-fix-advanced-solutions", destination: "/blog/iptv-buffering-fix-advanced-solutions", permanent: true },
      { source: "/iptv-reseller-program", destination: "/blog/iptv-reseller-programme-uk", permanent: true },
      { source: "/iptv-reseller-usa", destination: "/blog/iptv-reseller-programme-uk", permanent: true },
      { source: "/hidden-costs-of-iptv", destination: "/blog/hidden-costs-of-iptv-uk", permanent: true },
      { source: "/iptv-epg-not-working-fix", destination: "/blog/iptv-epg-not-working-fix", permanent: true },
      { source: "/iptv-on-roku", destination: "/blog/iptv-on-roku-uk", permanent: true },
      { source: "/how-to-choose-best-iptv-provider-2027", destination: "/blog/how-to-choose-best-iptv-provider-uk-2027", permanent: true },
      { source: "/iptv-on-apple-tv", destination: "/blog/iptv-on-apple-tv-uk", permanent: true },
      { source: "/best-iptv-services-usa", destination: "/blog/best-iptv-services-uk", permanent: true },
      { source: "/best-iptv-players-for-firestick", destination: "/blog/top-7-iptv-players-firestick-uk", permanent: true },
      { source: "/fix-iptv-buffering", destination: "/blog/fix-iptv-buffering-uk", permanent: true },
      { source: "/iptv-subscription-cost", destination: "/blog/iptv-subscription-cost-uk", permanent: true },
      { source: "/install-iptv-on-firestick", destination: "/blog/install-iptv-on-firestick-uk", permanent: true },
      { source: "/how-to-choose-the-right-iptv-service", destination: "/blog/how-to-choose-the-right-iptv-service-uk", permanent: true },
      { source: "/how-to-identify-and-avoid-iptv-scams", destination: "/blog/how-to-identify-and-avoid-iptv-scams-uk", permanent: true },
      { source: "/how-to-legally-access-iptv-content", destination: "/blog/how-to-legally-access-iptv-content-uk", permanent: true },
      { source: "/best-iptv-apps-for-firestick-2026", destination: "/blog/best-iptv-apps-for-firestick-uk", permanent: true },
    ];
  },
};

export default nextConfig;

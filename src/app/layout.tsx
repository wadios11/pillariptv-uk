import type { Metadata } from "next";
import "./globals.css";
import { siteConfig } from "@/config/site";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { GoogleAnalytics } from "@/components/GoogleAnalytics";
import { buildOrganizationJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: `${siteConfig.brandName} — UK IPTV Plans, 24-Hour Free Trial & Setup Guides`,
    template: `%s | ${siteConfig.brandName}`,
  },
  description:
    "Explore UK IPTV subscription plans in GBP (£), 24-hour free trial options, device installation guides for Firestick and Smart TVs, and UK streaming tutorials.",
  robots: {
    index: true,
    follow: true,
  },
  ...(siteConfig.analytics.gscVerificationToken
    ? {
        verification: {
          google: siteConfig.analytics.gscVerificationToken,
        },
      }
    : {}),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const orgJsonLd = buildOrganizationJsonLd();

  return (
    <html lang="en-GB">
      <head>
        <link
          rel="preload"
          href="/fonts/gruppo-400.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/karla-variable.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/images/hero-showcase.webp"
          as="image"
          type="image/webp"
          fetchPriority="high"
        />
      </head>
      <body className="min-h-screen bg-[#0c0c0c] text-[#d1d1d1] antialiased selection:bg-[#25c96f]/30 selection:text-white">
        <GoogleAnalytics measurementId={siteConfig.analytics.ga4MeasurementId} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-[#25c96f] focus:px-4 focus:py-2 focus:text-black focus:font-semibold"
        >
          Skip to main content
        </a>
        <Header />
        <main id="main-content" className="min-h-[70vh]">
          {children}
        </main>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}

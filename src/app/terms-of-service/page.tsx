import React from "react";
import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata = buildMetadata({
  title: "Terms of Service — Pillar IPTV UK",
  description:
    "Terms of Service governing access to Pillar IPTV UK websites, guides, trial requests and GBP subscription services in the United Kingdom.",
  path: "/terms-of-service",
});

export default function TermsOfServicePage() {
  return (
    <section className="py-14">
      <div className="mx-auto max-w-[900px] px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { name: "Home", path: "/" },
            { name: "Terms of Service", path: "/terms-of-service" },
          ]}
        />

        <article className="dark-card p-6 sm:p-10 space-y-7 text-sm leading-relaxed text-[#c6cbd2]">
          <header className="border-b border-white/10 pb-6">
            <h1 className="font-display text-4xl font-semibold text-white">
              Terms of Service
            </h1>
            <p className="mt-2 text-xs text-[#8e95a0]">
              Last updated: 20/12/2026 · Jurisdiction: England and Wales (United Kingdom)
            </p>
          </header>

          <section className="space-y-2">
            <h2 className="font-display text-2xl font-semibold text-white">
              1. Introduction &amp; Acceptance
            </h2>
            <p>
              Welcome to {siteConfig.brandName} ({siteConfig.siteUrl}). By accessing this
              website, reading our setup guides, requesting a 24-hour evaluation trial, or
              enquiring about a subscription plan, you agree to be bound by these Terms of
              Service. If you do not agree with any part of these terms, please refrain
              from using the site or services.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-2xl font-semibold text-white">
              2. Scope of Service &amp; Verification
            </h2>
            <p>
              {siteConfig.brandName} provides informational resources, UK device setup
              documentation, and subscription management guidance. All retail pricing
              displayed in GBP (£) is subject to confirmation prior to payment. Users
              must be at least 18 years of age to place an order.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-2xl font-semibold text-white">
              3. Fair Usage Policy &amp; Account Limits
            </h2>
            <p>
              Subscriptions are licensed strictly for personal, non-commercial household
              viewing up to the simultaneous stream limit of the selected plan (1 Stream
              or 2 Streams). Account sharing beyond your stream allowance, automated
              scraping, or unauthorised restreaming may result in immediate suspension
              without refund.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-2xl font-semibold text-white">
              4. Pricing, Billing &amp; Refunds
            </h2>
            <p>
              All prices are quoted in Pounds Sterling (GBP £). We encourage every UK
              customer to request a free 24-hour trial before purchasing. Refunds are
              governed by our{" "}
              <Link href="/refund-policy" className="text-[#25c96f] hover:underline">
                Refund Policy
              </Link>{" "}
              and nothing in these terms affects your statutory rights under the UK
              Consumer Rights Act 2015.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-2xl font-semibold text-white">
              5. Service Availability &amp; Third-Party Hardware
            </h2>
            <p>
              Streaming performance depends on factors outside our control, including your
              UK broadband provider, home Wi-Fi environment, third-party IPTV player apps
              (such as TiviMate, OTT Navigator or IBO Pro Player) and regional network
              conditions. Channel categories and on-demand titles may be updated or
              modified without prior notice.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-2xl font-semibold text-white">
              6. Intellectual Property &amp; UK Legal Compliance
            </h2>
            <p>
              All original website copy, layout, graphics and branding remain the property
              of {siteConfig.brandName}. Third-party device and app names (such as Amazon
              Fire TV, Samsung, LG, Apple TV, TiviMate and Roku) are trademarks of their
              respective owners and are referenced solely for compatibility guidance.
              Users in the United Kingdom are solely responsible for complying with the
              Copyright, Designs and Patents Act 1988 and UK TV Licensing requirements
              where applicable.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-2xl font-semibold text-white">
              7. Governing Law &amp; Contact
            </h2>
            <p>
              These Terms of Service are governed by and construed in accordance with the
              laws of England and Wales. Questions regarding these terms may be sent to{" "}
              <a
                href={`mailto:${siteConfig.supportEmail}`}
                className="text-[#25c96f] hover:underline"
              >
                {siteConfig.supportEmail}
              </a>
              .
            </p>
          </section>
        </article>
      </div>
    </section>
  );
}

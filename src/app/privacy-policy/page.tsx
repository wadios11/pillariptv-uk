import React from "react";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata = buildMetadata({
  title: "Privacy Policy (UK GDPR) — Pillar IPTV UK",
  description:
    "How Pillar IPTV UK collects, processes and protects personal data in compliance with UK GDPR and the Data Protection Act 2018.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <section className="py-14">
      <div className="mx-auto max-w-[900px] px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { name: "Home", path: "/" },
            { name: "Privacy Policy", path: "/privacy-policy" },
          ]}
        />

        <article className="dark-card p-6 sm:p-10 space-y-7 text-sm leading-relaxed text-[#c6cbd2]">
          <header className="border-b border-white/10 pb-6">
            <h1 className="font-display text-4xl font-semibold text-white">
              Privacy Policy (UK GDPR)
            </h1>
            <p className="mt-2 text-xs text-[#8e95a0]">
              Last updated: 20/12/2026 · Compliant with UK GDPR &amp; Data Protection Act 2018
            </p>
          </header>

          <section className="space-y-2">
            <h2 className="font-display text-2xl font-semibold text-white">
              1. Information We Collect
            </h2>
            <p>
              When you submit a contact enquiry, request a 24-hour UK free trial, or
              enquire about a subscription or reseller account, we collect only the
              information you actively provide: your name, email address, device type, UK
              region preference, and message content. We do not collect or store raw
              payment card numbers on this website.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-2xl font-semibold text-white">
              2. Lawful Basis &amp; Purpose of Processing
            </h2>
            <p>
              Under Article 6 of the UK GDPR, we process your personal data to respond to
              your pre-contractual enquiries, deliver requested trial or subscription
              support, maintain site security, and comply with UK legal obligations.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-2xl font-semibold text-white">
              3. Cookies &amp; Analytics
            </h2>
            <p>
              This website uses strictly necessary technical functionality for page
              delivery and form submission, as well as Google Analytics 4 (with IP
              anonymisation enabled) to understand aggregate UK traffic and page
              performance. You may opt out of Google Analytics via your browser cookie
              settings or Google&apos;s official opt-out add-on. We never sell your
              personal information to third-party data brokers.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-2xl font-semibold text-white">
              4. Data Security &amp; Retention
            </h2>
            <p>
              All traffic between your browser and {siteConfig.brandName} is protected via
              HTTPS/TLS encryption. Support and enquiry records are retained only for as
              long as reasonably necessary to resolve your request and satisfy UK
              accounting or legal obligations.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-2xl font-semibold text-white">
              5. Your UK Data Protection Rights
            </h2>
            <p>
              Under the UK GDPR and Data Protection Act 2018, you have the right to
              request access to your personal data, rectification of inaccurate details,
              erasure (&ldquo;right to be forgotten&rdquo;), restriction of processing,
              and data portability. You also have the right to lodge a complaint with the
              Information Commissioner&apos;s Office (ICO) in the UK.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-2xl font-semibold text-white">
              6. Contact Our Data Privacy Desk
            </h2>
            <p>
              To exercise any of your UK GDPR rights, email{" "}
              <a
                href={`mailto:${siteConfig.supportEmail}`}
                className="text-[#25c96f] hover:underline"
              >
                {siteConfig.supportEmail}
              </a>{" "}
              with the subject line &ldquo;UK Privacy Request&rdquo;.
            </p>
          </section>
        </article>
      </div>
    </section>
  );
}

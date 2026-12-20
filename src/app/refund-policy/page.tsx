import React from "react";
import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata = buildMetadata({
  title: "Refund Policy — Pillar IPTV UK",
  description:
    "Clear UK refund policy for Pillar IPTV UK covering our 24-hour free trial evaluation, refund eligibility window and support resolution steps.",
  path: "/refund-policy",
});

export default function RefundPolicyPage() {
  return (
    <section className="py-14">
      <div className="mx-auto max-w-[900px] px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { name: "Home", path: "/" },
            { name: "Refund Policy", path: "/refund-policy" },
          ]}
        />

        <article className="dark-card p-6 sm:p-10 space-y-7 text-sm leading-relaxed text-[#c6cbd2]">
          <header className="border-b border-white/10 pb-6">
            <h1 className="font-display text-4xl font-semibold text-white">
              Refund Policy
            </h1>
            <p className="mt-2 text-xs text-[#8e95a0]">
              Last updated: 20/12/2026 · United Kingdom (GBP £)
            </p>
          </header>

          <section className="space-y-2">
            <h2 className="font-display text-2xl font-semibold text-white">
              1. Test First With Our 24-Hour Free Trial
            </h2>
            <p>
              Before purchasing any subscription, we strongly encourage every UK viewer to
              request our{" "}
              <Link href="/free-trial" className="text-[#25c96f] hover:underline">
                free 24-hour evaluation trial
              </Link>
              . This allows you to verify picture quality, EPG alignment and compatibility
              with your UK broadband and streaming hardware at zero cost.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-2xl font-semibold text-white">
              2. Refund Eligibility Window
            </h2>
            <p>
              If a newly activated subscription fails to work due to a verified service-side
              fault that our UK technical support team cannot resolve within 24 hours of
              activation, you may request a refund within 24 hours of purchase. Nothing in
              this policy limits any non-excludable statutory rights under the UK Consumer
              Rights Act 2015 for faulty digital content.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-2xl font-semibold text-white">
              3. User-Side &amp; Third-Party Exclusions
            </h2>
            <p>
              Refunds are not normally issued for issues caused by incompatible legacy
              hardware (such as unsupported MAG boxes or locked operating systems), local
              home Wi-Fi dropouts, insufficient broadband speed below 15 Mbps, UK ISP
              parental/web filters left enabled, or third-party app developer activation
              fees (such as IBO Pro Player or TiviMate Premium).
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-2xl font-semibold text-white">
              4. How to Request Support or a Refund
            </h2>
            <p>
              Contact our official UK support desk via{" "}
              <Link href="/contact" className="text-[#25c96f] hover:underline">
                our Contact page
              </Link>{" "}
              or email{" "}
              <a
                href={`mailto:${siteConfig.supportEmail}`}
                className="text-[#25c96f] hover:underline"
              >
                {siteConfig.supportEmail}
              </a>{" "}
              with your order reference ID, device model, and a brief description of the
              issue. Approved GBP refunds are returned to the original payment method
              within 5–10 UK working days (less any non-refundable third-party processor
              fees where disclosed at checkout).
            </p>
          </section>
        </article>
      </div>
    </section>
  );
}

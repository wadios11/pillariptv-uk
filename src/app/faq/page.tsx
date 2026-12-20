import React from "react";
import { buildMetadata, buildFaqJsonLd } from "@/lib/seo";
import { EXTENDED_FAQS } from "@/config/faq";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqFilterClient } from "@/components/FaqFilterClient";
import { TrialCtaBanner } from "@/components/TrialCtaBanner";

export const metadata = buildMetadata({
  title: "UK IPTV FAQ — Pricing, Firestick Setup, VPNs & UK Compliance",
  description:
    "Clear answers to common UK IPTV questions covering GBP pricing, 24-hour free trials, Firestick & Smart TV installation, UK broadband speeds, EPG timing and legality.",
  path: "/faq",
  keywords: ["IPTV UK FAQ", "is IPTV legal in UK", "IPTV broadband speed UK"],
});

export default function FaqPage() {
  const faqJsonLd = buildFaqJsonLd(EXTENDED_FAQS);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <section className="page-header-ambient border-b border-white/10 py-14">
        <div className="mx-auto max-w-[960px] px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "FAQ", path: "/faq" },
            ]}
          />
          <div className="text-center">
            <h1 className="font-display text-4xl font-semibold text-white sm:text-5xl">
              UK IPTV <span className="text-[#25c96f]">Frequently Asked Questions</span>
            </h1>
            <p className="mx-auto mt-3 max-w-2xl text-base text-[#c6cbd2]">
              Straightforward British answers on GBP (£) billing, 24-hour trials,
              Firestick &amp; Smart TV setup, UK regional TV, and broadband performance.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14">
        <div className="mx-auto max-w-[960px] px-4 sm:px-6 lg:px-8">
          <FaqFilterClient />
        </div>
      </section>

      <TrialCtaBanner />
    </>
  );
}

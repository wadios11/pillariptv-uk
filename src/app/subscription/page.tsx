import React from "react";
import Link from "next/link";
import { Tv, Smartphone, Laptop, Cast, Monitor, Cpu, CheckCircle2 } from "lucide-react";
import { buildMetadata, buildFaqJsonLd } from "@/lib/seo";
import { HOME_FAQS } from "@/config/faq";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PricingSection } from "@/components/PricingSection";
import { FaqAccordion } from "@/components/FaqAccordion";
import { TrialCtaBanner } from "@/components/TrialCtaBanner";

export const metadata = buildMetadata({
  title: "UK IPTV Subscription Plans & GBP Pricing",
  description:
    "Compare flexible UK IPTV subscription plans in GBP (£) across 1-Stream and 2-Stream tiers. Compatible with Firestick, Samsung & LG Smart TVs, Apple TV and Android.",
  path: "/subscription",
  keywords: [
    "IPTV subscription UK",
    "UK IPTV pricing GBP",
    "Best IPTV subscription UK",
    "IPTV plans UK",
  ],
});

const SUBSCRIPTION_FAQS = HOME_FAQS.filter(
  (f) => f.category === "Pricing & Trial" || f.category === "Devices & Setup"
);

const COMPATIBLE_DEVICES = [
  { icon: Cast, title: "Amazon Fire TV Stick", desc: "Fire TV Stick 4K Max, 4K, Lite & Fire TV Cube (Fire OS)." },
  { icon: Cpu, title: "Android TV & Google TV", desc: "NVIDIA Shield, Chromecast with Google TV, Sony & TCL." },
  { icon: Tv, title: "Smart TVs (Samsung & LG)", desc: "Samsung Tizen & LG webOS via IBO Pro Player and compatible apps." },
  { icon: Monitor, title: "Apple TV & iOS", desc: "Apple TV 4K, iPhone & iPad using iPlayTV, GSE or IPTV Smarters." },
  { icon: Smartphone, title: "Mobile & Tablet", desc: "Watch at home or on the go across Android & iOS devices." },
  { icon: Laptop, title: "Windows & macOS", desc: "Desktop players including VLC, IPTV Smarters and web players." },
];

export default function SubscriptionPage() {
  const faqJsonLd = buildFaqJsonLd(SUBSCRIPTION_FAQS);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* Ambient Header */}
      <section className="page-header-ambient border-b border-white/10 py-14 sm:py-16">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Subscription Plans", path: "/subscription" },
            ]}
          />
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#25c96f]/35 bg-[#25c96f]/10 px-4 py-1 text-xs font-semibold uppercase tracking-wider text-[#25c96f]">
              United Kingdom · GBP (£) Plans
            </span>
            <h1 className="mt-4 font-display text-4xl font-semibold text-white sm:text-5xl">
              UK IPTV Subscription <span className="text-[#25c96f]">Plans &amp; Pricing</span>
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#c6cbd2]">
              Select a 1-Stream or 2-Stream UK package billed clearly in British pounds
              (£) with no long-term contracts. Not sure which plan fits your household?
              Test everything first with our{" "}
              <Link href="/free-trial" className="text-[#25c96f] hover:underline">
                24-hour UK free trial
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      {/* Main Interactive Pricing Table */}
      <PricingSection
        headingPrefix="Choose Your"
        headingHighlight="UK IPTV Package"
      />

      {/* What's Included Across Every Tier */}
      <section className="border-t border-white/10 py-16">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-display text-3xl font-semibold text-white sm:text-4xl">
              Included Across Every <span className="text-[#25c96f]">UK Device</span>
            </h2>
            <p className="mt-3 text-base text-[#b8bec7]">
              Switch seamlessly between living-room Smart TVs, bedroom Firesticks and
              mobile devices (up to your plan&apos;s simultaneous stream limit).
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {COMPATIBLE_DEVICES.map((device) => {
              const Icon = device.icon;
              return (
                <div key={device.title} className="dark-card p-6">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#25c96f]/15 text-[#25c96f]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-white">{device.title}</h3>
                  <p className="mt-1.5 text-sm text-[#b8bec7]">{device.desc}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-10 rounded-2xl border border-white/10 bg-[#101412] p-6 sm:p-8">
            <h3 className="font-display text-2xl font-semibold text-white">
              Plan Highlights for British Households
            </h3>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {[
                "Priced transparently in GBP (£) with no foreign exchange surprises",
                "1-Stream for solo viewing or 2-Stream for multi-room UK homes",
                "UK time-zone EPG (GMT/BST) compatible with major players",
                "Dedicated step-by-step installation guides and UK email/WhatsApp help",
                "24-hour free trial recommended before committing to longer plans",
                "No automatic satellite-style 18- or 24-month contract renewals",
              ].map((item) => (
                <p key={item} className="flex items-start gap-2.5 text-sm text-[#d1d1d1]">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#25c96f]" />
                  <span>{item}</span>
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Subscription FAQ */}
      <section className="py-14">
        <div className="mx-auto max-w-[920px] px-4 sm:px-6 lg:px-8">
          <h2 className="mb-8 text-center font-display text-3xl font-semibold text-white sm:text-4xl">
            Subscription &amp; Billing <span className="text-[#25c96f]">Questions</span>
          </h2>
          <FaqAccordion items={SUBSCRIPTION_FAQS} />
        </div>
      </section>

      <TrialCtaBanner />
    </>
  );
}

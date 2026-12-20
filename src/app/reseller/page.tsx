import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Shield, Zap, Sliders, CheckCircle2 } from "lucide-react";
import { buildMetadata, buildFaqJsonLd } from "@/lib/seo";
import {
  RESELLER_PACKAGES,
  RESELLER_CREDIT_RATES,
  PRICING_DISCLAIMER,
  formatGbp,
} from "@/config/pricing";
import { getWhatsAppUrl } from "@/config/site";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ResellerInquiryForm } from "@/components/ResellerInquiryForm";
import { FaqAccordion } from "@/components/FaqAccordion";

export const metadata = buildMetadata({
  title: "UK IPTV Reseller Panel & Wholesale Credit Packages (GBP)",
  description:
    "Launch and manage your UK IPTV reseller panel with transparent GBP (£) credit bundles, non-expiring credits, 24-hour customer trials and dedicated UK partner onboarding.",
  path: "/reseller",
  keywords: [
    "IPTV reseller UK",
    "IPTV reseller panel UK",
    "UK IPTV credits GBP",
    "IPTV reseller programme United Kingdom",
  ],
});

const RESELLER_FAQS = [
  {
    question: "How do IPTV reseller credits work?",
    answer:
      "Credits are your prepaid wholesale balance inside the management panel. Creating a 1-month line uses 1 credit, a 3-month line uses 3 credits, a 6-month line uses 6 credits, and a 12-month line uses 12 credits. Unused credits remain in your account without expiry.",
  },
  {
    question: "Can I generate 24-hour free trials for my UK customers?",
    answer:
      "Yes. Your reseller dashboard lets you create 24-hour evaluation trials so prospective UK customers can test playback on their own Firestick, Smart TV or Apple TV before buying.",
  },
  {
    question: "Can I set my own retail GBP (£) pricing?",
    answer:
      "Yes. As an independent reseller, you control your own retail GBP pricing, customer support workflow, and optional sub-reseller accounts.",
  },
  {
    question: "What legal responsibilities do UK resellers have?",
    answer:
      "Resellers operating in the United Kingdom are responsible for their own business registration, HMRC tax compliance, UK GDPR customer data protection, and ensuring that all services and streams they distribute comply with UK copyright and broadcasting regulations.",
  },
];

export default function ResellerPage() {
  const faqJsonLd = buildFaqJsonLd(RESELLER_FAQS);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* Page Title Banner */}
      <section className="page-header-ambient border-b border-white/10 py-14 sm:py-16">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Reseller Programme", path: "/reseller" },
            ]}
          />
          <h1 className="text-center font-display text-4xl font-semibold text-white sm:text-5xl">
            IPTV Reseller Panel for the{" "}
            <span className="text-[#25c96f]">United Kingdom Market</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-center text-base text-[#c6cbd2]">
            Manage UK customer subscriptions, issue 24-hour trials, organise regional
            bouquets and track GBP credit balances from one straightforward web dashboard.
          </p>
        </div>
      </section>

      {/* Management Panel Split Section (mirroring reference layout) */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto grid max-w-[1280px] items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <h2 className="font-display text-3xl font-semibold leading-tight text-white sm:text-4xl">
              Powerful &amp; Easy-to-Use IPTV{" "}
              <span className="text-[#25c96f]">Management Panel</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#c6cbd2]">
              Designed for speed and clarity, the reseller dashboard lets you create,
              renew, extend or pause customer lines in seconds from any browser — with no
              complex server administration required.
            </p>

            {/* Clean Capability Meters (no invented uptime promises) */}
            <div className="mt-8 space-y-5">
              <div>
                <div className="flex justify-between text-sm font-semibold text-white">
                  <span>UK Bouquet &amp; EPG Customisation</span>
                  <span className="text-[#25c96f]">Full Control</span>
                </div>
                <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-white/15">
                  <div className="h-full w-[95%] rounded-full bg-[#25c96f]" />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm font-semibold text-white">
                  <span>Instant Credit Allocation &amp; Trial Creation</span>
                  <span className="text-[#25c96f]">Real-Time Panel</span>
                </div>
                <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-white/15">
                  <div className="h-full w-[92%] rounded-full bg-[#25c96f]" />
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#reseller-packages"
                className="btn-emerald rounded-[5px] px-7 py-3.5 text-sm font-semibold uppercase tracking-wider"
              >
                View Credit Packages
              </a>
              <a
                href="#reseller-enquiry"
                className="btn-dark-header rounded-[5px] px-7 py-3.5 text-sm font-medium"
              >
                Request Panel Demo
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="aspect-[4/3] overflow-hidden rounded-2xl border border-[#25c96f]/25 bg-[#0f1310] shadow-2xl">
              <Image
                src="/images/reseller-panel.webp"
                alt="UK IPTV Reseller Panel dashboard interface on desktop and laptop"
                width={720}
                height={540}
                priority
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Credit Points Calculation */}
      <section className="border-y border-white/10 bg-[#090b0a] py-14">
        <div className="mx-auto max-w-[1000px] px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="font-display text-3xl font-semibold text-white sm:text-4xl">
              Credit Points <span className="text-[#25c96f]">Calculation</span>
            </h2>
            <p className="mt-2 text-sm text-[#a8adb5]">
              Simple 1-credit-per-month standard structure across all UK packages.
            </p>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {RESELLER_CREDIT_RATES.map((rate) => (
              <div key={rate.duration} className="dark-card p-6 text-center">
                <p className="font-display text-4xl font-semibold text-[#25c96f]">
                  {rate.credits} {rate.credits === 1 ? "Credit" : "Credits"}
                </p>
                <p className="mt-2 text-sm font-medium text-white">{rate.duration}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Choose Your Reseller Package (3 Cards) */}
      <section id="reseller-packages" className="py-16 sm:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="font-display text-3xl font-semibold text-white sm:text-[42px]">
              Choose Your <span className="text-[#25c96f]">UK Reseller Package</span>
            </h2>
            <p className="mt-3 text-base text-[#b8bec7]">
              Wholesale credit bundles priced transparently in GBP (£).
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {RESELLER_PACKAGES.map((pkg) => (
              <div
                key={pkg.id}
                className={`flex flex-col justify-between p-8 ${
                  pkg.highlighted ? "pricing-card-ultimate" : "pricing-card-standard"
                }`}
              >
                <div>
                  {pkg.badge && (
                    <span className="mb-4 inline-block rounded-full border border-white/25 bg-black/60 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#a4ffb1]">
                      {pkg.badge}
                    </span>
                  )}
                  <h3 className="font-display text-3xl font-semibold text-white">
                    {pkg.title}
                  </h3>
                  <div className="my-5 border-y border-white/25 py-5">
                    <span className="font-display text-5xl font-semibold text-white">
                      {formatGbp(pkg.priceGbp)}
                    </span>
                    <span className="ml-2 text-xs text-[#d1d1d1]">GBP one-time bundle</span>
                  </div>
                  <ul className="space-y-3 text-sm text-[#e0e0e0]">
                    {pkg.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#25c96f]" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 space-y-2.5">
                  <a
                    href="#reseller-enquiry"
                    className="btn-emerald block w-full rounded-[50px] px-5 py-3.5 text-center text-sm font-semibold uppercase tracking-wider"
                  >
                    Enquire Now
                  </a>
                  <a
                    href={getWhatsAppUrl(
                      `Hello Pillar IPTV UK, I'm interested in the ${pkg.title} UK reseller package (${formatGbp(pkg.priceGbp)}).`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-center text-xs font-medium text-[#d1d1d1] hover:text-[#25c96f]"
                  >
                    Or chat directly on WhatsApp →
                  </a>
                </div>
              </div>
            ))}
          </div>

          <p className="mx-auto mt-6 max-w-3xl text-center text-xs text-[#8e95a0]">
            {PRICING_DISCLAIMER}
          </p>
        </div>
      </section>

      {/* 3 Reseller Pillars */}
      <section className="py-12">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                icon: Shield,
                title: "Protect Your Workflow",
                desc: "Keep clear UK customer records, transparent invoicing, and structured renewal reminders in one dashboard.",
              },
              {
                icon: Zap,
                title: "Streamline Every Order",
                desc: "Provision new lines, issue 24-hour trial accounts and assign UK-first category bouquets in a few clicks.",
              },
              {
                icon: Sliders,
                title: "Control Your Margins",
                desc: "Set your own GBP (£) retail pricing and manage optional sub-reseller panels at your own pace.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="dark-card p-6">
                  <Icon className="h-6 w-6 text-[#25c96f]" />
                  <h3 className="mt-4 text-xl font-semibold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#b8bec7]">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Reseller Enquiry Form */}
      <section id="reseller-enquiry" className="py-16">
        <div className="mx-auto max-w-[900px] px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <h2 className="font-display text-3xl font-semibold text-white sm:text-4xl">
              Become a <span className="text-[#25c96f]">UK IPTV Reseller</span>
            </h2>
            <p className="mt-2 text-sm text-[#b8bec7]">
              Submit your partner details below or read our{" "}
              <Link
                href="/blog/iptv-reseller-programme-uk"
                className="text-[#25c96f] hover:underline"
              >
                Complete UK IPTV Reseller Guide
              </Link>
              .
            </p>
          </div>
          <ResellerInquiryForm />
        </div>
      </section>

      {/* FAQ */}
      <section className="py-14">
        <div className="mx-auto max-w-[920px] px-4 sm:px-6 lg:px-8">
          <h2 className="mb-8 text-center font-display text-3xl font-semibold text-white">
            Reseller <span className="text-[#25c96f]">FAQ</span>
          </h2>
          <FaqAccordion items={RESELLER_FAQS} />
        </div>
      </section>
    </>
  );
}

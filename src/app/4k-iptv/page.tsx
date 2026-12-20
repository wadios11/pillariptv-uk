import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Tv, Gauge, Sparkles, CheckCircle2 } from "lucide-react";
import { buildMetadata, buildFaqJsonLd } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PricingSection } from "@/components/PricingSection";
import { FaqAccordion } from "@/components/FaqAccordion";
import { TrialCtaBanner } from "@/components/TrialCtaBanner";

export const metadata = buildMetadata({
  title: "4K IPTV UK — Ultra HD Streaming Guide & GBP Plans",
  description:
    "Discover 4K Ultra HD IPTV streaming in the United Kingdom. Learn UK Fibre broadband speed requirements, native 4K vs Full HD differences, and compatible 4K devices.",
  path: "/4k-iptv",
  keywords: [
    "4K IPTV UK",
    "Ultra HD IPTV United Kingdom",
    "4K IPTV Firestick UK",
    "IPTV 4K sports UK",
  ],
});

const FOURK_FAQS = [
  {
    question: "What UK broadband speed do I need for 4K IPTV?",
    answer:
      "Allow at least 35–50 Mbps of consistent download speed per 4K stream. UK Full Fibre (FTTP) connections handle multiple simultaneous 4K streams comfortably, while standard Fibre-to-the-Cabinet (FTTC) connections work best when using Ethernet rather than crowded 2.4 GHz Wi-Fi.",
  },
  {
    question: "Is every live channel broadcast in native 4K?",
    answer:
      "No — even major UK broadcasters transmit selected flagship sports and cinema feeds in native 4K UHD while most day-to-day television runs in crisp 1080p Full HD (often at 50fps for UK sports) or 720p HD. Always verify live 4K categories during a 24-hour free trial.",
  },
  {
    question: "Which 4K devices perform best for UK viewers?",
    answer:
      "Amazon Fire TV Stick 4K Max (2nd Gen), Apple TV 4K, NVIDIA Shield TV Pro, Formuler Z11 Pro Max, and modern Samsung/LG 4K Smart TVs all support hardware HEVC (H.265) decoding for smooth Ultra HD playback.",
  },
];

export default function FourKIptvPage() {
  const faqJsonLd = buildFaqJsonLd(FOURK_FAQS);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <section className="hero-ambient border-b border-white/10 py-14 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "4K IPTV UK", path: "/4k-iptv" },
            ]}
          />
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#25c96f]/35 bg-[#25c96f]/10 px-4 py-1 text-xs font-semibold uppercase tracking-wider text-[#25c96f]">
                <Sparkles className="h-3.5 w-3.5" /> Ultra HD Streaming UK
              </span>
              <h1 className="mt-4 font-display text-4xl font-semibold leading-tight text-white sm:text-5xl">
                4K IPTV Subscription for{" "}
                <span className="text-[#25c96f]">Ultra HD Streaming</span> in the UK
              </h1>
              <p className="mt-4 text-base leading-relaxed text-[#c6cbd2]">
                Make the most of your 4K UHD television across England, Scotland, Wales
                and Northern Ireland. Understand UK broadband requirements, native 4K vs
                Full HD 50fps streams, and compatible HEVC devices before subscribing.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/free-trial"
                  className="btn-emerald rounded-[5px] px-8 py-3.5 text-sm font-semibold uppercase tracking-wider"
                >
                  Test 4K With 24h Trial
                </Link>
                <Link
                  href="#pricing"
                  className="btn-dark-header rounded-[5px] px-7 py-3.5 text-sm font-medium"
                >
                  Compare GBP Plans
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="aspect-video overflow-hidden rounded-2xl border border-[#25c96f]/25">
                <Image
                  src="/images/uk-sports-4k.webp"
                  alt="4K Ultra HD UK sports streaming experience on a large Smart TV"
                  width={768}
                  height={432}
                  priority
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-16">
        <div className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-8">
          <h2 className="text-center font-display text-3xl font-semibold text-white sm:text-4xl">
            4K UHD vs Full HD (1080p) on{" "}
            <span className="text-[#25c96f]">UK Broadband</span>
          </h2>

          <div className="mt-8 overflow-x-auto rounded-2xl border border-white/10">
            <table className="w-full min-w-[600px] text-left text-sm">
              <thead className="bg-[#131815] text-xs uppercase tracking-wider text-[#a4ffb1]">
                <tr>
                  <th className="px-5 py-4">Feature</th>
                  <th className="px-5 py-4">Full HD (1080p 50fps)</th>
                  <th className="px-5 py-4">4K Ultra HD (2160p)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 bg-[#0d0f0e] text-[#d1d1d1]">
                <tr>
                  <td className="px-5 py-4 font-semibold text-white">Resolution</td>
                  <td className="px-5 py-4">1920 × 1080 (2.1M pixels)</td>
                  <td className="px-5 py-4">3840 × 2160 (8.3M pixels)</td>
                </tr>
                <tr>
                  <td className="px-5 py-4 font-semibold text-white">Recommended UK Speed</td>
                  <td className="px-5 py-4">20–25 Mbps per active stream</td>
                  <td className="px-5 py-4">35–50+ Mbps per active stream</td>
                </tr>
                <tr>
                  <td className="px-5 py-4 font-semibold text-white">Best Codec</td>
                  <td className="px-5 py-4">H.264 / HEVC (H.265)</td>
                  <td className="px-5 py-4">HEVC (H.265) Hardware Decoded</td>
                </tr>
                <tr>
                  <td className="px-5 py-4 font-semibold text-white">Ideal Screen Size</td>
                  <td className="px-5 py-4">Up to 50-inch TVs &amp; laptops</td>
                  <td className="px-5 py-4">55-inch+ 4K Smart TVs &amp; projectors</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              {
                icon: Gauge,
                title: "Wire Your Main TV",
                desc: "Use an Ethernet cable (or Firestick Ethernet adapter) into your BT, Sky or Virgin Hub to eliminate Wi-Fi drops during live 4K matches.",
              },
              {
                icon: Tv,
                title: "Use HEVC Hardware Decoding",
                desc: "Enable Hardware Decoding in TiviMate, OTT Navigator or IBO Pro Player so your Firestick 4K Max or Apple TV handles 4K smoothly.",
              },
              {
                icon: CheckCircle2,
                title: "Native vs Upscaled Transparency",
                desc: "Check native 4K UHD categories alongside crisp 50fps Full HD feeds during your 24-hour free trial.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="dark-card p-6">
                  <Icon className="h-6 w-6 text-[#25c96f]" />
                  <h3 className="mt-4 text-lg font-semibold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm text-[#b8bec7]">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <PricingSection
        headingPrefix="UK 4K-Ready"
        headingHighlight="Subscription Plans"
      />

      <section className="py-14">
        <div className="mx-auto max-w-[920px] px-4 sm:px-6 lg:px-8">
          <h2 className="mb-8 text-center font-display text-3xl font-semibold text-white">
            4K IPTV UK <span className="text-[#25c96f]">FAQ</span>
          </h2>
          <FaqAccordion items={FOURK_FAQS} />
        </div>
      </section>

      <TrialCtaBanner />
    </>
  );
}

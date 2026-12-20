import React from "react";
import Link from "next/link";
import { Wrench, Wifi, Clock } from "lucide-react";
import { buildMetadata, buildFaqJsonLd } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { InstallationGuidesClient } from "@/components/InstallationGuidesClient";
import { FaqAccordion } from "@/components/FaqAccordion";
import { TrialCtaBanner } from "@/components/TrialCtaBanner";

export const metadata = buildMetadata({
  title: "UK IPTV Installation Guide — Firestick, Smart TV, Apple TV & Android",
  description:
    "Step-by-step UK IPTV installation guides for Amazon Fire TV Stick, Samsung & LG Smart TVs, Android TV, Apple TV, Formuler, Roku and Windows/macOS.",
  path: "/installation",
  keywords: [
    "IPTV installation guide",
    "IPTV for Firestick UK",
    "IPTV for Smart TV UK",
    "how to install IPTV UK",
  ],
});

const INSTALL_FAQS = [
  {
    question: "Should I use Xtream Codes API or an M3U playlist link?",
    answer:
      "Xtream Codes API is recommended for almost every modern player (TiviMate, OTT Navigator, IBO Pro Player, IPTV Smarters) because it loads faster, organises live TV and VOD cleanly, and automatically maps your UK Electronic Programme Guide (EPG).",
  },
  {
    question: "Are legacy MAG boxes supported?",
    answer:
      "Older MAC-portal MAG boxes have hardware limitations with modern HEVC/4K streams and larger VOD libraries. We recommend Fire TV Stick 4K Max, Android TV/Google TV, Apple TV 4K, Formuler (via Xtream Codes) or modern Samsung/LG Smart TVs.",
  },
  {
    question: "What if my player shows 'Authorisation Failed' or an empty playlist?",
    answer:
      "Double-check that your Server URL starts with http:// (not https:// unless specified), verify there are no trailing spaces in your username or password, and check whether your UK ISP's child-safe web filter (such as BT Web Protect or Sky Broadband Shield) is blocking the DNS lookup.",
  },
];

export default function InstallationPage() {
  const faqJsonLd = buildFaqJsonLd(INSTALL_FAQS);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Installation Guides", path: "/installation" },
            ]}
          />

          {/* Reference-faithful Emerald Glass Hero Banner */}
          <div className="emerald-glass-panel mb-10 px-6 py-10 text-center sm:px-12 sm:py-14">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a4ffb1]">
              PILLAR IPTV UK · INSTALLATION GUIDE
            </p>
            <h1 className="mt-3 font-display text-3xl font-semibold text-white sm:text-5xl">
              UK IPTV Installation Guide for Every Device
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#c6cbd2] sm:text-base">
              Follow our step-by-step instructions to set up IPTV on Fire TV Stick,
              Android TV, Samsung &amp; LG Smart TVs, Apple TV, Formuler and Windows/Mac.
              Choose your device below and configure using your activation details.
            </p>
          </div>

          <InstallationGuidesClient />
        </div>
      </section>

      {/* Troubleshooting Quick Tips */}
      <section className="border-t border-white/10 py-14">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <h2 className="text-center font-display text-3xl font-semibold text-white sm:text-4xl">
            UK Troubleshooting <span className="text-[#25c96f]">Quick Tips</span>
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <div className="dark-card p-6">
              <Wifi className="h-6 w-6 text-[#25c96f]" />
              <h3 className="mt-4 text-lg font-semibold text-white">
                Check UK ISP Web Filters
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#b8bec7]">
                BT Web Protect, Sky Broadband Shield, Virgin Media Web Safe and TalkTalk
                HomeSafe occasionally block playlist URLs. Check your router security
                settings or test with a VPN.
              </p>
            </div>
            <div className="dark-card p-6">
              <Clock className="h-6 w-6 text-[#25c96f]" />
              <h3 className="mt-4 text-lg font-semibold text-white">
                Fix 1-Hour BST / GMT EPG Drift
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#b8bec7]">
                When British clocks change in March and October, refresh your player&apos;s
                EPG source and verify your device time zone is set to Europe/London.
              </p>
            </div>
            <div className="dark-card p-6">
              <Wrench className="h-6 w-6 text-[#25c96f]" />
              <h3 className="mt-4 text-lg font-semibold text-white">
                Deep-Dive Troubleshooting
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#b8bec7]">
                Experiencing buffering or login errors? Read our full{" "}
                <Link
                  href="/blog/iptv-troubleshooting-guide"
                  className="text-[#25c96f] hover:underline"
                >
                  UK IPTV Troubleshooting Guide
                </Link>{" "}
                or{" "}
                <Link
                  href="/blog/fix-iptv-buffering-uk"
                  className="text-[#25c96f] hover:underline"
                >
                  12 Ways to Fix Buffering
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14">
        <div className="mx-auto max-w-[920px] px-4 sm:px-6 lg:px-8">
          <h2 className="mb-8 text-center font-display text-3xl font-semibold text-white">
            Installation Guide <span className="text-[#25c96f]">FAQ</span>
          </h2>
          <FaqAccordion items={INSTALL_FAQS} />
        </div>
      </section>

      <TrialCtaBanner />
    </>
  );
}

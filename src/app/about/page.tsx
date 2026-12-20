import React from "react";
import Link from "next/link";
import { CheckCircle2, Tv, Shield, BookOpen, Headphones, Globe } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { TrialCtaBanner } from "@/components/TrialCtaBanner";

export const metadata = buildMetadata({
  title: "About Pillar IPTV UK — Built for British Streaming Households",
  description:
    "Learn about Pillar IPTV UK: our commitment to clear GBP pricing, honest trial-first onboarding, UK device installation guides and transparent customer support.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <section className="page-header-ambient border-b border-white/10 py-14 sm:py-16">
        <div className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "About Us", path: "/about" },
            ]}
          />
          <h1 className="font-display text-4xl font-semibold text-white sm:text-5xl">
            About <span className="text-[#25c96f]">{siteConfig.brandName}</span>
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#c6cbd2]">
            Making modern IPTV simpler, clearer and more transparent for viewers across
            England, Scotland, Wales and Northern Ireland.
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-18">
        <div className="mx-auto max-w-[1100px] space-y-12 px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2">
            <div className="dark-card p-8">
              <h2 className="font-display text-3xl font-semibold text-white">
                Making UK IPTV Simpler to Understand
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#c6cbd2]">
                Many streaming websites are built for North American audiences and filled
                with confusing US jargon, dollar billing and unrealistic marketing claims.
                {siteConfig.brandName} was designed from the ground up for the UK market:
                British English throughout, GBP (£) pricing, UK time-zone EPG guidance,
                and practical setup instructions tailored to British broadband routers and
                living-room TVs.
              </p>
            </div>
            <div className="dark-card p-8">
              <h2 className="font-display text-3xl font-semibold text-white">
                Trial-First, Honest Communication
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#c6cbd2]">
                Every British household has different broadband speeds, Wi-Fi layouts and
                streaming hardware. Rather than asking you to commit upfront, we encourage
                every prospective customer to test compatibility with a 24-hour free trial
                and read our detailed buyer&apos;s guides before choosing a subscription.
              </p>
            </div>
          </div>

          <div>
            <h2 className="text-center font-display text-3xl font-semibold text-white sm:text-4xl">
              What Defines <span className="text-[#25c96f]">Our Approach</span>
            </h2>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {[
                { icon: Tv, title: "Device Compatibility", desc: "Clear guidance for Fire TV Stick, Samsung Tizen, LG webOS, Apple TV, Android TV and Formuler." },
                { icon: BookOpen, title: "Plain-English UK Guides", desc: "An extensive library of original UK tutorials covering setup, EPG fixes, VPNs and buffering." },
                { icon: Headphones, title: "Accessible UK Support", desc: "Direct email and WhatsApp support for setup help, subscription enquiries and troubleshooting." },
                { icon: Shield, title: "Privacy Awareness", desc: "UK GDPR-aligned data handling and zero third-party sale of customer contact records." },
                { icon: CheckCircle2, title: "Transparent Information", desc: "Honest discussion of broadband speed requirements, app fees and UK compliance." },
                { icon: Globe, title: "England, Scotland, Wales & NI", desc: "Organised regional categories and UK time-zone guidance for every nation in the UK." },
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

          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/subscription"
              className="btn-emerald rounded-[5px] px-8 py-3.5 text-sm font-semibold uppercase tracking-wider"
            >
              View UK Plans
            </Link>
            <Link
              href="/blog"
              className="btn-dark-header rounded-[5px] px-8 py-3.5 text-sm font-medium"
            >
              Read UK Streaming Blog
            </Link>
          </div>
        </div>
      </section>

      <TrialCtaBanner />
    </>
  );
}

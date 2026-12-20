import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  CreditCard,
  Shield,
  MonitorSmartphone,
  Film,
  Trophy,
  Sparkles,
  CheckCircle2,
  Zap,
  Globe,
  Layers,
  ArrowRight,
  Play,
  Tag,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { HOME_FAQS } from "@/config/faq";
import { buildMetadata, buildFaqJsonLd } from "@/lib/seo";
import { DeviceMarquee } from "@/components/DeviceMarquee";
import { AppLogosMarquee } from "@/components/AppLogosMarquee";
import { PricingSection } from "@/components/PricingSection";
import { AppInterfacePreview } from "@/components/AppInterfacePreview";
import { FaqAccordion } from "@/components/FaqAccordion";
import { ReviewsSection } from "@/components/ReviewsSection";
import { TrialCtaBanner } from "@/components/TrialCtaBanner";

export const metadata = buildMetadata({
  title: "IPTV UK — Best UK IPTV Plans, 4K Streaming & Free Trial",
  description:
    "Flexible UK IPTV plans in GBP (£) for Firestick, Smart TV & Apple TV. Test UK regional TV, live sports, films and EPG with a 24-hour free trial today.",
  path: "/",
  keywords: [
    "IPTV UK",
    "Best IPTV UK",
    "IPTV subscription UK",
    "UK IPTV free trial",
    "IPTV for Firestick UK",
    "IPTV UK channels",
  ],
});

const UK_VOD_CATEGORIES = [
  { label: "British Cinema", tag: "4K & FHD", accent: "from-emerald-500/25 to-emerald-950/60" },
  { label: "UK Crime & Drama", tag: "Box Sets", accent: "from-teal-500/25 to-zinc-900" },
  { label: "Premier Action", tag: "On Demand", accent: "from-green-500/25 to-zinc-900" },
  { label: "Nature & History", tag: "Documentaries", accent: "from-emerald-600/25 to-zinc-950" },
  { label: "Family & Kids", tag: "All Ages", accent: "from-lime-500/20 to-zinc-900" },
  { label: "British Comedy", tag: "Classics & New", accent: "from-emerald-400/20 to-zinc-950" },
];

const UK_SPORTS_CARDS = [
  { title: "Premier League & EFL", subtitle: "British Football", icon: "⚽" },
  { title: "Champions & Europa", subtitle: "European Nights", icon: "🏆" },
  { title: "Six Nations & Premiership", subtitle: "UK Rugby Union", icon: "🏉" },
  { title: "England Cricket", subtitle: "Tests, ODIs & T20", icon: "🏏" },
  { title: "Formula 1 & Boxing", subtitle: "Live Fight Nights", icon: "🏁" },
];

export default function HomePage() {
  const faqJsonLd = buildFaqJsonLd(HOME_FAQS);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* 1. HERO SECTION */}
      <section className="hero-ambient pt-12 pb-16 sm:pt-20 sm:pb-24">
        <div className="mx-auto grid max-w-[1280px] items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#25c96f]/45 bg-[#25c96f]/12 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#a4ffb1]">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#00f076]" />
              24-Hour Free UK Trial · No Card Required
            </div>

            <h1 className="font-display text-4xl font-semibold leading-[1.12] text-white sm:text-[50px]">
              IPTV UK — Your Trusted UK IPTV Provider for{" "}
              <span className="text-[#25c96f]">Live TV, Sports &amp; Films</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#d1d1d1] sm:text-[17px]">
              Stream UK entertainment, regional television across England, Scotland, Wales
              and Northern Ireland, live British sports categories and on-demand films in
              HD &amp; 4K UHD on your Firestick, Smart TV or Apple TV. Flexible GBP (£)
              plans with no long-term satellite contracts — start with a 24-hour free
              trial before you decide.
            </p>

            {/* High-Visibility Hero CTAs: Free Trial + Check Pricing */}
            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center">
              <Link
                href="/free-trial"
                className="btn-neon-trial inline-flex items-center justify-center gap-2.5 rounded-[7px] px-8 py-4 text-base font-extrabold uppercase tracking-wider shadow-[0_0_30px_rgba(0,240,118,0.4)]"
              >
                <Play className="h-4 w-4 fill-current" />
                Get Free Trial
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="#pricing"
                className="inline-flex items-center justify-center gap-2.5 rounded-[7px] border-2 border-[#25c96f] bg-[#25c96f]/15 px-8 py-4 text-base font-bold uppercase tracking-wider text-white shadow-[0_0_22px_rgba(37,201,111,0.2)] transition-all hover:bg-[#25c96f] hover:text-black"
              >
                <Tag className="h-4 w-4" />
                Check Pricing
              </Link>
            </div>

            {/* KPI Stats Row matching reference */}
            <div className="mt-9 flex flex-wrap items-center gap-8 border-t border-white/10 pt-7">
              <div className="border-r border-white/25 pr-8">
                <p className="font-display text-4xl font-semibold text-[#25c96f]">24 Hr</p>
                <h2 className="mt-1 text-sm font-light text-[#d1d1d1]">
                  Free UK Trial Access
                </h2>
              </div>
              <div className="border-r border-white/25 pr-8">
                <p className="font-display text-4xl font-semibold text-[#25c96f]">4K UHD</p>
                <h2 className="mt-1 text-sm font-light text-[#d1d1d1]">
                  HD, FHD &amp; Ultra HD Ready
                </h2>
              </div>
              <div>
                <p className="font-display text-4xl font-semibold text-[#25c96f]">GBP (£)</p>
                <h2 className="mt-1 text-sm font-light text-[#d1d1d1]">
                  No Long-Term Contract
                </h2>
              </div>
            </div>
          </div>

          {/* Right Hero Showcase Visual */}
          <div className="lg:col-span-6">
            <div className="relative aspect-square overflow-hidden rounded-2xl border border-[#25c96f]/25 bg-[#0f1310] shadow-[0_24px_80px_rgba(0,0,0,0.65)]">
              <Image
                src="/images/hero-showcase.webp"
                alt="UK 4K Smart TV streaming setup in a modern British living room"
                width={640}
                height={640}
                priority
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/45 to-transparent p-5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-white/90">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#25c96f]/20 px-3 py-1 font-semibold text-[#a4ffb1] border border-[#25c96f]/40">
                    <Sparkles className="h-3.5 w-3.5" /> UK Edition · GMT/BST EPG
                  </span>
                  <span className="text-[#d1d1d1]">
                    Firestick · Samsung · LG · Apple TV · Android
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. PRICING SECTION (GBP £, 1 Stream / 2 Streams) — directly below hero */}
      <PricingSection />

      {/* 3. DEVICE COMPATIBILITY MARQUEE */}
      <DeviceMarquee />

      {/* 3. OUR ADVANTAGES (3-Column Grid) */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-1.5 text-xs font-medium text-[#d1d1d1]">
              <span className="h-2 w-2 rounded-full bg-[#25c96f]" />
              Our Advantages
            </span>
            <h2 className="mt-4 font-display text-3xl font-semibold text-white sm:text-[42px]">
              Why Choose {siteConfig.brandName} for{" "}
              <span className="text-[#25c96f]">UK Households</span>
            </h2>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            <div className="dark-card p-8 transition-colors hover:border-[#25c96f]/45">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#25c96f]/15 text-[#25c96f]">
                <CreditCard className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-2xl font-semibold text-white">
                Transparent GBP (£) Billing
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-[#c6cbd2]">
                Choose flexible 1, 3, 6 or 12-month UK packages priced clearly in British
                pounds with zero long-term satellite lock-ins. Start with a free 24-hour
                trial to confirm compatibility first.
              </p>
            </div>

            <div className="dark-card p-8 transition-colors hover:border-[#25c96f]/45">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#25c96f]/15 text-[#25c96f]">
                <Shield className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-2xl font-semibold text-white">
                Privacy-Conscious &amp; VPN-Friendly
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-[#c6cbd2]">
                Our website uses modern HTTPS encryption and UK GDPR-aligned data
                practices. Prefer to use a VPN on BT, Sky, Virgin Media or TalkTalk
                broadband? Standard UK VPN configurations are supported.
              </p>
            </div>

            <div className="dark-card p-8 transition-colors hover:border-[#25c96f]/45">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#25c96f]/15 text-[#25c96f]">
                <MonitorSmartphone className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-2xl font-semibold text-white">
                Multi-Device UK Support
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-[#c6cbd2]">
                Whether you watch on an Amazon Fire TV Stick 4K Max, Samsung Tizen, LG
                webOS, Apple TV, Android box or laptop, we provide step-by-step British
                setup guides to get you watching swiftly.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. ABOUT US UK SECTION */}
      <section className="py-12 sm:py-20">
        <div className="mx-auto grid max-w-[1280px] items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <div className="aspect-video overflow-hidden rounded-2xl border border-white/10 bg-[#121614]">
              <Image
                src="/images/uk-sports-4k.webp"
                alt="4K British football match streaming on a widescreen UK living room TV"
                width={768}
                height={432}
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-1.5 text-xs font-medium text-[#d1d1d1]">
              <span className="h-2 w-2 rounded-full bg-[#25c96f]" />
              About Us
            </span>
            <h2 className="mt-4 font-display text-3xl font-semibold leading-tight text-white sm:text-[42px]">
              {siteConfig.brandName}: Built for{" "}
              <span className="text-[#25c96f]">British Households</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#c6cbd2]">
              Welcome to {siteConfig.brandName}, created specifically for viewers across
              England, Scotland, Wales and Northern Ireland seeking a straightforward,
              modern streaming experience without confusing US-centric menus or foreign
              currency billing.
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#c6cbd2]">
              From UK regional programming and evening dramas to weekend football, rugby
              and cricket categories, we focus on clean EPG organisation on UK time
              (GMT/BST), practical setup tutorials for British broadband connections, and
              honest trial-first onboarding.
            </p>
            <div className="mt-7 flex flex-wrap gap-4">
              <Link
                href="/about"
                className="btn-emerald inline-flex items-center gap-2 rounded-[5px] px-7 py-3.5 text-sm font-semibold uppercase tracking-wider"
              >
                Learn More About Us
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/channels"
                className="btn-dark-header inline-flex items-center gap-2 rounded-[5px] px-7 py-3.5 text-sm font-medium"
              >
                Explore UK Channels
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. MOVIES & SERIES SECTION */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-1.5 text-xs font-medium text-[#d1d1d1]">
              <Film className="h-3.5 w-3.5 text-[#25c96f]" />
              Films &amp; Box Sets
            </span>
            <h2 className="mt-4 font-display text-3xl font-semibold text-white sm:text-[42px]">
              Non-Stop Films &amp; Box Sets on{" "}
              <span className="text-[#25c96f]">IPTV UK</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#c6cbd2]">
              Browse an organised on-demand catalogue spanning British dramas, cinema
              releases, documentaries, family favourites and complete series box sets —
              all easy to navigate from your Smart TV or Firestick remote.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
            {UK_VOD_CATEGORIES.map((cat) => (
              <div
                key={cat.label}
                className={`group flex flex-col justify-between rounded-2xl border border-white/10 bg-gradient-to-br ${cat.accent} p-5 transition-transform duration-200 hover:-translate-y-1 hover:border-[#25c96f]/50`}
              >
                <span className="inline-block w-fit rounded-full bg-black/50 px-2.5 py-1 text-[11px] font-semibold text-[#a4ffb1]">
                  {cat.tag}
                </span>
                <h3 className="mt-10 font-display text-xl font-semibold text-white">
                  {cat.label}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. UK SPORTS 4K SECTION */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto grid max-w-[1280px] items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-1.5 text-xs font-medium text-[#d1d1d1]">
              <Trophy className="h-3.5 w-3.5 text-[#25c96f]" />
              Ultimate UK Sports Hub
            </span>
            <h2 className="mt-4 font-display text-3xl font-semibold leading-tight text-white sm:text-[38px]">
              UK IPTV for Sports Fans:{" "}
              <span className="text-[#25c96f]">Stream Matchdays in HD &amp; 4K</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#c6cbd2]">
              Built around the British sporting calendar — from Premier League, EFL and
              European football nights to Six Nations rugby, England cricket, Formula 1,
              darts and major boxing cards. Check live sports category availability during
              your 24-hour free trial before subscribing.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="#pricing"
                className="btn-emerald inline-block rounded-[5px] px-8 py-4 text-sm font-semibold uppercase tracking-wider"
              >
                Subscribe Now
              </Link>
              <Link
                href="/4k-iptv"
                className="btn-dark-header inline-block rounded-[5px] px-7 py-4 text-sm font-medium"
              >
                4K IPTV UK Guide
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-5 lg:col-span-7">
            {UK_SPORTS_CARDS.map((card) => (
              <div
                key={card.title}
                className="flex flex-col justify-between rounded-2xl border border-white/15 bg-gradient-to-b from-[#1a221c] to-[#0b0d0c] p-4 text-center transition-all hover:border-[#25c96f]"
              >
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[#25c96f]/15 text-2xl">
                  <span aria-hidden="true">{card.icon}</span>
                </div>
                <div className="mt-6">
                  <p className="text-[11px] uppercase tracking-wider text-[#25c96f]">
                    {card.subtitle}
                  </p>
                  <h3 className="mt-1 text-sm font-semibold text-white">{card.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. KEY FEATURES & WHY CHOOSE US */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-1.5 text-xs font-medium text-[#d1d1d1]">
                <span className="h-2 w-2 rounded-full bg-[#25c96f]" />
                Key Features
              </span>
              <h2 className="mt-4 font-display text-3xl font-semibold text-white sm:text-[38px]">
                Everything British Viewers Need for{" "}
                <span className="text-[#25c96f]">Smooth Streaming</span>
              </h2>
              <ul className="mt-6 space-y-4 text-[15px] text-[#d1d1d1]">
                {[
                  "Structured UK Regional & National Categories — England, Scotland, Wales and Northern Ireland neatly organised.",
                  "UK Time-Zone EPG (GMT/BST) — clean Electronic Programme Guide integration for TiviMate, OTT Navigator and IBO Pro Player.",
                  "Adaptive HD, Full HD & 4K UHD Streams — suited to standard UK Fibre and Full Fibre broadband speeds.",
                  "Flexible 1-Stream & 2-Stream Plans — ideal for solo viewers or multi-room UK households.",
                  "Step-by-Step Installation Tutorials — dedicated UK walkthroughs for Fire TV Stick, Samsung, LG, Apple TV and Android.",
                ].map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#25c96f]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid gap-5 sm:grid-cols-3 lg:col-span-6 lg:grid-cols-1">
              {[
                {
                  icon: Layers,
                  title: "Well-Organised UK Catalogue",
                  body: "Quickly locate UK entertainment, regional television, matchday sports and on-demand box sets without sifting through cluttered international lists.",
                },
                {
                  icon: Zap,
                  title: "Optimised Playback Guidance",
                  body: "We provide practical UK broadband, Ethernet, HEVC decoder and buffer-tuning advice so your favourite player runs smoothly during peak evening hours.",
                },
                {
                  icon: Globe,
                  title: "Crystal-Clear 4K UHD Support",
                  body: "Pair your 4K Smart TV or Fire TV Stick 4K Max with high-bitrate streams where available, backed by honest UK bandwidth guidance.",
                },
              ].map((card) => {
                const Icon = card.icon;
                return (
                  <div key={card.title} className="dark-card flex items-start gap-4 p-6">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#25c96f]/15 text-[#25c96f]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-white">{card.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#b8bec7]">
                        {card.body}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 9. RESELLER PROGRAMME PREVIEW */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto grid max-w-[1280px] items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-1.5 text-xs font-medium text-[#d1d1d1]">
              <span className="h-2 w-2 rounded-full bg-[#25c96f]" />
              UK Reseller Programme
            </span>
            <h2 className="mt-4 font-display text-3xl font-semibold leading-tight text-white sm:text-[38px]">
              Start Your UK IPTV Reseller{" "}
              <span className="text-[#25c96f]">Management Panel</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#c6cbd2]">
              Looking to manage subscriptions for your own UK customer base? Our
              web-based reseller panel gives partners full control over credits, 24-hour
              trial lines, bouquet selection and renewals — billed in GBP (£) with
              non-expiring wholesale credits.
            </p>
            <div className="mt-7">
              <Link
                href="/reseller"
                className="btn-emerald inline-flex items-center gap-2 rounded-[5px] px-8 py-4 text-sm font-semibold uppercase tracking-wider"
              >
                View Reseller Packages
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="aspect-[4/3] overflow-hidden rounded-2xl border border-[#25c96f]/25 bg-[#0f1310] shadow-2xl">
              <Image
                src="/images/reseller-panel.webp"
                alt="UK IPTV reseller management dashboard displayed on desktop monitor and laptop"
                width={720}
                height={540}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 10. COMPATIBLE IPTV APPS & SERVER BADGES MARQUEE */}
      <AppLogosMarquee />

      {/* 11. OPTIMISED INTERFACE FOR TIVIMATE & IPTV SMARTERS */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-10 max-w-3xl text-center">
            <h2 className="font-display text-3xl font-semibold text-white sm:text-[38px]">
              Optimised Interface for{" "}
              <span className="text-[#25c96f]">TiviMate &amp; IPTV Smarters</span>
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#d1d1d1]">
              Take a look at our seamless{" "}
              <span className="font-medium text-[#25c96f]">IPTV app</span> interface in
              action. Designed for the ultimate user experience across Firestick,
              Android, and Smart TV, our platform offers an easy-to-use EPG (Electronic
              Programme Guide), fast channel zapping, and high-quality 4K playback.
              Whether you&apos;re browsing UK live TV or the latest VOD, everything is
              just one click away.
            </p>
          </div>

          <AppInterfacePreview />

          <div className="mt-8 text-center">
            <Link
              href="/installation"
              className="btn-dark-header inline-flex items-center gap-2 rounded-[5px] px-7 py-3.5 text-sm font-medium"
            >
              Read Device Installation Guides
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 11. FAQ SECTION */}
      <section className="py-16 sm:py-20" aria-labelledby="home-faq-heading">
        <div className="mx-auto max-w-[960px] px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-1.5 text-xs font-medium text-[#d1d1d1]">
              <span className="h-2 w-2 rounded-full bg-[#25c96f]" />
              Frequently Asked Questions
            </span>
            <h2
              id="home-faq-heading"
              className="mt-4 font-display text-3xl font-semibold text-white sm:text-[40px]"
            >
              Frequently Asked Questions About{" "}
              <span className="text-[#25c96f]">IPTV UK</span>
            </h2>
          </div>

          <FaqAccordion items={HOME_FAQS} />

          <div className="mt-8 text-center">
            <Link
              href="/faq"
              className="text-sm font-semibold text-[#25c96f] hover:underline"
            >
              View all UK IPTV FAQs →
            </Link>
          </div>
        </div>
      </section>

      {/* 12. VERIFIED STANDARDS / REVIEWS SECTION */}
      <ReviewsSection />

      {/* 13. 24-HOUR FREE TRIAL CTA BANNER */}
      <TrialCtaBanner />
    </>
  );
}

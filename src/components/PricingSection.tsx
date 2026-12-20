"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  SUBSCRIPTION_PLANS,
  PRICING_DISCLAIMER,
  formatGbp,
  type StreamCount,
} from "@/config/pricing";
import { siteConfig } from "@/config/site";

interface PricingSectionProps {
  headingPrefix?: string;
  headingHighlight?: string;
  showPromoSubtitle?: boolean;
  compact?: boolean;
}

export function PricingSection({
  headingPrefix = "UK IPTV Pricing Plans —",
  headingHighlight = "Best IPTV UK Packages",
  showPromoSubtitle = true,
  compact = false,
}: PricingSectionProps) {
  const [streams, setStreams] = useState<StreamCount>(1);
  const plans = SUBSCRIPTION_PLANS.filter((p) => p.streams === streams);

  return (
    <section
      id="pricing"
      className={compact ? "py-12" : "py-16 sm:py-20"}
      aria-labelledby="pricing-heading"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mx-auto max-w-4xl text-center">
          <h2
            id="pricing-heading"
            className="font-display text-3xl font-semibold leading-tight text-white sm:text-[42px]"
          >
            {headingPrefix}{" "}
            <span className="text-[#25c96f]">{headingHighlight}</span>
          </h2>
          {showPromoSubtitle && siteConfig.promoCode.active && (
            <p className="mt-3 font-display text-xl text-white/90 sm:text-2xl">
              {siteConfig.promoCode.label}
            </p>
          )}
        </div>

        {/* 1 Stream / 2 Streams Toggle */}
        <div
          className="mt-8 flex items-center justify-center gap-2"
          role="tablist"
          aria-label="Simultaneous streams"
        >
          <button
            type="button"
            role="tab"
            aria-selected={streams === 1}
            onClick={() => setStreams(1)}
            className={`rounded-[5px] px-8 py-3.5 text-base font-bold transition-all cursor-pointer ${
              streams === 1 ? "stream-tab-active shadow-lg" : "stream-tab-inactive opacity-85 hover:opacity-100"
            }`}
          >
            1 Stream
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={streams === 2}
            onClick={() => setStreams(2)}
            className={`rounded-[5px] px-8 py-3.5 text-base font-bold transition-all cursor-pointer ${
              streams === 2 ? "stream-tab-active shadow-lg" : "stream-tab-inactive opacity-85 hover:opacity-100"
            }`}
          >
            2 Streams
          </button>
        </div>

        {/* 4-Card Pricing Grid */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`relative flex flex-col justify-between p-7 transition-transform duration-200 hover:-translate-y-1 ${
                plan.highlighted ? "pricing-card-ultimate" : "pricing-card-standard"
              }`}
            >
              <div>
                <div className="mb-4 min-h-[26px]">
                  {plan.badge && (
                    <span
                      className={`inline-block rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wider ${
                        plan.highlighted
                          ? "bg-black/70 text-[#a4ffb1] border border-white/25"
                          : "bg-[#25c96f]/20 text-[#a4ffb1] border border-[#25c96f]/40"
                      }`}
                    >
                      {plan.badge}
                    </span>
                  )}
                </div>

                <h3 className="font-display text-[32px] font-semibold leading-tight text-[#e5e5e5]">
                  {plan.tierLabel}
                </h3>

                <div className="my-5 border-y border-white/25 py-5">
                  <div className="flex items-baseline gap-2">
                    <span className="font-display text-[42px] font-semibold leading-none text-white">
                      {formatGbp(plan.priceGbp)}
                    </span>
                    <span className="text-sm font-medium text-[#d1d1d1]">
                      {plan.durationLabel}
                    </span>
                  </div>
                </div>

                <ul className="space-y-3 text-sm text-[#e0e0e0]">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <span
                        className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#25c96f]"
                        aria-hidden="true"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8">
                <Link
                  href={`/checkout?plan=${plan.id}`}
                  className="btn-emerald block w-full rounded-[50px] px-5 py-4 text-center text-base font-semibold tracking-wide"
                >
                  Get Started
                </Link>
              </div>
            </div>
          ))}
        </div>

        <p className="mx-auto mt-6 max-w-3xl text-center text-xs text-[#8e95a0]">
          {PRICING_DISCLAIMER}
        </p>
      </div>
    </section>
  );
}

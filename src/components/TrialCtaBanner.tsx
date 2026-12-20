import React from "react";
import Link from "next/link";
import { Play, ArrowRight, Check } from "lucide-react";
import { siteConfig } from "@/config/site";

interface TrialCtaBannerProps {
  title?: string;
  subtitle?: string;
}

const CHIPS = [
  "HD & 4K Support",
  "UK Live TV Categories",
  "Films & Box Sets",
  "UK Sports Coverage",
  "No Long-Term Contract",
];

export function TrialCtaBanner({
  title,
  subtitle = "Evaluate live UK television, films, box sets and matchday sports on your own Firestick, Smart TV or Apple TV. Test streaming quality and EPG timing with a 24-hour free trial before selecting a GBP subscription.",
}: TrialCtaBannerProps) {
  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-8">
        <div className="emerald-glass-panel px-6 py-12 text-center sm:px-12 sm:py-16">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#25c96f]/35 bg-[#25c96f]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#25c96f]">
            <span className="h-2 w-2 rounded-full bg-[#25c96f]" />
            24-HOUR FREE TRIAL
          </div>

          <h2 className="mt-6 font-display text-3xl font-semibold leading-tight text-[#e5e5e5] sm:text-5xl">
            {title ? (
              title
            ) : (
              <>
                Try{" "}
                <span className="border-b-2 border-[#25c96f]/70 pb-1 text-[#25c96f]">
                  {siteConfig.brandName}
                </span>
                <br />
                Free for 24 Hours
              </>
            )}
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#c6cbd2]">
            {subtitle}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
            {CHIPS.map((chip) => (
              <span
                key={chip}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#25c96f]/30 bg-[#101c15] px-4 py-2 text-xs font-medium text-[#d8e5dc] sm:text-sm"
              >
                <Check className="h-3.5 w-3.5 text-[#25c96f]" />
                {chip}
              </span>
            ))}
          </div>

          <div className="mt-9 flex flex-col items-center justify-center gap-3">
            <Link
              href="/free-trial"
              className="btn-neon-trial inline-flex items-center gap-3 rounded-lg px-9 py-4 text-sm font-extrabold uppercase tracking-wider sm:text-base"
            >
              <Play className="h-4 w-4 fill-current" />
              Start My Free Trial
              <ArrowRight className="h-4 w-4" />
            </Link>
            <p className="text-xs text-[#9aa3ad]">
              Quick UK activation ·{" "}
              <span className="font-semibold text-[#25c96f]">No payment card required</span>{" "}
              · Zero obligation
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

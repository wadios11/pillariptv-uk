import React from "react";
import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ChannelDirectory } from "@/components/ChannelDirectory";
import { TrialCtaBanner } from "@/components/TrialCtaBanner";

export const metadata = buildMetadata({
  title: "UK IPTV Channels Directory — Regional, Sports, Cinema & International",
  description:
    "Browse our searchable UK & international IPTV category directory covering England, Scotland, Wales, Northern Ireland, British sports, news, films and family viewing.",
  path: "/channels",
  keywords: [
    "IPTV UK channels",
    "UK regional TV IPTV",
    "UK sports IPTV channels",
    "British IPTV channel directory",
  ],
});

export default function ChannelsPage() {
  return (
    <>
      <section className="page-header-ambient py-14 sm:py-16">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Channels", path: "/channels" },
            ]}
          />
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="font-display text-4xl font-semibold text-white sm:text-5xl">
              Our UK &amp; Global <span className="text-[#25c96f]">Channels</span>
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#c6cbd2]">
              Explore organised UK regional categories across England, Scotland, Wales and
              Northern Ireland alongside British sports, cinema, documentaries and
              international bouquets. Use a 24-hour free trial to confirm live line-up
              availability on your own device.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/free-trial"
                className="btn-emerald rounded-[5px] px-8 py-3.5 text-sm font-semibold uppercase tracking-wider"
              >
                Get 24-Hour Free Trial
              </Link>
              <Link
                href="/subscription"
                className="btn-dark-header rounded-[5px] px-7 py-3.5 text-sm font-medium"
              >
                View GBP Plans
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <ChannelDirectory />
        </div>
      </section>

      <TrialCtaBanner
        subtitle="Check live UK regional groups, matchday sports categories and EPG timing firsthand during your 24-hour free trial before subscribing."
      />
    </>
  );
}

import React from "react";
import { buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { BlogListingClient } from "@/components/BlogListingClient";
import { TrialCtaBanner } from "@/components/TrialCtaBanner";

export const metadata = buildMetadata({
  title: "UK IPTV Blog — Firestick Guides, Smart TV Tutorials, Troubleshooting & Pricing",
  description:
    "Browse 26 original UK IPTV articles covering Firestick apps, Samsung & LG Smart TV setup, UK broadband buffering fixes, GMT/BST EPG guides, GBP pricing and UK legality.",
  path: "/blog",
  keywords: [
    "IPTV UK blog",
    "Firestick IPTV guides UK",
    "IPTV troubleshooting UK",
    "UK IPTV buyer guides",
  ],
});

export default function BlogPage() {
  return (
    <>
      <section className="page-header-ambient border-b border-white/10 py-14 sm:py-16">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Blog", path: "/blog" },
            ]}
          />
          <p className="font-display text-3xl font-semibold text-white sm:text-4xl">
            IPTV <span className="text-[#25c96f]">Blog</span>
          </p>

          <div className="mx-auto mt-8 max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-md border border-white/15 bg-white/[0.06] px-4 py-1.5 text-xs font-medium text-[#d1d1d1]">
              <span className="h-2 w-2 rounded-full bg-[#25c96f]" />
              UK Blog
            </span>
            <h1 className="mt-4 font-display text-4xl font-semibold text-white sm:text-5xl">
              News &amp; <span className="text-[#25c96f]">Articles</span>
            </h1>
            <p className="mt-3 text-base leading-relaxed text-[#c6cbd2]">
              Stay informed with practical UK guides, Firestick &amp; Smart TV tutorials,
              broadband troubleshooting fixes, GBP pricing analyses and consumer safety
              checklists written specifically for British viewers.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <BlogListingClient />
        </div>
      </section>

      <TrialCtaBanner />
    </>
  );
}

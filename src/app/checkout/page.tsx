import React, { Suspense } from "react";
import { buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CheckoutClient } from "@/components/CheckoutClient";

export const metadata = buildMetadata({
  title: "UK Subscription Checkout — GBP (£) Order Summary",
  description:
    "Review your selected UK IPTV subscription plan in GBP (£), apply eligible promotional codes, and request activation with Pillar IPTV UK.",
  path: "/checkout",
});

export default function CheckoutPage() {
  return (
    <section className="page-header-ambient py-14 sm:py-16">
      <div className="mx-auto max-w-[1140px] px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { name: "Home", path: "/" },
            { name: "Subscription", path: "/subscription" },
            { name: "Checkout", path: "/checkout" },
          ]}
        />
        <h1 className="mb-8 font-display text-4xl font-semibold text-white sm:text-5xl">
          UK Subscription <span className="text-[#25c96f]">Checkout</span>
        </h1>
        <Suspense
          fallback={
            <div className="dark-card p-8 text-center text-sm text-[#9aa3ad]">
              Loading UK pricing summary...
            </div>
          }
        >
          <CheckoutClient />
        </Suspense>
      </div>
    </section>
  );
}

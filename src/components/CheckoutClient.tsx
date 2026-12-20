"use client";

import React, { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { CheckCircle2, MessageCircle, ShieldCheck, Tag } from "lucide-react";
import {
  SUBSCRIPTION_PLANS,
  PRICING_DISCLAIMER,
  formatGbp,
  getPlanById,
} from "@/config/pricing";
import { siteConfig, getWhatsAppUrl } from "@/config/site";

export function CheckoutClient() {
  const searchParams = useSearchParams();
  const initialPlan = getPlanById(searchParams.get("plan")) ?? SUBSCRIPTION_PLANS[3];

  const [selectedPlanId, setSelectedPlanId] = useState(initialPlan.id);
  const [promoInput, setPromoInput] = useState("");
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoMessage, setPromoMessage] = useState<string | null>(null);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [device, setDevice] = useState("Amazon Fire TV Stick");
  const [ukRegion, setUkRegion] = useState("England");
  const [submitting, setSubmitting] = useState(false);
  const [orderRef, setOrderRef] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const plan = useMemo(
    () => SUBSCRIPTION_PLANS.find((p) => p.id === selectedPlanId) ?? SUBSCRIPTION_PLANS[0],
    [selectedPlanId]
  );

  const discountAmount = promoApplied
    ? Number(((plan.priceGbp * siteConfig.promoCode.discountPercent) / 100).toFixed(2))
    : 0;
  const finalTotal = Number((plan.priceGbp - discountAmount).toFixed(2));

  const handleApplyPromo = () => {
    const cleaned = promoInput.trim().toUpperCase();
    if (cleaned === siteConfig.promoCode.code.toUpperCase() && siteConfig.promoCode.active) {
      setPromoApplied(true);
      setPromoMessage(
        `Code "${siteConfig.promoCode.code}" applied (${siteConfig.promoCode.discountPercent}% off).`
      );
    } else {
      setPromoApplied(false);
      setPromoMessage(`Invalid promo code. Try "${siteConfig.promoCode.code}".`);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "order",
          firstName: fullName,
          email,
          subject: `UK Subscription Order — ${plan.name}`,
          message: `Plan: ${plan.name}\nTotal: ${formatGbp(finalTotal)} GBP${promoApplied ? ` (Promo ${siteConfig.promoCode.code})` : ""}\nDevice: ${device}\nUK Region: ${ukRegion}`,
        }),
      });
      const data = (await res.json()) as { error?: string; referenceId: string };
      if (!res.ok) throw new Error(data.error || "Could not create order enquiry.");
      setOrderRef(data.referenceId);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setSubmitting(false);
    }
  };

  if (orderRef) {
    const waText = `Hello Pillar IPTV UK, I have submitted order ${orderRef} for ${plan.name} (${formatGbp(finalTotal)} GBP${promoApplied ? ` with promo ${siteConfig.promoCode.code}` : ""}). Device: ${device}, UK Region: ${ukRegion}.`;
    return (
      <div className="emerald-glass-panel mx-auto max-w-2xl p-8 text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-[#25c96f]" />
        <h2 className="mt-4 font-display text-3xl font-semibold text-white">
          UK Order Enquiry Confirmed
        </h2>
        <p className="mt-2 text-sm text-[#c6cbd2]">
          Order Reference: <strong className="text-[#a4ffb1]">{orderRef}</strong>
        </p>
        <div className="mt-5 rounded-xl border border-white/10 bg-black/40 p-4 text-left text-sm text-[#d1d1d1]">
          <p>
            <strong className="text-white">Plan:</strong> {plan.name}
          </p>
          <p>
            <strong className="text-white">Quoted Total:</strong> {formatGbp(finalTotal)} GBP
          </p>
          <p>
            <strong className="text-white">Device:</strong> {device} ({ukRegion})
          </p>
        </div>
        <p className="mt-4 text-sm text-[#b8bec7]">
          No payment has been charged online yet. Complete payment and receive your UK
          activation credentials securely via our UK support desk on WhatsApp or email.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a
            href={getWhatsAppUrl(waText)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-neon-trial inline-flex items-center gap-2 rounded-lg px-7 py-3.5 text-sm font-bold uppercase tracking-wider"
          >
            <MessageCircle className="h-4 w-4" />
            Complete Activation on WhatsApp
          </a>
          <Link href="/installation" className="btn-dark-header rounded-lg px-6 py-3.5 text-sm">
            View Setup Guides
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      {/* Left: Customer & Device Form */}
      <form onSubmit={handleSubmit} className="dark-card space-y-5 p-6 sm:p-8 lg:col-span-7">
        <h2 className="font-display text-2xl font-semibold text-white">
          1. Select Your UK Plan &amp; Details
        </h2>

        <div>
          <label htmlFor="chk-plan" className="block text-sm font-semibold text-white">
            UK Subscription Plan
          </label>
          <select
            id="chk-plan"
            value={selectedPlanId}
            onChange={(e) => setSelectedPlanId(e.target.value)}
            className="mt-2 w-full rounded-md bg-white px-4 py-3 text-sm font-medium text-zinc-900 focus:outline-none focus:ring-2 focus:ring-[#25c96f]"
          >
            {SUBSCRIPTION_PLANS.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name} — {formatGbp(p.priceGbp)}
              </option>
            ))}
          </select>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="chk-name" className="block text-sm font-semibold text-white">
              Full Name <span className="text-red-400">*</span>
            </label>
            <input
              id="chk-name"
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="e.g. Charlotte Davies"
              className="mt-2 w-full rounded-md bg-white px-4 py-3 text-sm text-zinc-900 placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-[#25c96f]"
            />
          </div>
          <div>
            <label htmlFor="chk-email" className="block text-sm font-semibold text-white">
              Email Address <span className="text-red-400">*</span>
            </label>
            <input
              id="chk-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.co.uk"
              className="mt-2 w-full rounded-md bg-white px-4 py-3 text-sm text-zinc-900 placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-[#25c96f]"
            />
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="chk-device" className="block text-sm font-semibold text-white">
              Primary Device
            </label>
            <select
              id="chk-device"
              value={device}
              onChange={(e) => setDevice(e.target.value)}
              className="mt-2 w-full rounded-md bg-white px-3.5 py-3 text-sm text-zinc-900 focus:outline-none focus:ring-2 focus:ring-[#25c96f]"
            >
              <option>Amazon Fire TV Stick</option>
              <option>Samsung Smart TV</option>
              <option>LG Smart TV</option>
              <option>Android TV / Google TV</option>
              <option>Apple TV / iOS</option>
              <option>Formuler Box</option>
              <option>Windows / macOS</option>
            </select>
          </div>
          <div>
            <label htmlFor="chk-region" className="block text-sm font-semibold text-white">
              UK Nation
            </label>
            <select
              id="chk-region"
              value={ukRegion}
              onChange={(e) => setUkRegion(e.target.value)}
              className="mt-2 w-full rounded-md bg-white px-3.5 py-3 text-sm text-zinc-900 focus:outline-none focus:ring-2 focus:ring-[#25c96f]"
            >
              <option>England</option>
              <option>Scotland</option>
              <option>Wales</option>
              <option>Northern Ireland</option>
            </select>
          </div>
        </div>

        {error && (
          <p className="rounded-md border border-red-500/40 bg-red-500/10 px-4 py-2.5 text-sm text-red-300">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="btn-emerald w-full rounded-[50px] px-6 py-4 text-base font-semibold uppercase tracking-wider disabled:opacity-60 cursor-pointer"
        >
          {submitting ? "Processing..." : `Continue With ${formatGbp(finalTotal)} Plan`}
        </button>

        <p className="text-center text-xs text-[#8e95a0]">
          Prefer to test first?{" "}
          <Link href="/free-trial" className="text-[#25c96f] hover:underline">
            Request a free 24-hour UK trial instead
          </Link>
          .
        </p>
      </form>

      {/* Right: Order Summary & Promo Code */}
      <aside className="dark-card flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
        <div>
          <h2 className="font-display text-2xl font-semibold text-white">
            2. UK Order Summary
          </h2>

          <div className="mt-5 rounded-xl border border-[#25c96f]/30 bg-[#101c15] p-5">
            <p className="text-xs uppercase tracking-wider text-[#25c96f]">
              {plan.tierLabel}
            </p>
            <p className="mt-1 text-lg font-semibold text-white">{plan.name}</p>
            <ul className="mt-3 space-y-1.5 text-xs text-[#c6d6cc]">
              {plan.features.slice(0, 5).map((f) => (
                <li key={f} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#25c96f]" />
                  {f}
                </li>
              ))}
            </ul>
          </div>

          {/* Promo Code */}
          <div className="mt-6">
            <label htmlFor="promo-code" className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#b8bec7]">
              <Tag className="h-3.5 w-3.5 text-[#25c96f]" /> Promo Code
            </label>
            <div className="mt-2 flex gap-2">
              <input
                id="promo-code"
                type="text"
                value={promoInput}
                onChange={(e) => setPromoInput(e.target.value)}
                placeholder={`Try ${siteConfig.promoCode.code}`}
                className="w-full rounded-md border border-white/15 bg-[#0e1010] px-3.5 py-2.5 text-sm text-white placeholder-[#7a828c] focus:border-[#25c96f] focus:outline-none"
              />
              <button
                type="button"
                onClick={handleApplyPromo}
                className="btn-dark-header shrink-0 rounded-md px-4 py-2.5 text-xs font-semibold uppercase tracking-wider cursor-pointer"
              >
                Apply
              </button>
            </div>
            {promoMessage && (
              <p
                className={`mt-2 text-xs ${
                  promoApplied ? "text-[#25c96f]" : "text-amber-300"
                }`}
              >
                {promoMessage}
              </p>
            )}
          </div>

          {/* Totals */}
          <div className="mt-6 space-y-2 border-t border-white/10 pt-4 text-sm">
            <div className="flex justify-between text-[#c6cbd2]">
              <span>Subtotal</span>
              <span>{formatGbp(plan.priceGbp)}</span>
            </div>
            {promoApplied && (
              <div className="flex justify-between text-[#25c96f]">
                <span>Promo ({siteConfig.promoCode.code})</span>
                <span>-{formatGbp(discountAmount)}</span>
              </div>
            )}
            <div className="flex justify-between border-t border-white/10 pt-3 text-lg font-bold text-white">
              <span>Total (GBP)</span>
              <span className="text-[#25c96f]">{formatGbp(finalTotal)}</span>
            </div>
          </div>
        </div>

        <div className="mt-6 space-y-3 border-t border-white/10 pt-5 text-xs text-[#8e95a0]">
          <p className="flex items-start gap-2">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#25c96f]" />
            <span>
              Review our{" "}
              <Link href="/refund-policy" className="text-[#25c96f] hover:underline">
                UK Refund Policy
              </Link>{" "}
              and{" "}
              <Link href="/terms-of-service" className="text-[#25c96f] hover:underline">
                Terms of Service
              </Link>{" "}
              before completing payment.
            </span>
          </p>
          <p>{PRICING_DISCLAIMER}</p>
        </div>
      </aside>
    </div>
  );
}

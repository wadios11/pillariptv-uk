"use client";

import React, { useState } from "react";
import { CheckCircle2, MessageCircle, Send } from "lucide-react";
import { RESELLER_PACKAGES, formatGbp } from "@/config/pricing";
import { getWhatsAppUrl } from "@/config/site";

export function ResellerInquiryForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [pkg, setPkg] = useState(RESELLER_PACKAGES[1].id);
  const [experience, setExperience] = useState("New UK Reseller");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [refId, setRefId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const selectedPkg = RESELLER_PACKAGES.find((p) => p.id === pkg) ?? RESELLER_PACKAGES[0];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "reseller",
          firstName: name,
          email,
          subject: `UK Reseller Enquiry — ${selectedPkg.title}`,
          message: `Package: ${selectedPkg.title} (${formatGbp(selectedPkg.priceGbp)})\nExperience: ${experience}\nNotes: ${notes || "None"}`,
        }),
      });
      const data = (await res.json()) as { error?: string; referenceId: string };
      if (!res.ok) throw new Error(data.error || "Could not submit reseller enquiry.");
      setRefId(data.referenceId);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setSubmitting(false);
    }
  };

  if (refId) {
    const waMsg = `Hello Pillar IPTV UK Partner Desk, I submitted a UK reseller enquiry (Ref: ${refId}) for ${selectedPkg.title}. Name: ${name}.`;
    return (
      <div className="emerald-glass-panel p-8 text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-[#25c96f]" />
        <h3 className="mt-4 font-display text-3xl font-semibold text-white">
          Reseller Enquiry Received
        </h3>
        <p className="mt-2 text-sm text-[#c6cbd2]">
          Partner Reference: <strong className="text-[#a4ffb1]">{refId}</strong>
        </p>
        <p className="mx-auto mt-3 max-w-lg text-sm text-[#c6cbd2]">
          Our UK partner onboarding desk has logged your interest in the{" "}
          <strong>{selectedPkg.title}</strong> package. Connect on WhatsApp below for a
          live panel walkthrough.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a
            href={getWhatsAppUrl(waMsg)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-neon-trial inline-flex items-center gap-2 rounded-lg px-7 py-3.5 text-sm font-bold uppercase tracking-wider"
          >
            <MessageCircle className="h-4 w-4" />
            Message Partner Desk on WhatsApp
          </a>
          <button
            type="button"
            onClick={() => setRefId(null)}
            className="btn-dark-header rounded-lg px-6 py-3.5 text-sm cursor-pointer"
          >
            Send Another Enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="dark-card space-y-5 p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="res-name" className="block text-sm font-semibold text-white">
            Full Name <span className="text-red-400">*</span>
          </label>
          <input
            id="res-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="mt-2 w-full rounded-md bg-white px-4 py-3 text-sm text-zinc-900 placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-[#25c96f]"
          />
        </div>
        <div>
          <label htmlFor="res-email" className="block text-sm font-semibold text-white">
            Email Address <span className="text-red-400">*</span>
          </label>
          <input
            id="res-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="partner@yourdomain.co.uk"
            className="mt-2 w-full rounded-md bg-white px-4 py-3 text-sm text-zinc-900 placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-[#25c96f]"
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="res-pkg" className="block text-sm font-semibold text-white">
            Credit Package Interest
          </label>
          <select
            id="res-pkg"
            value={pkg}
            onChange={(e) => setPkg(e.target.value)}
            className="mt-2 w-full rounded-md bg-white px-3.5 py-3 text-sm text-zinc-900 focus:outline-none focus:ring-2 focus:ring-[#25c96f]"
          >
            {RESELLER_PACKAGES.map((p) => (
              <option key={p.id} value={p.id}>
                {p.title} — {formatGbp(p.priceGbp)}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="res-exp" className="block text-sm font-semibold text-white">
            Current Experience
          </label>
          <select
            id="res-exp"
            value={experience}
            onChange={(e) => setExperience(e.target.value)}
            className="mt-2 w-full rounded-md bg-white px-3.5 py-3 text-sm text-zinc-900 focus:outline-none focus:ring-2 focus:ring-[#25c96f]"
          >
            <option value="New UK Reseller">Starting a new UK reseller panel</option>
            <option value="Existing Reseller">Migrating an existing customer base</option>
            <option value="Sub-Reseller Network">Managing sub-resellers across the UK</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="res-notes" className="block text-sm font-semibold text-white">
          Questions or Requirements
        </label>
        <textarea
          id="res-notes"
          rows={3}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Tell us about your expected monthly UK subscriber volume or panel questions..."
          className="mt-2 w-full rounded-md bg-white px-4 py-3 text-sm text-zinc-900 placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-[#25c96f]"
        />
      </div>

      {error && (
        <p className="rounded-md border border-red-500/40 bg-red-500/10 px-4 py-2.5 text-sm text-red-300">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="btn-emerald inline-flex items-center gap-2 rounded-[5px] px-8 py-3.5 text-sm font-semibold uppercase tracking-wider disabled:opacity-60 cursor-pointer"
      >
        <Send className="h-4 w-4" />
        {submitting ? "Submitting..." : "Request Reseller Onboarding"}
      </button>
    </form>
  );
}

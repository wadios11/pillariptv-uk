"use client";

import React, { useState } from "react";
import { CheckCircle2, MessageCircle, Send } from "lucide-react";
import { getWhatsAppUrl } from "@/config/site";

const DEVICE_OPTIONS = [
  "Amazon Fire TV Stick (4K / 4K Max / Lite)",
  "Samsung Smart TV (Tizen)",
  "LG Smart TV (webOS)",
  "Android TV / Google TV / NVIDIA Shield",
  "Apple TV / iPhone / iPad",
  "Formuler / Set-Top Box",
  "Windows / macOS",
  "Other / Not sure yet",
];

const PLAYER_OPTIONS = [
  "TiviMate",
  "OTT Navigator",
  "IBO Pro Player",
  "IPTV Smarters Pro",
  "iPlayTV",
  "Need a recommendation",
];

export function TrialRequestForm() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [device, setDevice] = useState(DEVICE_OPTIONS[0]);
  const [player, setPlayer] = useState(PLAYER_OPTIONS[0]);
  const [region, setRegion] = useState("England");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "trial",
          firstName: fullName,
          email,
          subject: `24-Hour UK Free Trial Request (${device})`,
          message: `Device: ${device}\nPreferred App: ${player}\nUK Region: ${region}\nNotes: ${notes || "None"}`,
        }),
      });
      const data = (await res.json()) as { error?: string; referenceId: string };
      if (!res.ok) throw new Error(data.error || "Could not submit trial request.");
      setSubmittedRef(data.referenceId);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (submittedRef) {
    const waText = `Hello Pillar IPTV UK, I just submitted a 24-hour UK free trial request (Ref: ${submittedRef}). Name: ${fullName}, Device: ${device}, App: ${player}, UK Region: ${region}.`;
    return (
      <div className="emerald-glass-panel p-8 text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-[#25c96f]" />
        <h3 className="mt-4 font-display text-3xl font-semibold text-white">
          UK Free Trial Request Received
        </h3>
        <p className="mt-2 text-sm text-[#c6cbd2]">
          Reference ID: <strong className="text-[#a4ffb1]">{submittedRef}</strong>
        </p>
        <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-[#c6cbd2]">
          We have logged your 24-hour trial details for <strong>{device}</strong> ({region}
          ). For faster activation, click below to send your reference directly to our UK
          WhatsApp desk.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <a
            href={getWhatsAppUrl(waText)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-neon-trial inline-flex items-center gap-2 rounded-lg px-7 py-3.5 text-sm font-bold uppercase tracking-wider"
          >
            <MessageCircle className="h-4 w-4" />
            Fast-Track via WhatsApp
          </a>
          <button
            type="button"
            onClick={() => setSubmittedRef(null)}
            className="btn-dark-header rounded-lg px-6 py-3.5 text-sm cursor-pointer"
          >
            Submit Another Request
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="dark-card space-y-5 p-6 sm:p-8"
      aria-label="24-Hour UK Free Trial Request Form"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="trial-name" className="block text-sm font-semibold text-white">
            Your Name <span className="text-red-400">*</span>
          </label>
          <input
            id="trial-name"
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="e.g. Oliver Smith"
            className="mt-2 w-full rounded-md bg-white px-4 py-3 text-sm text-zinc-900 placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-[#25c96f]"
          />
        </div>
        <div>
          <label htmlFor="trial-email" className="block text-sm font-semibold text-white">
            Email Address <span className="text-red-400">*</span>
          </label>
          <input
            id="trial-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.co.uk"
            className="mt-2 w-full rounded-md bg-white px-4 py-3 text-sm text-zinc-900 placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-[#25c96f]"
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-3">
        <div>
          <label htmlFor="trial-device" className="block text-sm font-semibold text-white">
            Primary UK Device
          </label>
          <select
            id="trial-device"
            value={device}
            onChange={(e) => setDevice(e.target.value)}
            className="mt-2 w-full rounded-md bg-white px-3.5 py-3 text-sm text-zinc-900 focus:outline-none focus:ring-2 focus:ring-[#25c96f]"
          >
            {DEVICE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="trial-player" className="block text-sm font-semibold text-white">
            Preferred IPTV App
          </label>
          <select
            id="trial-player"
            value={player}
            onChange={(e) => setPlayer(e.target.value)}
            className="mt-2 w-full rounded-md bg-white px-3.5 py-3 text-sm text-zinc-900 focus:outline-none focus:ring-2 focus:ring-[#25c96f]"
          >
            {PLAYER_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="trial-region" className="block text-sm font-semibold text-white">
            UK Nation / Region
          </label>
          <select
            id="trial-region"
            value={region}
            onChange={(e) => setRegion(e.target.value)}
            className="mt-2 w-full rounded-md bg-white px-3.5 py-3 text-sm text-zinc-900 focus:outline-none focus:ring-2 focus:ring-[#25c96f]"
          >
            <option value="England">England</option>
            <option value="Scotland">Scotland</option>
            <option value="Wales">Wales</option>
            <option value="Northern Ireland">Northern Ireland</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="trial-notes" className="block text-sm font-semibold text-white">
          Optional Notes (e.g. UK broadband provider or setup question)
        </label>
        <textarea
          id="trial-notes"
          rows={3}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Let us know if you need help installing your player app..."
          className="mt-2 w-full rounded-md bg-white px-4 py-3 text-sm text-zinc-900 placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-[#25c96f]"
        />
      </div>

      {error && (
        <p className="rounded-md border border-red-500/40 bg-red-500/10 px-4 py-2.5 text-sm text-red-300">
          {error}
        </p>
      )}

      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
        <button
          type="submit"
          disabled={submitting}
          className="btn-emerald inline-flex items-center gap-2 rounded-[5px] px-8 py-3.5 text-sm font-semibold uppercase tracking-wider disabled:opacity-60 cursor-pointer"
        >
          <Send className="h-4 w-4" />
          {submitting ? "Sending Request..." : "Request 24-Hour Free Trial"}
        </button>
        <p className="text-xs text-[#9aa3ad]">
          No payment card required · Zero obligation
        </p>
      </div>
    </form>
  );
}

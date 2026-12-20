"use client";

import React, { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";

export function ContactForm() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [refId, setRefId] = useState<string | null>(null);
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
          type: "contact",
          firstName,
          lastName,
          email,
          subject,
          message,
        }),
      });
      const data = (await res.json()) as { error?: string; referenceId: string };
      if (!res.ok) throw new Error(data.error || "Could not send message.");
      setRefId(data.referenceId);
      setFirstName("");
      setLastName("");
      setEmail("");
      setSubject("");
      setMessage("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not send message.");
    } finally {
      setSubmitting(false);
    }
  };

  if (refId) {
    return (
      <div className="emerald-glass-panel p-8 text-center">
        <CheckCircle2 className="mx-auto h-11 w-11 text-[#25c96f]" />
        <h3 className="mt-4 font-display text-3xl font-semibold text-white">
          Message Sent
        </h3>
        <p className="mt-2 text-sm text-[#c6cbd2]">
          UK Support Ticket: <strong className="text-[#a4ffb1]">{refId}</strong>
        </p>
        <p className="mt-2 text-sm text-[#b8bec7]">
          Thank you for getting in touch. Our UK support team will respond by email as
          soon as possible.
        </p>
        <button
          type="button"
          onClick={() => setRefId(null)}
          className="btn-dark-header mt-6 rounded-md px-6 py-2.5 text-sm cursor-pointer"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="c-first" className="block text-sm font-semibold text-white">
            First Name <span className="text-red-400">*</span>
          </label>
          <input
            id="c-first"
            type="text"
            required
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            placeholder="First name here"
            className="mt-2 w-full rounded-md bg-white px-4 py-3 text-sm text-zinc-900 placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-[#25c96f]"
          />
        </div>
        <div>
          <label htmlFor="c-last" className="block text-sm font-semibold text-white">
            Last Name <span className="text-red-400">*</span>
          </label>
          <input
            id="c-last"
            type="text"
            required
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            placeholder="Last name here"
            className="mt-2 w-full rounded-md bg-white px-4 py-3 text-sm text-zinc-900 placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-[#25c96f]"
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="c-email" className="block text-sm font-semibold text-white">
            Email Address <span className="text-red-400">*</span>
          </label>
          <input
            id="c-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Add email"
            className="mt-2 w-full rounded-md bg-white px-4 py-3 text-sm text-zinc-900 placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-[#25c96f]"
          />
        </div>
        <div>
          <label htmlFor="c-subject" className="block text-sm font-semibold text-white">
            Subject <span className="text-red-400">*</span>
          </label>
          <input
            id="c-subject"
            type="text"
            required
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="How can we help you?"
            className="mt-2 w-full rounded-md bg-white px-4 py-3 text-sm text-zinc-900 placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-[#25c96f]"
          />
        </div>
      </div>

      <div>
        <label htmlFor="c-msg" className="block text-sm font-semibold text-white">
          Comments / Questions <span className="text-red-400">*</span>
        </label>
        <textarea
          id="c-msg"
          rows={5}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us about your device, UK broadband setup, subscription enquiry, or refund question..."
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
        {submitting ? "Sending..." : "Send Message"}
      </button>
    </form>
  );
}

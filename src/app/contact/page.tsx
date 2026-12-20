import React from "react";
import Link from "next/link";
import { Mail, MessageCircle, Clock, HelpCircle } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { siteConfig, getWhatsAppUrl } from "@/config/site";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ContactForm } from "@/components/ContactForm";
import { ObfuscatedEmail } from "@/components/ObfuscatedEmail";

export const metadata = buildMetadata({
  title: "Contact Pillar IPTV UK — Support & Enquiries",
  description:
    "Contact Pillar IPTV UK for help with GBP subscriptions, 24-hour free trials, Firestick & Smart TV setup, UK EPG troubleshooting and refund enquiries.",
  path: "/contact",
  keywords: ["contact IPTV UK", "UK IPTV customer support", "IPTV help United Kingdom"],
});

export default function ContactPage() {
  return (
    <>
      <section className="page-header-ambient border-b border-white/10 py-12 sm:py-14">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Contact Us", path: "/contact" },
            ]}
          />
          <h1 className="font-display text-4xl font-semibold text-white sm:text-5xl">
            Contact <span className="text-[#25c96f]">{siteConfig.brandName}</span>
          </h1>
        </div>
      </section>

      <section className="py-14 sm:py-18">
        <div className="mx-auto grid max-w-[1200px] items-start gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Left: Send Us a Message (exact reference layout) */}
          <div className="dark-card p-6 sm:p-8 lg:col-span-6">
            <h2 className="mb-6 text-center font-display text-3xl font-semibold text-white sm:text-4xl">
              Send Us a
              <br />
              <span className="text-[#25c96f]">Message</span>
            </h2>
            <ContactForm />
          </div>

          {/* Right: Get in Touch */}
          <div className="space-y-6 lg:col-span-6">
            <div>
              <span className="inline-flex items-center gap-2 rounded-md border border-white/15 bg-white/[0.06] px-4 py-1.5 text-xs font-medium text-[#d1d1d1]">
                <span className="h-2 w-2 rounded-full bg-[#25c96f]" />
                Contact {siteConfig.brandName}
              </span>
              <h2 className="mt-4 font-display text-4xl font-semibold text-white sm:text-5xl">
                Get <span className="text-[#25c96f]">in Touch</span>
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#c6cbd2]">
                Whether you have technical questions about Firestick or Samsung Smart TV
                setup, subscription enquiries in GBP (£), or need troubleshooting help on
                UK broadband, our support team is ready to assist.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <a
                href={getWhatsAppUrl(
                  "Hello Pillar IPTV UK, I have a support enquiry."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="dark-card flex flex-col items-start p-6 transition-colors hover:border-[#25c96f]"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#25c96f] text-black">
                  <MessageCircle className="h-6 w-6" />
                </div>
                <h3 className="mt-4 text-xl font-semibold text-[#25c96f]">WhatsApp</h3>
                <p className="mt-1 text-sm text-[#c6cbd2]">
                  Fast UK setup &amp; trial enquiries
                </p>
                <span className="mt-3 text-xs font-semibold text-white">
                  Chat on WhatsApp →
                </span>
              </a>

              <div className="dark-card flex flex-col items-start p-6 transition-colors hover:border-[#25c96f]">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#25c96f] text-black">
                  <Mail className="h-6 w-6" />
                </div>
                <h3 className="mt-4 text-xl font-semibold text-[#25c96f]">Email</h3>
                <p className="mt-1 break-all text-sm text-[#c6cbd2]">
                  <ObfuscatedEmail className="text-[#c6cbd2] hover:text-[#25c96f]" />
                </p>
                <span className="mt-3 text-xs font-semibold text-white">
                  <ObfuscatedEmail label="Send an Email →" className="text-white hover:text-[#25c96f]" />
                </span>
              </div>
            </div>

            <div className="dark-card space-y-3 p-6 text-sm text-[#c6cbd2]">
              <p className="flex items-center gap-2.5 font-semibold text-white">
                <Clock className="h-4 w-4 text-[#25c96f]" /> UK Support Hours
              </p>
              <p>{siteConfig.supportHours}</p>
              <p className="flex items-center gap-2.5 pt-2 font-semibold text-white">
                <HelpCircle className="h-4 w-4 text-[#25c96f]" /> Need a hand right now?
              </p>
              <div className="flex flex-wrap gap-4 text-xs">
                <Link href="/installation" className="text-[#25c96f] hover:underline">
                  Installation Guides →
                </Link>
                <Link href="/faq" className="text-[#25c96f] hover:underline">
                  FAQ Hub →
                </Link>
                <Link href="/refund-policy" className="text-[#25c96f] hover:underline">
                  Refund Policy →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

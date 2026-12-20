import React from "react";
import Link from "next/link";
import { Mail, MessageCircle, MapPin } from "lucide-react";
import { siteConfig, getWhatsAppUrl } from "@/config/site";
import { PillarLogo } from "./PillarLogo";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#090909]">
      <div className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link href="/" aria-label={siteConfig.brandName}>
              <PillarLogo compact />
            </Link>
            <p className="text-sm leading-relaxed text-[#a8adb5]">
              UK-focused IPTV streaming platform, setup documentation, and flexible GBP
              (£) subscription packages built for households across England, Scotland,
              Wales and Northern Ireland.
            </p>
            <div className="space-y-2 text-xs text-[#8e95a0]">
              <p className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-[#25c96f]" />
                Serving the United Kingdom (GBP £ · GMT/BST)
              </p>
              <p className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 text-[#25c96f]" />
                <a
                  href={`mailto:${siteConfig.supportEmail}`}
                  className="hover:text-[#25c96f] transition-colors"
                >
                  {siteConfig.supportEmail}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <MessageCircle className="h-3.5 w-3.5 text-[#25c96f]" />
                <a
                  href={getWhatsAppUrl("Hello Pillar IPTV UK, I have a quick question about UK plans.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#25c96f] transition-colors"
                >
                  WhatsApp UK Support
                </a>
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h2 className="font-display text-lg font-semibold text-white mb-4">
              Quick Links
            </h2>
            <ul className="space-y-2.5 text-sm">
              {siteConfig.footerLinks.quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[#c0c4cb] transition-colors hover:text-[#25c96f]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h2 className="font-display text-lg font-semibold text-white mb-4">
              Guides &amp; Support
            </h2>
            <ul className="space-y-2.5 text-sm">
              {siteConfig.footerLinks.resources.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[#c0c4cb] transition-colors hover:text-[#25c96f]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Policies & Compliance */}
          <div>
            <h2 className="font-display text-lg font-semibold text-white mb-4">
              Legal &amp; Policies
            </h2>
            <ul className="space-y-2.5 text-sm">
              {siteConfig.footerLinks.legal.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[#c0c4cb] transition-colors hover:text-[#25c96f]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-5 rounded-lg border border-white/10 bg-white/[0.02] p-3 text-xs leading-relaxed text-[#8e95a0]">
              Viewers in the UK are responsible for ensuring compliance with UK
              copyright legislation and TV Licensing requirements where live broadcast
              television is watched.
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#8e95a0] sm:flex-row">
          <p>
            Copyright &copy; {year} {siteConfig.brandName}. All rights reserved.
          </p>
          <p>United Kingdom Edition · Prices in GBP (£) · Dates in DD/MM/YYYY</p>
        </div>
      </div>
    </footer>
  );
}

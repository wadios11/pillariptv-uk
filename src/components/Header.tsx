"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { PillarLogo } from "./PillarLogo";

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/[0.06] bg-[#0c0c0c]/92 backdrop-blur-md">
      <div className="mx-auto flex h-[84px] max-w-[1280px] items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex shrink-0 items-center focus:outline-none"
          aria-label={`${siteConfig.brandName} Home`}
        >
          <PillarLogo />
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
          {siteConfig.navLinks.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-md px-3 py-2 text-[15px] font-normal transition-colors ${
                  active
                    ? "text-[#25c96f] font-semibold"
                    : "text-white/90 hover:text-[#25c96f]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/free-trial"
            className="btn-neon-trial rounded-[6px] px-6 py-3 text-[15px] font-bold tracking-wide shadow-[0_0_20px_rgba(37,201,111,0.35)]"
          >
            Get Free Trial
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-md border border-white/15 p-2.5 text-white hover:border-[#25c96f] hover:text-[#25c96f] lg:hidden"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#0e0e0e] lg:hidden">
          <nav
            aria-label="Mobile navigation"
            className="mx-auto flex max-w-[1280px] flex-col gap-1 px-4 py-4"
          >
            {siteConfig.navLinks.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-md px-3.5 py-2.5 text-[15px] transition-colors ${
                    active
                      ? "bg-[#25c96f]/15 text-[#25c96f] font-semibold"
                      : "text-white/90 hover:bg-white/5 hover:text-[#25c96f]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <div className="mt-3 flex flex-col gap-2.5 border-t border-white/10 pt-3">
              <Link
                href="/free-trial"
                onClick={() => setMobileOpen(false)}
                className="btn-neon-trial rounded-[6px] px-5 py-3 text-center text-sm font-bold uppercase tracking-wide"
              >
                Get Free Trial
              </Link>
              <Link
                href="/subscription"
                onClick={() => setMobileOpen(false)}
                className="rounded-[6px] border-2 border-[#25c96f] bg-[#25c96f]/10 px-5 py-3 text-center text-sm font-bold uppercase tracking-wide text-white"
              >
                Check Pricing
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

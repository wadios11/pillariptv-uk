import React from "react";
import Link from "next/link";

export default function NotFound() {
  return (
    <section className="hero-ambient flex min-h-[65vh] items-center justify-center px-4 py-20">
      <div className="emerald-glass-panel max-w-xl p-10 text-center">
        <p className="font-display text-6xl font-semibold text-[#25c96f]">404</p>
        <h1 className="mt-3 font-display text-3xl font-semibold text-white">
          Page Not Found
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#c6cbd2]">
          The page you are looking for may have moved or been updated for our UK edition.
          Use the links below to explore our UK plans, installation guides, or blog.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="btn-emerald rounded-[5px] px-7 py-3 text-xs font-semibold uppercase tracking-wider"
          >
            Back to Home
          </Link>
          <Link
            href="/subscription"
            className="btn-dark-header rounded-[5px] px-7 py-3 text-xs font-medium"
          >
            View UK Plans
          </Link>
          <Link
            href="/blog"
            className="btn-dark-header rounded-[5px] px-7 py-3 text-xs font-medium"
          >
            Browse UK Blog
          </Link>
        </div>
      </div>
    </section>
  );
}

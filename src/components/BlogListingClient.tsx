"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Search, Calendar, Clock, ArrowRight } from "lucide-react";
import {
  ALL_BLOG_ARTICLES,
  BLOG_CATEGORIES,
  type BlogCategory,
} from "@/content/blog";
import { formatUkDate } from "@/lib/format";

const PAGE_SIZE = 9;

export function BlogListingClient() {
  const [selectedCategory, setSelectedCategory] = useState<"All" | BlogCategory>("All");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_BLOG_ARTICLES.filter((article) => {
      const catMatch =
        selectedCategory === "All" || article.category === selectedCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.tags.some((t) => t.toLowerCase().includes(q)) ||
        article.category.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, query]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const paginated = filtered.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  const handleCategoryClick = (cat: "All" | BlogCategory) => {
    setSelectedCategory(cat);
    setPage(1);
  };

  return (
    <div>
      {/* Search + Category Controls */}
      <div className="mb-10 space-y-5">
        <div className="relative mx-auto max-w-xl">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8e95a0]" />
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
            placeholder="Search UK IPTV guides (Firestick, Samsung TV, EPG, Buffering, VPN, GBP)..."
            aria-label="Search blog articles"
            className="w-full rounded-lg border border-white/15 bg-[#111312] py-3.5 pl-11 pr-4 text-sm text-white placeholder-[#7a828c] focus:border-[#25c96f] focus:outline-none"
          />
        </div>

        <div
          className="flex flex-wrap justify-center gap-2"
          role="tablist"
          aria-label="Blog categories"
        >
          {(["All", ...BLOG_CATEGORIES] as const).map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleCategoryClick(cat)}
                className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer sm:text-sm sm:normal-case sm:tracking-normal ${
                  active
                    ? "bg-[#25c96f] text-black shadow-[0_0_16px_rgba(37,201,111,0.3)]"
                    : "border border-white/15 bg-white/[0.04] text-[#d1d1d1] hover:border-[#25c96f]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Results count */}
      <p className="mb-6 text-xs uppercase tracking-wider text-[#8e95a0]">
        Showing {paginated.length} of {filtered.length} UK articles
      </p>

      {/* 3-Column Blog Card Grid matching reference */}
      {paginated.length === 0 ? (
        <div className="dark-card p-12 text-center">
          <p className="text-base text-[#c6cbd2]">
            No articles matched &ldquo;{query}&rdquo;. Try clearing the search or picking
            another category.
          </p>
        </div>
      ) : (
        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {paginated.map((article) => (
            <article
              key={article.slug}
              className="dark-card group flex flex-col overflow-hidden transition-all duration-200 hover:-translate-y-1 hover:border-[#25c96f]/55"
            >
              <Link href={`/blog/${article.slug}`} className="relative block aspect-[16/10] overflow-hidden bg-[#121614]">
                <Image
                  src={article.featuredImage}
                  alt={article.featuredImageAlt}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
                <span className="absolute bottom-3 left-3 rounded bg-[#25c96f] px-3 py-1 text-xs font-bold text-black">
                  {article.category}
                </span>
              </Link>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-center gap-4 text-xs text-[#8e95a0]">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5 text-[#25c96f]" />
                      {formatUkDate(article.publishedAt)}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5 text-[#25c96f]" />
                      {article.readingTimeMinutes} min read
                    </span>
                  </div>

                  <h2 className="mt-3 text-lg font-semibold leading-snug text-white group-hover:text-[#25c96f] transition-colors">
                    <Link href={`/blog/${article.slug}`}>{article.title}</Link>
                  </h2>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#b8bec7] line-clamp-3">
                    {article.excerpt}
                  </p>
                </div>

                <div className="mt-5 border-t border-white/10 pt-4">
                  <Link
                    href={`/blog/${article.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#25c96f] hover:underline"
                  >
                    Read UK Guide
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <nav
          aria-label="Blog pagination"
          className="mt-12 flex items-center justify-center gap-2"
        >
          <button
            type="button"
            disabled={currentPage <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className="rounded-md border border-white/15 bg-white/[0.04] px-4 py-2 text-sm text-white transition-colors hover:border-[#25c96f] disabled:opacity-40 cursor-pointer"
          >
            Previous
          </button>

          {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
            <button
              key={num}
              type="button"
              onClick={() => setPage(num)}
              aria-current={num === currentPage ? "page" : undefined}
              className={`h-10 w-10 rounded-md text-sm font-semibold transition-all cursor-pointer ${
                num === currentPage
                  ? "bg-[#25c96f] text-black"
                  : "border border-white/15 bg-white/[0.04] text-[#d1d1d1] hover:border-[#25c96f]"
              }`}
            >
              {num}
            </button>
          ))}

          <button
            type="button"
            disabled={currentPage >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            className="rounded-md border border-white/15 bg-white/[0.04] px-4 py-2 text-sm text-white transition-colors hover:border-[#25c96f] disabled:opacity-40 cursor-pointer"
          >
            Next
          </button>
        </nav>
      )}
    </div>
  );
}

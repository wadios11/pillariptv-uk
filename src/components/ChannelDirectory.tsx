"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Search, Tv, Info } from "lucide-react";
import {
  CHANNEL_CATEGORIES,
  CHANNEL_DIRECTORY_NOTE,
  type ChannelCategory,
} from "@/config/channels";

const REGIONS: ChannelCategory["region"][] = [
  "UK & Ireland",
  "Europe",
  "North America",
  "Asia",
  "Africa",
  "Oceania",
];

export function ChannelDirectory() {
  const [selectedRegion, setSelectedRegion] =
    useState<ChannelCategory["region"]>("UK & Ireland");
  const [selectedCountryId, setSelectedCountryId] = useState<string>("united-kingdom");
  const [searchQuery, setSearchQuery] = useState("");

  const regionCountries = useMemo(
    () => CHANNEL_CATEGORIES.filter((c) => c.region === selectedRegion),
    [selectedRegion]
  );

  const activeCategory = useMemo(() => {
    const found = CHANNEL_CATEGORIES.find((c) => c.id === selectedCountryId);
    if (found && found.region === selectedRegion) return found;
    return regionCountries[0] ?? CHANNEL_CATEGORIES[0];
  }, [selectedCountryId, selectedRegion, regionCountries]);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return null;
    const matches: { country: string; flag: string; group: string; item: string }[] = [];
    for (const cat of CHANNEL_CATEGORIES) {
      for (const grp of cat.sampleGroups) {
        for (const item of grp.items) {
          if (
            item.toLowerCase().includes(q) ||
            grp.groupName.toLowerCase().includes(q) ||
            cat.country.toLowerCase().includes(q) ||
            cat.region.toLowerCase().includes(q)
          ) {
            matches.push({
              country: cat.country,
              flag: cat.flag,
              group: grp.groupName,
              item,
            });
          }
        }
      }
    }
    return matches;
  }, [searchQuery]);

  const handleRegionChange = (region: ChannelCategory["region"]) => {
    setSelectedRegion(region);
    const first = CHANNEL_CATEGORIES.find((c) => c.region === region);
    if (first) setSelectedCountryId(first.id);
  };

  return (
    <div className="mx-auto max-w-[1100px] rounded-2xl border border-white/10 bg-[#070908] p-5 shadow-2xl sm:p-8">
      {/* Search Bar */}
      <div className="relative">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8e95a0]" />
        <input
          type="search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search UK categories, regions, sports, football, cinema, or countries..."
          aria-label="Search channel categories or countries"
          className="w-full rounded-lg border border-white/15 bg-[#0e1010] py-3.5 pl-11 pr-4 text-sm text-white placeholder-[#7a828c] focus:border-[#25c96f] focus:outline-none"
        />
      </div>

      {/* Region Tabs */}
      <div className="mt-5 flex flex-wrap gap-2" role="tablist" aria-label="Channel regions">
        {REGIONS.map((region) => {
          const active = region === selectedRegion && !searchQuery.trim();
          return (
            <button
              key={region}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                setSearchQuery("");
                handleRegionChange(region);
              }}
              className={`rounded-full px-5 py-2 text-sm font-semibold transition-all cursor-pointer ${
                active
                  ? "bg-[#25c96f] text-black shadow-[0_0_20px_rgba(37,201,111,0.35)]"
                  : "bg-white/[0.05] text-[#d1d1d1] hover:bg-white/10 hover:text-white"
              }`}
            >
              {region}
            </button>
          );
        })}
      </div>

      {/* Country Pills */}
      {!searchQuery.trim() && (
        <div className="mt-4 flex flex-wrap gap-2 border-b border-white/10 pb-5">
          {regionCountries.map((cat) => {
            const active = cat.id === activeCategory.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCountryId(cat.id)}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-medium transition-all cursor-pointer ${
                  active
                    ? "border border-[#25c96f] bg-[#25c96f]/20 text-white"
                    : "border border-white/10 bg-[#121514] text-[#c0c4cb] hover:border-white/30"
                }`}
              >
                <span aria-hidden="true">{cat.flag}</span>
                {cat.country}
              </button>
            );
          })}
        </div>
      )}

      {/* Results Area */}
      <div className="mt-6">
        {searchResults ? (
          <div>
            <p className="mb-4 text-xs uppercase tracking-wider text-[#8e95a0]">
              {searchResults.length} matching categor{searchResults.length === 1 ? "y" : "ies"} found
            </p>
            {searchResults.length === 0 ? (
              <div className="rounded-xl border border-white/10 bg-white/[0.02] p-8 text-center">
                <p className="text-sm text-[#c0c4cb]">
                  No categories matched &ldquo;{searchQuery}&rdquo;. Try searching for{" "}
                  <strong className="text-white">Scotland</strong>,{" "}
                  <strong className="text-white">Football</strong>,{" "}
                  <strong className="text-white">Rugby</strong>, or{" "}
                  <strong className="text-white">News</strong>.
                </p>
              </div>
            ) : (
              <ul className="space-y-2.5 max-h-[460px] overflow-y-auto pr-1">
                {searchResults.map((row, idx) => (
                  <li
                    key={`${row.country}-${row.item}-${idx}`}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-white/10 bg-[#121413] px-4 py-3"
                  >
                    <div className="flex items-center gap-3">
                      <span aria-hidden="true">{row.flag}</span>
                      <span className="font-medium text-[#25c96f]">{row.item}</span>
                    </div>
                    <span className="text-xs text-[#8e95a0]">
                      {row.country} · {row.group}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ) : (
          <div>
            <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div>
                <h3 className="flex items-center gap-2 font-display text-2xl font-semibold text-white">
                  <span aria-hidden="true">{activeCategory.flag}</span>
                  {activeCategory.country} Bouquet Overview
                </h3>
                <p className="mt-1 text-sm text-[#a8adb5]">{activeCategory.description}</p>
              </div>
              <Link
                href="/free-trial"
                className="btn-emerald shrink-0 rounded-[5px] px-5 py-2.5 text-center text-xs font-semibold uppercase tracking-wider"
              >
                Verify via 24h Trial
              </Link>
            </div>

            <div className="space-y-6">
              {activeCategory.sampleGroups.map((group) => (
                <div key={group.groupName}>
                  <h4 className="mb-2.5 text-xs font-semibold uppercase tracking-widest text-[#9aa3ad]">
                    {group.groupName}
                  </h4>
                  <ul className="space-y-2">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-center justify-between rounded-lg border border-white/10 bg-[#121413] px-4 py-3 transition-colors hover:border-[#25c96f]/45"
                      >
                        <span className="flex items-center gap-3 text-sm font-medium text-[#25c96f]">
                          <Tv className="h-4 w-4 shrink-0 text-[#25c96f]/80" />
                          {item}
                        </span>
                        <span className="rounded bg-white/5 px-2 py-0.5 text-[11px] text-[#9aa3ad]">
                          EPG Ready
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Transparency Note */}
      <div className="mt-6 flex items-start gap-3 rounded-xl border border-[#25c96f]/25 bg-[#25c96f]/[0.06] p-4 text-xs leading-relaxed text-[#c6d6cc]">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#25c96f]" />
        <p>{CHANNEL_DIRECTORY_NOTE}</p>
      </div>
    </div>
  );
}

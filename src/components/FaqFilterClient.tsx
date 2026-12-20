"use client";

import React, { useState } from "react";
import { EXTENDED_FAQS, type FaqItem } from "@/config/faq";
import { FaqAccordion } from "./FaqAccordion";

const CATEGORIES: ("All" | FaqItem["category"])[] = [
  "All",
  "General",
  "Pricing & Trial",
  "Devices & Setup",
  "Sports & Channels",
  "Legal & Privacy",
];

export function FaqFilterClient() {
  const [selected, setSelected] = useState<"All" | FaqItem["category"]>("All");

  const filtered =
    selected === "All"
      ? EXTENDED_FAQS
      : EXTENDED_FAQS.filter((f) => f.category === selected);

  return (
    <div>
      <div className="mb-8 flex flex-wrap justify-center gap-2">
        {CATEGORIES.map((cat) => {
          const active = cat === selected;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelected(cat)}
              className={`rounded-full px-5 py-2 text-sm font-semibold transition-all cursor-pointer ${
                active
                  ? "bg-[#25c96f] text-black"
                  : "border border-white/15 bg-white/[0.04] text-[#d1d1d1] hover:border-[#25c96f]"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      <FaqAccordion items={filtered} defaultOpenIndex={0} />
    </div>
  );
}

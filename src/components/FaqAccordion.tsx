"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

export interface SimpleFaq {
  question: string;
  answer: string;
}

interface FaqAccordionProps {
  items: SimpleFaq[];
  defaultOpenIndex?: number | null;
}

export function FaqAccordion({ items, defaultOpenIndex = 0 }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(defaultOpenIndex);

  return (
    <div className="space-y-3.5">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={item.question}
            className="overflow-hidden rounded-[5px] border border-[#d1d1d1]/75 bg-transparent transition-colors hover:border-[#25c96f]"
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left text-[15px] font-semibold text-[#e8e8e8] transition-colors sm:px-7 sm:text-base"
            >
              <span>{item.question}</span>
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-[#25c96f] transition-transform duration-200 ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            {isOpen && (
              <div className="border-t border-white/10 bg-white/[0.02] px-6 py-4 text-[15px] leading-relaxed text-[#c7cbd1] sm:px-7">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

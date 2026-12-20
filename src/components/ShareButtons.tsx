"use client";

import React, { useState } from "react";
import { Share2, Check, Copy } from "lucide-react";

interface ShareButtonsProps {
  title: string;
  url: string;
}

export function ShareButtons({ title, url }: ShareButtonsProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const encodedTitle = encodeURIComponent(title);
  const encodedUrl = encodeURIComponent(url);

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#9aa3ad]">
        <Share2 className="h-3.5 w-3.5 text-[#25c96f]" /> Share:
      </span>

      <a
        href={`https://wa.me/?text=${encodedTitle}%20${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        className="rounded-md border border-white/15 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-[#d1d1d1] transition-colors hover:border-[#25c96f] hover:text-white"
      >
        WhatsApp
      </a>

      <a
        href={`https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        className="rounded-md border border-white/15 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-[#d1d1d1] transition-colors hover:border-[#25c96f] hover:text-white"
      >
        X / Twitter
      </a>

      <a
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        className="rounded-md border border-white/15 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-[#d1d1d1] transition-colors hover:border-[#25c96f] hover:text-white"
      >
        LinkedIn
      </a>

      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-[#d1d1d1] transition-colors hover:border-[#25c96f] hover:text-white cursor-pointer"
      >
        {copied ? (
          <>
            <Check className="h-3.5 w-3.5 text-[#25c96f]" /> Copied
          </>
        ) : (
          <>
            <Copy className="h-3.5 w-3.5" /> Copy Link
          </>
        )}
      </button>
    </div>
  );
}

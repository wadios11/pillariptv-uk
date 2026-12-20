"use client";

import React, { useEffect, useState } from "react";

interface ObfuscatedEmailProps {
  user?: string;
  domain?: string;
  className?: string;
  label?: string;
}

/**
 * Renders a clickable mailto link after client hydration so the email address
 * is not exposed in raw HTML source to automated spam scrapers.
 */
export function ObfuscatedEmail({
  user = "support",
  domain = "pillariptv.uk",
  className = "hover:text-[#25c96f] transition-colors",
  label,
}: ObfuscatedEmailProps) {
  const [address, setAddress] = useState<string | null>(null);

  useEffect(() => {
    setAddress(`${user}@${domain}`);
  }, [user, domain]);

  if (!address) {
    return <span className={className}>{label || "Email UK Support"}</span>;
  }

  return (
    <a href={`mailto:${address}`} className={className}>
      {label || address}
    </a>
  );
}

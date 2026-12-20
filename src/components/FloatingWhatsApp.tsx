import React from "react";
import { MessageCircle } from "lucide-react";
import { getWhatsAppUrl } from "@/config/site";

export function FloatingWhatsApp() {
  const href = getWhatsAppUrl(
    "Hello Pillar IPTV UK, I would like assistance with UK IPTV plans or a 24-hour free trial."
  );

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with UK Support on WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_6px_24px_rgba(37,211,102,0.45)] transition-transform duration-200 hover:scale-105 hover:brightness-105 focus:outline-none focus:ring-2 focus:ring-[#a4ffb1]"
    >
      <MessageCircle className="h-7 w-7 fill-white/15" />
    </a>
  );
}

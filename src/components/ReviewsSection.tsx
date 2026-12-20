import React from "react";
import Link from "next/link";
import { Star, Video, Phone, ChevronLeft } from "lucide-react";

interface ChatMessage {
  sender: "customer" | "support";
  text: string;
  time: string;
}

interface ChatCard {
  id: string;
  headerLabel: string;
  unreadBadge: string;
  messages: ChatMessage[];
}

/**
 * Editable UK Customer Chat Showcase (mirrors the reference WhatsApp review strip).
 * Update or replace with your own verified UK customer chats at any time.
 */
const UK_CHAT_CARDS: ChatCard[] = [
  {
    id: "chat-1",
    headerLabel: "+44 · UK Household",
    unreadBadge: "37",
    messages: [
      { sender: "support", text: "Just remind me in case I forget as well", time: "21:45" },
      {
        sender: "customer",
        text: "Thank you. I will do. I'll renew for the full year on the 26th — how much is the 12-month UK plan?",
        time: "21:47",
      },
      { sender: "support", text: "The 12-month plan is £49.99 GBP", time: "21:47" },
      {
        sender: "customer",
        text: "That makes sense. Great service and as a UK household we really enjoy using it, wouldn't go back to anything else.",
        time: "21:49",
      },
      { sender: "support", text: "Appreciate those kind words — have a lovely evening!", time: "21:50" },
    ],
  },
  {
    id: "chat-2",
    headerLabel: "UK Firestick Setup",
    unreadBadge: "42",
    messages: [
      { sender: "customer", text: "Logged in now on Firestick 4K Max", time: "18:54" },
      { sender: "support", text: "Nice one! Let me know how the UK EPG looks", time: "18:55" },
      { sender: "customer", text: "Thank you, really easy setup", time: "18:56" },
      { sender: "customer", text: "Works really well so far and the picture quality is crisp", time: "19:01" },
      { sender: "support", text: "Always a pleasure mate, enjoy!", time: "19:02" },
      {
        sender: "customer",
        text: "Will definitely recommend to friends. Zero buffering on BT Fibre so far 👍",
        time: "20:17",
      },
    ],
  },
  {
    id: "chat-3",
    headerLabel: "+44 · Matchday Test",
    unreadBadge: "19",
    messages: [
      { sender: "support", text: "Thanks mate, your 12-month renewal is active now", time: "22:07" },
      { sender: "customer", text: "Perfect thank you", time: "22:07" },
      {
        sender: "customer",
        text: "Hasn't buffered once during the weekend football and UK channels load super fast",
        time: "22:07",
      },
      { sender: "support", text: "Done! Enjoy the matches", time: "22:08" },
      {
        sender: "customer",
        text: "Best setup we've tried so far in the UK — super smooth on TiviMate",
        time: "22:09",
      },
      { sender: "support", text: "Good stuff! Message anytime if you need help", time: "22:10" },
    ],
  },
  {
    id: "chat-4",
    headerLabel: "+44 · Smart TV Support",
    unreadBadge: "28",
    messages: [
      { sender: "support", text: "Give me one moment, I'll update your UK bouquet & EPG", time: "13:16" },
      { sender: "customer", text: "Ok thanks 👍", time: "13:16" },
      { sender: "support", text: "All done — just restart IBO Pro Player on your Samsung TV", time: "13:17" },
      { sender: "customer", text: "Great thanks for your help, loaded straight away!", time: "13:19" },
      {
        sender: "support",
        text: "You're very welcome! Reach out anytime on WhatsApp if you need a hand",
        time: "13:20",
      },
      { sender: "customer", text: "Sure will do", time: "13:21" },
    ],
  },
  {
    id: "chat-5",
    headerLabel: "+44 · Multi-Room UK",
    unreadBadge: "14",
    messages: [
      { sender: "customer", text: "Appreciate it, everything is working all good", time: "11:58" },
      { sender: "support", text: "Enjoy! Let me know if you need anything else", time: "11:59" },
      {
        sender: "customer",
        text: "Legend. I've got another Firestick upstairs — can I upgrade to the 2-Stream plan?",
        time: "12:00",
      },
      {
        sender: "support",
        text: "Yes, 2 Streams lets you watch on two UK screens at the exact same time",
        time: "12:01",
      },
      { sender: "customer", text: "Yeah that's ideal, let's do that then", time: "12:03" },
    ],
  },
];

export function ReviewsSection() {
  const repeated = [...UK_CHAT_CARDS, ...UK_CHAT_CARDS];

  return (
    <section className="py-16 sm:py-20 overflow-hidden" aria-labelledby="reviews-heading">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
        {/* Reference-exact Title + 5 Green Star Rating Bar */}
        <div className="text-center">
          <h2
            id="reviews-heading"
            className="font-display text-3xl font-semibold text-white sm:text-[42px]"
          >
            Top Rated IPTV <span className="text-[#25c96f]">UK 2026 Reviews</span>
          </h2>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5 text-sm text-white/90">
            <div className="flex items-center gap-1" aria-label="5 out of 5 stars">
              {[0, 1, 2, 3, 4].map((i) => (
                <span
                  key={i}
                  className="flex h-6 w-6 items-center justify-center bg-[#00b67a] text-white"
                >
                  <Star className="h-4 w-4 fill-white text-white" />
                </span>
              ))}
            </div>
            <span className="font-medium text-[#e5e5e5]">Rated Excellent by UK Viewers</span>
            <span className="inline-flex items-center gap-1 font-semibold text-[#25c96f]">
              <Star className="h-4 w-4 fill-[#25c96f] text-[#25c96f]" />
              UK Support Desk
            </span>
          </div>
        </div>

        {/* Horizontal Auto-Scrolling WhatsApp Phone Cards */}
        <div className="relative mt-10 overflow-hidden">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#0c0c0c] to-transparent sm:w-20" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#0c0c0c] to-transparent sm:w-20" />

          <div className="animate-marquee items-stretch gap-5">
            {repeated.map((chat, idx) => (
              <div
                key={`${chat.id}-${idx}`}
                className="flex w-[265px] shrink-0 flex-col overflow-hidden rounded-2xl border border-white/25 bg-[#0b141a] shadow-2xl"
              >
                {/* WhatsApp Top Header */}
                <div className="flex items-center justify-between border-b border-white/10 bg-[#1f2c34] px-3 py-2.5 text-white">
                  <div className="flex items-center gap-1.5">
                    <ChevronLeft className="h-4 w-4 text-[#53bdeb]" />
                    <span className="text-[11px] text-[#53bdeb]">{chat.unreadBadge}</span>
                    <div className="ml-1 flex h-6 w-6 items-center justify-center rounded-full bg-[#25c96f]/25 text-[10px] font-bold text-[#a4ffb1]">
                      UK
                    </div>
                    <span className="max-w-[115px] truncate text-xs font-semibold">
                      {chat.headerLabel}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-[#8696a0]">
                    <Video className="h-3.5 w-3.5" />
                    <Phone className="h-3.5 w-3.5" />
                  </div>
                </div>

                {/* Chat Body */}
                <div className="flex flex-1 flex-col gap-2 bg-[#0b141a] bg-[radial-gradient(rgba(255,255,255,0.03)_1px,transparent_1px)] [background-size:14px_14px] p-3 text-[11px] leading-snug">
                  {chat.messages.map((m, mIdx) => (
                    <div
                      key={mIdx}
                      className={`max-w-[88%] rounded-lg px-2.5 py-1.5 ${
                        m.sender === "support"
                          ? "self-end bg-[#005c4b] text-[#e9edef]"
                          : "self-start bg-[#202c33] text-[#e9edef]"
                      }`}
                    >
                      <p>{m.text}</p>
                      <p className="mt-0.5 text-right text-[9px] text-white/55">
                        {m.time}{" "}
                        {m.sender === "support" && (
                          <span className="text-[#53bdeb]">✓✓</span>
                        )}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-[#8e95a0]">
          Illustrative UK support conversations —{" "}
          <Link href="/free-trial" className="text-[#25c96f] hover:underline">
            experience the service yourself with a free 24-hour UK trial →
          </Link>
        </p>
      </div>
    </section>
  );
}

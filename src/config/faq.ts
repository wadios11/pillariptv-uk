export interface FaqItem {
  question: string;
  answer: string;
  category: "General" | "Pricing & Trial" | "Devices & Setup" | "Sports & Channels" | "Legal & Privacy";
}

export const HOME_FAQS: FaqItem[] = [
  {
    category: "General",
    question: "What should I look for in a reliable UK IPTV service?",
    answer:
      "A dependable UK IPTV setup should provide clear GBP pricing, a no-obligation 24-hour free trial, compatibility with mainstream players such as TiviMate, OTT Navigator and IBO Pro Player, an accurate Electronic Programme Guide (EPG) set to UK time (GMT/BST), and responsive customer support before you commit to a longer subscription.",
  },
  {
    category: "Legal & Privacy",
    question: "Do I need a VPN to use IPTV in the United Kingdom?",
    answer:
      "A VPN is not strictly required for IPTV apps to function, though many UK broadband subscribers choose a reputable VPN to protect their online privacy on shared networks and to reduce peak-evening traffic management (throttling) from certain UK ISPs. Make sure any VPN you select supports fast UK or European WireGuard servers so your stream speed stays high.",
  },
  {
    category: "Sports & Channels",
    question: "What UK sports and regional programming categories are supported?",
    answer:
      "Our UK channel directory is organised for British households across England, Scotland, Wales and Northern Ireland, with dedicated sections for football (including matchday coverage), rugby union, cricket, motorsport, boxing, rolling news, cinema and family viewing. Because regional availability can change, we always recommend checking your preferred categories during a 24-hour free trial.",
  },
  {
    category: "Devices & Setup",
    question: "How many devices can I watch on at the same time?",
    answer:
      "Every subscription works across multiple installed devices (for example, your living-room Amazon Fire TV Stick, bedroom Smart TV, and mobile phone), while simultaneous playback depends on your chosen stream tier: 1 Stream allows one active screen at a time, and 2 Streams allows two household screens to watch concurrently.",
  },
  {
    category: "General",
    question: "What internet speed do I need in the UK for smooth HD and 4K streaming?",
    answer:
      "For standard HD streams, a stable 15–20 Mbps UK broadband connection is typically sufficient. For Full HD (1080p) at 50fps—especially live football—aim for at least 25 Mbps, and for 4K UHD streams allow 35–50 Mbps or higher per active screen. Using a wired Ethernet connection or 5 GHz Wi-Fi noticeably improves stability.",
  },
  {
    category: "Legal & Privacy",
    question: "Is IPTV legal in the United Kingdom?",
    answer:
      "IPTV (Internet Protocol Television) is simply the technology used to deliver television over broadband—the same underlying technology used by major UK platforms. However, UK copyright law (including the Copyright, Designs and Patents Act 1988) requires content providers to hold proper broadcast licences for copyrighted programming. Viewers are responsible for ensuring that the streams and services they access comply with applicable UK law and TV Licensing rules where live broadcast television is watched.",
  },
  {
    category: "Pricing & Trial",
    question: "How much does a UK IPTV subscription cost?",
    answer:
      "Plans are billed transparently in GBP (£) with flexible 1-month, 3-month, 6-month and 12-month options across 1-Stream and 2-Stream tiers, with no long-term satellite or pay-TV lock-in. See our Subscription page for the current UK pricing table and any active promotional codes.",
  },
  {
    category: "Sports & Channels",
    question: "Are UK regional channels across England, Scotland, Wales and Northern Ireland included?",
    answer:
      "Yes—our UK bouquet structure includes dedicated regional categories for England, Scotland, Wales and Northern Ireland alongside national entertainment, news and documentaries. You can inspect the exact live EPG and regional grouping during your 24-hour free trial.",
  },
  {
    category: "Pricing & Trial",
    question: "Can I test the service with a 24-hour UK free trial first?",
    answer:
      "Yes. Requesting a 24-hour free trial lets you evaluate picture quality, channel zapping speed, EPG accuracy on UK time, and peak-evening stability on your own broadband and device before paying anything. No payment card is required to request a trial.",
  },
];

export const EXTENDED_FAQS: FaqItem[] = [
  ...HOME_FAQS,
  {
    category: "Devices & Setup",
    question: "Which streaming apps work best on Amazon Fire TV Stick in the UK?",
    answer:
      "For Fire OS Firesticks, TiviMate and OTT Navigator are widely favoured for their fast EPG grids and remote-friendly navigation, while IBO Pro Player and IPTV Smarters Pro are popular alternatives across both Fire TV and Samsung/LG Smart TVs. Visit our Installation Guides page for step-by-step UK instructions.",
  },
  {
    category: "Devices & Setup",
    question: "Why is my EPG (TV Guide) showing the wrong UK time?",
    answer:
      "An EPG offset of one hour commonly happens around British Summer Time (BST) and GMT clock changes. Open your IPTV player's EPG settings, verify your device time zone is set to Europe/London, adjust the EPG Time Shift by +1 or -1 hour if required, and refresh the EPG source.",
  },
  {
    category: "Pricing & Trial",
    question: "How does your refund policy work?",
    answer:
      "Because we encourage every UK customer to test compatibility and broadband stability with a free 24-hour trial first, refunds are handled strictly in line with our published Refund Policy and applicable UK consumer law. Please review our Refund Policy page before placing an order.",
  },
];

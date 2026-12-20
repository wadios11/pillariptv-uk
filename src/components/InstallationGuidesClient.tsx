"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Cast,
  Cpu,
  Radio,
  Tv,
  Smartphone,
  Laptop,
  Monitor,
  CheckCircle2,
  AlertTriangle,
} from "lucide-react";

interface DeviceGuide {
  id: string;
  name: string;
  subtitle: string;
  recommendedPlayers: string[];
  icon: React.ComponentType<{ className?: string }>;
  steps: { title: string; detail: string }[];
  ukTip: string;
}

const DEVICE_GUIDES: DeviceGuide[] = [
  {
    id: "fire-tv",
    name: "Amazon Fire TV Stick",
    subtitle: "Fire TV Stick 4K Max · 4K · Lite · Fire TV Cube (Fire OS)",
    recommendedPlayers: ["TiviMate", "OTT Navigator", "IBO Pro Player", "IPTV Smarters Pro"],
    icon: Cast,
    steps: [
      {
        title: "1. Install the Downloader App",
        detail:
          "From your Fire TV home screen, open Find → Search, type 'Downloader' (by AFTVnews), and install it free from the UK Amazon Appstore.",
      },
      {
        title: "2. Enable Unknown Apps Permission",
        detail:
          "Navigate to Settings → My Fire TV → About, click your Fire TV Stick name 7 times until Developer Options unlocks, then go to Developer Options → Install Unknown Apps and turn Downloader ON.",
      },
      {
        title: "3. Install Your Chosen IPTV Player",
        detail:
          "Open Downloader and fetch your preferred player (such as TiviMate, OTT Navigator or IBO Pro Player) from its official developer URL or Appstore listing.",
      },
      {
        title: "4. Sign In Using Xtream Codes API",
        detail:
          "Launch the player, choose 'Add Playlist' → 'Xtream Codes', and enter the Server URL, Username and Password from your Pillar IPTV UK trial or subscription email.",
      },
      {
        title: "5. Verify UK Time Zone & EPG",
        detail:
          "Set your Fire TV clock to Europe/London (GMT/BST) under Settings → Preferences → Time Zone so UK programme schedules align accurately.",
      },
    ],
    ukTip:
      "Note: Newer Amazon devices running Vega OS do not support traditional Android APK sideloading. Check Settings → My Fire TV → About before purchasing a new Firestick for IPTV.",
  },
  {
    id: "android-tv",
    name: "Android TV / Google TV",
    subtitle: "NVIDIA Shield · Chromecast with Google TV · Sony · TCL",
    recommendedPlayers: ["TiviMate", "OTT Navigator", "iMPlayer"],
    icon: Cpu,
    steps: [
      {
        title: "1. Open the Google Play Store",
        detail:
          "Unlike Firestick, Android TV and Google TV devices include native Google Play Store access for top IPTV players.",
      },
      {
        title: "2. Search & Install TiviMate or OTT Navigator",
        detail:
          "Install TiviMate Companion/Player or OTT Navigator directly from Google Play — no sideloading required.",
      },
      {
        title: "3. Connect via Xtream Codes",
        detail:
          "Choose Add Playlist → Xtream Codes login and input your Pillar IPTV UK server URL, username and password.",
      },
      {
        title: "4. Enable Hardware Decoding",
        detail:
          "Inside Player Settings → Playback, keep Hardware Decoding active for smooth 50fps British football and 4K UHD streams.",
      },
    ],
    ukTip:
      "Where possible, connect NVIDIA Shield or Android TV boxes via Cat6 Ethernet to your UK router (BT Smart Hub, Sky Broadband Hub or Virgin Media Hub) for maximum consistency.",
  },
  {
    id: "smart-tv",
    name: "Samsung & LG Smart TV",
    subtitle: "Samsung Tizen · LG webOS · VIDAA Smart TVs",
    recommendedPlayers: ["IBO Pro Player", "IPTV Smarters Pro", "Smart IPTV (SIPTV)"],
    icon: Tv,
    steps: [
      {
        title: "1. Open Samsung Apps or LG Content Store",
        detail:
          "Press Home on your TV remote, open the official Apps / Content Store, and search for 'IBO Pro Player' or 'IPTV Smarters Pro'.",
      },
      {
        title: "2. Note Your Device MAC Address & Key",
        detail:
          "Open IBO Pro Player on your TV. It displays your unique Device ID / MAC Address and Device Key on screen.",
      },
      {
        title: "3. Upload Playlist via Official Player Web Portal",
        detail:
          "On a phone or laptop, visit the player's official playlist management portal, enter your Device ID and Key, and add your Xtream Codes or M3U URL.",
      },
      {
        title: "4. Restart the App on Your TV",
        detail:
          "Close and reopen the app on your Samsung or LG TV to load your UK channels, regional bouquets and EPG.",
      },
    ],
    ukTip:
      "Independent Smart TV apps such as IBO Pro Player offer a short free evaluation followed by a small one-time developer activation fee paid directly to the app creator.",
  },
  {
    id: "apple-tv",
    name: "Apple TV & iOS",
    subtitle: "Apple TV 4K · iPhone · iPad (tvOS / iOS)",
    recommendedPlayers: ["iPlayTV", "IPTV Smarters Player Lite", "GSE Smart IPTV"],
    icon: Smartphone,
    steps: [
      {
        title: "1. Download from the UK Apple App Store",
        detail:
          "Open the App Store on your Apple TV 4K, iPhone or iPad and install iPlayTV, IPTV Smarters Player Lite or GSE Smart IPTV.",
      },
      {
        title: "2. Use the iPhone Remote Keyboard",
        detail:
          "Pair your iPhone via Control Centre → Apple TV Remote so you can copy-paste your server URL and credentials effortlessly without typing with the Siri Remote.",
      },
      {
        title: "3. Add Xtream Codes Login",
        detail:
          "Select Add Playlist → Xtream Codes API, enter your Pillar IPTV UK credentials, and save.",
      },
      {
        title: "4. Enable Auto EPG Refresh",
        detail:
          "Turn on automatic daily EPG updates in app settings so UK programme listings stay accurate across BST/GMT changes.",
      },
    ],
    ukTip:
      "Apple TV 4K with Gigabit Ethernet is one of the fastest, most responsive IPTV devices available for UK households.",
  },
  {
    id: "formuler",
    name: "Formuler & Set-Top Boxes",
    subtitle: "Formuler Z11 Pro Max · MYTVOnline 3 · Dreamlink",
    recommendedPlayers: ["MYTVOnline 3 (Built-in)", "TiviMate"],
    icon: Radio,
    steps: [
      {
        title: "1. Open MYTVOnline 3",
        detail:
          "Launch the pre-installed MYTVOnline 3 app from your Formuler home screen.",
      },
      {
        title: "2. Add Portal or Xtream Codes Login",
        detail:
          "Go to Content Manager → Content Sources → Add → Login with Xtream Codes (recommended for easiest setup and VOD support).",
      },
      {
        title: "3. Configure UK EPG Mode",
        detail:
          "Select 'Normal' or 'UTC' EPG mode and confirm your box time zone is set to London (UK).",
      },
    ],
    ukTip:
      "Please note: legacy MAG boxes requiring outdated stalker MAC-only portals are not recommended — Xtream Codes on Formuler or Android TV provides noticeably better EPG and VOD performance.",
  },
  {
    id: "roku",
    name: "Roku Devices",
    subtitle: "Roku Streaming Stick 4K · Roku Express · Roku TV",
    recommendedPlayers: ["Screen Mirroring / AirPlay", "Compatible Store Players"],
    icon: Monitor,
    steps: [
      {
        title: "1. Understand Roku Channel Store Limits",
        detail:
          "Roku restricts third-party APK sideloading and limits native Xtream Codes apps compared with Firestick or Android TV.",
      },
      {
        title: "2. Option A — AirPlay or Screen Cast",
        detail:
          "Install an IPTV player on your iPhone, iPad or Android phone and cast cleanly to your Roku Streaming Stick or Roku TV over the same 5 GHz UK Wi-Fi.",
      },
      {
        title: "3. Option B — Dedicated HDMI Streaming Stick",
        detail:
          "For daily full-EPG remote browsing on a Roku TV, many UK viewers plug a Fire TV Stick 4K Max or Google TV streamer into a spare HDMI port.",
      },
    ],
    ukTip:
      "Read our dedicated UK guide on IPTV on Roku for full workarounds and Roku vs. Firestick comparisons.",
  },
  {
    id: "desktop",
    name: "Windows & macOS",
    subtitle: "Windows 10/11 · macOS Sonoma/Sequoia · Web Players",
    recommendedPlayers: ["VLC Media Player", "IPTV Smarters Desktop", "SFVIP Player"],
    icon: Laptop,
    steps: [
      {
        title: "1. Install VLC or IPTV Smarters Desktop",
        detail:
          "Download VLC Media Player (free, open-source) or IPTV Smarters for Windows/macOS from their official websites.",
      },
      {
        title: "2. Load Your M3U or Xtream Codes Details",
        detail:
          "In VLC, open Media → Open Network Stream and paste your M3U playlist link. In IPTV Smarters Desktop, sign in directly with Xtream Codes.",
      },
      {
        title: "3. Optimise Network Caching",
        detail:
          "In VLC Tools → Preferences → Input/Codecs, setting network caching to 1000–1500 ms helps smooth out minor broadband jitter.",
      },
    ],
    ukTip:
      "Desktop players are great for testing your 24-hour UK trial quickly before setting up your main lounge TV.",
  },
];

export function InstallationGuidesClient() {
  const [activeId, setActiveId] = useState<string>("fire-tv");
  const activeGuide =
    DEVICE_GUIDES.find((g) => g.id === activeId) ?? DEVICE_GUIDES[0];
  const ActiveIcon = activeGuide.icon;

  return (
    <div className="space-y-12">
      {/* Device Selector Grid matching reference emerald-glass cards */}
      <div className="emerald-glass-panel p-6 sm:p-10">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a4ffb1]">
            — Select Your Platform —
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold text-white sm:text-4xl">
            Choose Your Device Installation Guide
          </h2>
          <p className="mx-auto mt-2 max-w-2xl text-sm text-[#c6cbd2]">
            Select your streaming device below to reveal plain-English UK setup steps,
            recommended apps and broadband optimisation tips.
          </p>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {DEVICE_GUIDES.map((guide) => {
            const Icon = guide.icon;
            const isSelected = guide.id === activeId;
            return (
              <button
                key={guide.id}
                type="button"
                onClick={() => setActiveId(guide.id)}
                className={`flex flex-col justify-between rounded-2xl border p-5 text-left transition-all cursor-pointer ${
                  isSelected
                    ? "border-[#25c96f] bg-[#13261a] shadow-[0_0_24px_rgba(37,201,111,0.2)]"
                    : "border-white/15 bg-[#0f1311] hover:border-[#25c96f]/55"
                }`}
              >
                <div>
                  <div className="flex h-12 w-full items-center justify-center rounded-xl border border-white/10 bg-[#1a2c22]/60 text-[#25c96f]">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-white">{guide.name}</h3>
                  <p className="mt-1 text-xs text-[#9aa3ad]">{guide.subtitle}</p>
                </div>
                <span
                  className={`mt-4 inline-block rounded-lg border px-3 py-2 text-center text-xs font-semibold ${
                    isSelected
                      ? "border-[#25c96f] bg-[#25c96f] text-black"
                      : "border-[#25c96f]/35 bg-[#25c96f]/10 text-[#a4ffb1]"
                  }`}
                >
                  {isSelected ? "Viewing Guide" : "View Setup Guide →"}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Guide Walkthrough */}
      <div className="dark-card p-6 sm:p-10">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#25c96f]/15 text-[#25c96f]">
              <ActiveIcon className="h-7 w-7" />
            </div>
            <div>
              <h2 className="font-display text-3xl font-semibold text-white">
                {activeGuide.name} Setup Guide (UK)
              </h2>
              <p className="text-sm text-[#9aa3ad]">{activeGuide.subtitle}</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {activeGuide.recommendedPlayers.map((p) => (
              <span
                key={p}
                className="rounded-full border border-[#25c96f]/35 bg-[#25c96f]/10 px-3 py-1 text-xs font-medium text-[#a4ffb1]"
              >
                {p}
              </span>
            ))}
          </div>
        </div>

        <ol className="mt-8 space-y-5">
          {activeGuide.steps.map((step) => (
            <li
              key={step.title}
              className="rounded-xl border border-white/10 bg-white/[0.02] p-5"
            >
              <h3 className="flex items-center gap-2.5 text-base font-semibold text-white">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-[#25c96f]" />
                {step.title}
              </h3>
              <p className="mt-2 pl-7 text-sm leading-relaxed text-[#c6cbd2]">
                {step.detail}
              </p>
            </li>
          ))}
        </ol>

        <div className="mt-6 flex items-start gap-3 rounded-xl border border-[#25c96f]/30 bg-[#25c96f]/[0.07] p-4 text-sm text-[#d2e4d8]">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[#25c96f]" />
          <p>
            <strong className="text-white">UK Tip:</strong> {activeGuide.ukTip}
          </p>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
          <p className="text-sm text-[#b8bec7]">
            Need personal help setting up your device? Our UK support team can walk you
            through it step by step.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/free-trial"
              className="btn-emerald rounded-[5px] px-6 py-3 text-xs font-semibold uppercase tracking-wider"
            >
              Test With 24h Trial
            </Link>
            <Link
              href="/contact"
              className="btn-dark-header rounded-[5px] px-6 py-3 text-xs font-medium"
            >
              Ask UK Support
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

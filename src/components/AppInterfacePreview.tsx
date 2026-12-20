import React from "react";
import { Tv, Film, Trophy, Clock, Wifi } from "lucide-react";

const SAMPLE_EPG = [
  { num: "101", category: "UK Regional", title: "Evening National News (London / UK)", time: "18:00 – 19:00", quality: "FHD 50fps" },
  { num: "204", category: "UK Sports", title: "Live Saturday Matchday Coverage", time: "17:30 – 20:00", quality: "4K UHD" },
  { num: "312", category: "Rugby Union", title: "Home Nations Highlights & Analysis", time: "19:30 – 21:00", quality: "FHD" },
  { num: "418", category: "British Cinema", title: "Weekend Feature Presentation", time: "20:00 – 22:15", quality: "4K HDR" },
  { num: "502", category: "Documentaries", title: "Wild Highlands — Series Finale", time: "21:00 – 22:00", quality: "FHD" },
];

export function AppInterfacePreview() {
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      {/* Card 1: EPG Grid Mockup */}
      <div className="dark-card overflow-hidden lg:col-span-2">
        <div className="flex items-center justify-between border-b border-white/10 bg-[#121614] px-5 py-3.5">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#25c96f]" />
            <span className="text-xs font-semibold uppercase tracking-wider text-white">
              Interactive UK EPG Preview (Europe/London · GMT/BST)
            </span>
          </div>
          <span className="flex items-center gap-1.5 text-xs text-[#25c96f]">
            <Wifi className="h-3.5 w-3.5" /> Xtream Codes / M3U
          </span>
        </div>

        <div className="divide-y divide-white/[0.06] p-4 sm:p-5">
          {SAMPLE_EPG.map((row, idx) => (
            <div
              key={row.num}
              className={`flex flex-wrap items-center justify-between gap-3 rounded-lg px-3 py-3 text-sm ${
                idx === 1 ? "bg-[#25c96f]/12 border border-[#25c96f]/30" : ""
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs text-[#8e95a0]">{row.num}</span>
                <div>
                  <p className="font-semibold text-white">{row.title}</p>
                  <p className="text-xs text-[#9aa3ad]">{row.category}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-1 text-xs text-[#b8bec7]">
                  <Clock className="h-3.5 w-3.5 text-[#25c96f]" />
                  {row.time}
                </span>
                <span className="rounded bg-white/10 px-2 py-0.5 text-[11px] font-semibold text-[#a4ffb1]">
                  {row.quality}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Card 2: Compatible Players Summary */}
      <div className="dark-card flex flex-col justify-between p-6">
        <div>
          <h3 className="font-display text-2xl font-semibold text-white">
            Seamless Player Integration
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#b8bec7]">
            Compatible with leading independent IPTV player apps across Firestick,
            Android TV, Samsung Tizen, LG webOS and Apple TV.
          </p>

          <div className="mt-5 space-y-3">
            {[
              { icon: Tv, label: "TiviMate & OTT Navigator", note: "Fast remote-first EPG for Firestick & Android TV" },
              { icon: Film, label: "IBO Pro Player", note: "Smooth Smart TV playback for Samsung & LG" },
              { icon: Trophy, label: "IPTV Smarters & iPlayTV", note: "Cross-device sync for Apple TV, iOS & laptops" },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.02] p-3.5"
                >
                  <Icon className="mt-0.5 h-5 w-5 shrink-0 text-[#25c96f]" />
                  <div>
                    <p className="text-sm font-semibold text-white">{item.label}</p>
                    <p className="text-xs text-[#9aa3ad]">{item.note}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

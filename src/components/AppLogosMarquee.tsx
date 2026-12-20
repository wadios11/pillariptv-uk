import React from "react";

interface AppTile {
  name: string;
  bgClass: string;
  content: React.ReactNode;
}

const APP_TILES: AppTile[] = [
  {
    name: "TiviMate",
    bgClass: "bg-gradient-to-br from-[#0e3a5c] via-[#0c5c7a] to-[#082238]",
    content: (
      <div className="text-center">
        <div className="mx-auto mb-1 flex h-10 w-10 items-center justify-center rounded-lg bg-[#25c96f]/20 border border-[#25c96f]/60 font-bold text-lg text-[#a4ffb1]">
          tv
        </div>
        <span className="text-[11px] font-bold tracking-wide text-white">TiviMate</span>
      </div>
    ),
  },
  {
    name: "IPTV Smarters Pro",
    bgClass: "bg-gradient-to-br from-[#5c4ef5] via-[#4a3ce0] to-[#3628b8]",
    content: (
      <div className="text-center leading-tight">
        <svg viewBox="0 0 40 24" className="mx-auto mb-1 h-5 w-8 stroke-white fill-none" strokeWidth="2">
          <path d="M14 2l6 6 6-6" />
          <rect x="6" y="8" width="28" height="14" rx="4" />
        </svg>
        <p className="text-[14px] font-extrabold tracking-tight text-white">IPTV</p>
        <p className="text-[8px] font-bold tracking-widest text-white/90">SMARTERS</p>
        <p className="text-[7px] font-semibold text-white/75">PRO</p>
      </div>
    ),
  },
  {
    name: "IBO Pro Player",
    bgClass: "bg-white",
    content: (
      <div className="text-center">
        <span className="inline-block rounded-lg bg-gradient-to-r from-[#ff3b30] to-[#ff6b00] px-2.5 py-1 text-base font-black tracking-tight text-white">
          IBO
        </span>
        <p className="mt-1 text-[9px] font-extrabold uppercase tracking-widest text-zinc-900">
          PRO PLAYER
        </p>
      </div>
    ),
  },
  {
    name: "OTT Navigator",
    bgClass: "bg-black",
    content: (
      <div className="text-center">
        <div className="mx-auto mb-1 flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#f5c542] bg-gradient-to-b from-[#2b2410] to-black shadow-[0_0_14px_rgba(245,197,66,0.45)]">
          <span className="text-xs font-black text-[#f5c542]">4K</span>
        </div>
        <span className="text-[9px] font-bold uppercase tracking-widest text-[#f5c542]">
          OTT NAV
        </span>
      </div>
    ),
  },
  {
    name: "XCIPTV Player",
    bgClass: "bg-gradient-to-br from-[#00b4d8] via-[#7209b7] to-[#b5179e]",
    content: (
      <div className="text-center">
        <p className="text-base font-black tracking-tight text-white">XCIPTV</p>
        <span className="mt-0.5 inline-block rounded bg-black/35 px-2 py-0.5 text-[8px] font-bold uppercase tracking-wider text-white">
          ALL-IN-ONE
        </span>
      </div>
    ),
  },
  {
    name: "Smart IPTV",
    bgClass: "bg-white",
    content: (
      <div className="text-center">
        <p className="text-lg font-black tracking-tight text-[#d91e2a]">SIPTV</p>
        <p className="text-[8px] font-bold uppercase tracking-widest text-zinc-700">
          SMART TV
        </p>
      </div>
    ),
  },
  {
    name: "iPlayTV",
    bgClass: "bg-black",
    content: (
      <div className="text-center">
        <span className="text-xl font-black tracking-tight text-white">
          iPlay<span className="text-[#25c96f]">TV</span>
        </span>
        <p className="mt-0.5 text-[8px] font-semibold uppercase tracking-widest text-zinc-400">
          APPLE TV 4K
        </p>
      </div>
    ),
  },
  {
    name: "MYTVOnline 3",
    bgClass: "bg-white",
    content: (
      <div className="text-center">
        <span className="text-xs font-black tracking-tight text-[#e11d48]">MYTV</span>
        <span className="text-xs font-black tracking-tight text-zinc-900">ONLINE</span>
        <p className="mt-1 text-[8px] font-bold uppercase tracking-widest text-zinc-500">
          FORMULER
        </p>
      </div>
    ),
  },
  {
    name: "Hot Player",
    bgClass: "bg-gradient-to-br from-[#161a1d] via-[#10281c] to-[#0a0c0b]",
    content: (
      <div className="text-center">
        <span className="text-lg font-black tracking-tight text-[#25c96f]">HOT</span>
        <p className="text-[9px] font-bold uppercase tracking-widest text-white">PLAYER</p>
      </div>
    ),
  },
  {
    name: "Kodi & VLC",
    bgClass: "bg-gradient-to-br from-[#17b2e7] to-[#0b5c8a]",
    content: (
      <div className="text-center">
        <p className="text-base font-black tracking-wider text-white">KODI</p>
        <p className="text-[8px] font-semibold uppercase tracking-widest text-white/85">
          + VLC MEDIA
        </p>
      </div>
    ),
  },
];

export function AppLogosMarquee() {
  const repeated = [...APP_TILES, ...APP_TILES];

  return (
    <section
      aria-label="Supported IPTV player applications"
      className="bg-[#0c0c0c] py-10 overflow-hidden"
    >
      <div className="relative mx-auto max-w-[1380px] overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#0c0c0c] to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#0c0c0c] to-transparent" />
        <div className="animate-marquee items-center gap-7 sm:gap-10">
          {repeated.map((tile, idx) => (
            <div
              key={`${tile.name}-${idx}`}
              title={tile.name}
              className={`flex h-[104px] w-[104px] shrink-0 items-center justify-center rounded-2xl border border-[#25c96f]/55 p-3 shadow-[0_6px_24px_rgba(0,0,0,0.55)] transition-transform duration-200 hover:scale-105 ${tile.bgClass}`}
            >
              {tile.content}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

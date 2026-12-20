import React from "react";

const SIDEBAR_ITEMS = ["Search", "Home", "Live TV", "Movies", "Series", "Catchup TV", "Favourites"];

const EPG_ROWS = [
  { channel: "UK: PREMIER SPORTS UHD", now: "Live Matchday Build-Up", next: "Premier League Live", time: "17:30" },
  { channel: "UK: BBC ONE FHD", now: "Evening News (London)", next: "Saturday Night Live", time: "18:00" },
  { channel: "UK: BBC TWO FHD", now: "Highlands Documentary", next: "Match Highlights", time: "18:30" },
  { channel: "UK: ITV 1 FHD", now: "Regional News UK", next: "British Drama Series", time: "19:00" },
  { channel: "UK: CHANNEL 4 FHD", now: "Grand Designs UK", next: "Evening Cinema", time: "19:30" },
  { channel: "UK: RUGBY & CRICKET HD", now: "Six Nations Preview", next: "Test Match Replay", time: "20:00" },
];

const VOD_TILES_1 = [
  { title: "LONDON NIGHTS", genre: "UK Crime", tone: "from-slate-700 to-slate-950" },
  { title: "THE HIGHLANDS", genre: "Drama", tone: "from-emerald-800 to-zinc-950" },
  { title: "CROWN COURT", genre: "Thriller", tone: "from-amber-800 to-zinc-950" },
  { title: "NORTH SEA", genre: "Docuseries", tone: "from-cyan-800 to-slate-950" },
  { title: "MATCHDAY 90", genre: "Sports Doc", tone: "from-rose-800 to-zinc-950" },
  { title: "WEST END", genre: "Comedy", tone: "from-indigo-700 to-slate-950" },
];

const VOD_TILES_2 = [
  { title: "4K CINEMA", genre: "Ultra HD", tone: "from-blue-800 to-slate-950" },
  { title: "BRIT COMEDY", genre: "Box Set", tone: "from-teal-700 to-zinc-950" },
  { title: "WILD BRITAIN", genre: "4K Nature", tone: "from-green-800 to-zinc-950" },
  { title: "THE DERBY", genre: "Football", tone: "from-red-800 to-zinc-950" },
  { title: "CITY DETECTIVE", genre: "Series", tone: "from-violet-800 to-zinc-950" },
  { title: "FAMILY NIGHT", genre: "Animation", tone: "from-sky-700 to-slate-950" },
];

function PlayerTopBar({ speed, time }: { speed: string; time: string }) {
  return (
    <div className="flex items-center justify-between bg-[#0f346b] px-2.5 py-1 text-[9px] text-white/90">
      <span className="font-bold tracking-wider text-[#a4ffb1]">PILLAR TV · UK</span>
      <div className="flex items-center gap-2 font-mono">
        <span>{speed}</span>
        <span>{time}</span>
      </div>
    </div>
  );
}

export function AppInterfacePreview() {
  return (
    <div className="grid gap-5 lg:grid-cols-3">
      {/* Screen 1: Live UK TV EPG Guide (matching reference left screenshot) */}
      <div className="aspect-video overflow-hidden rounded-md border border-white/25 bg-[#154894] shadow-2xl flex flex-col">
        <PlayerTopBar speed="553.65K/s" time="19:32" />
        <div className="grid flex-1 grid-cols-12 overflow-hidden">
          {/* Sidebar */}
          <div className="col-span-3 flex flex-col bg-[#103875] border-r border-white/10">
            <div className="aspect-[16/10] bg-gradient-to-br from-[#174d2c] via-[#0e2e1b] to-[#081910] p-1.5 flex flex-col justify-between border-b border-white/15">
              <span className="w-fit rounded bg-red-600 px-1 py-0.5 text-[7px] font-bold text-white">
                LIVE 4K
              </span>
              <span className="text-[7px] font-semibold text-white/90">UK Matchday Feed</span>
            </div>
            <ul className="flex-1 space-y-0.5 p-1.5 text-[8px] text-white/85">
              {SIDEBAR_ITEMS.map((item, idx) => (
                <li
                  key={item}
                  className={`rounded px-1.5 py-0.5 ${
                    idx === 2 ? "bg-[#2a73d9] font-bold text-white" : ""
                  }`}
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Right EPG Panel */}
          <div className="col-span-9 flex flex-col bg-[#1953a8]">
            <div className="border-b border-white/15 bg-[#134287] px-2.5 py-2">
              <p className="text-[10px] font-bold text-white">UK: PREMIER SPORTS UHD</p>
              <p className="text-[8px] text-white/75">
                Live Matchday Build-Up · 17:30 – 20:00 GMT/BST · 50fps
              </p>
            </div>
            <div className="flex items-center justify-between bg-[#103a7a] px-2.5 py-1 text-[8px] font-semibold text-white/80">
              <span>Sat · UK Guide</span>
              <span>18:00</span>
              <span>19:00</span>
              <span>20:00</span>
            </div>
            <div className="flex-1 divide-y divide-white/10 text-[8px]">
              {EPG_ROWS.map((row, idx) => (
                <div
                  key={row.channel}
                  className={`grid grid-cols-12 items-center px-2 py-1 ${
                    idx === 0 ? "bg-[#2c7be5]/70 font-semibold text-white" : "text-white/90"
                  }`}
                >
                  <span className="col-span-5 truncate pr-1 font-medium">{row.channel}</span>
                  <span className="col-span-4 truncate pr-1 text-white/80">{row.now}</span>
                  <span className="col-span-3 truncate text-right text-white/70">{row.next}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Screen 2: Series & UK Box Sets Interface (matching reference middle screenshot) */}
      <div className="aspect-video overflow-hidden rounded-md border border-white/25 bg-[#154894] shadow-2xl flex flex-col">
        <PlayerTopBar speed="471.82K/s" time="19:33" />
        <div className="grid flex-1 grid-cols-12 overflow-hidden">
          <div className="col-span-3 flex flex-col bg-[#103875] border-r border-white/10">
            <div className="aspect-[16/10] bg-gradient-to-br from-[#1f5c34] to-[#0a2114] p-1.5 flex items-end border-b border-white/15">
              <span className="text-[7px] font-semibold text-white/90">UK Pitch Live</span>
            </div>
            <ul className="flex-1 space-y-0.5 p-1.5 text-[8px] text-white/85">
              {SIDEBAR_ITEMS.map((item, idx) => (
                <li
                  key={item}
                  className={`rounded px-1.5 py-0.5 ${
                    idx === 4 ? "bg-[#2a73d9] font-bold text-white" : ""
                  }`}
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-9 flex flex-col bg-[#164b99]">
            {/* Hero Spotlight */}
            <div className="bg-gradient-to-r from-[#0e3269] via-[#17488e] to-[#0c274f] px-3 py-2 border-b border-white/15">
              <p className="text-[10px] font-bold text-white">UK Crime &amp; Drama Box Sets</p>
              <p className="text-[7.5px] text-[#a4ffb1]">4K UHD · Complete Seasons · English Subtitles</p>
              <p className="mt-1 line-clamp-2 text-[7.5px] leading-snug text-white/80">
                Browse British thrillers, regional dramas and acclaimed box sets neatly sorted with instant episode resume.
              </p>
            </div>
            {/* Poster Grid */}
            <div className="grid flex-1 grid-cols-3 gap-1.5 p-2">
              {VOD_TILES_1.map((tile) => (
                <div
                  key={tile.title}
                  className={`flex flex-col justify-between rounded bg-gradient-to-br ${tile.tone} p-1.5 border border-white/15`}
                >
                  <span className="text-[6.5px] uppercase tracking-wider text-[#a4ffb1]">
                    {tile.genre}
                  </span>
                  <span className="text-[8px] font-bold leading-tight text-white">
                    {tile.title}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Screen 3: 4K Films & Catch-Up Interface (matching reference right screenshot) */}
      <div className="aspect-video overflow-hidden rounded-md border border-white/25 bg-[#154894] shadow-2xl flex flex-col">
        <PlayerTopBar speed="489.10K/s" time="19:33" />
        <div className="grid flex-1 grid-cols-12 overflow-hidden">
          <div className="col-span-3 flex flex-col bg-[#103875] border-r border-white/10">
            <div className="aspect-[16/10] bg-gradient-to-br from-[#1f5c34] to-[#0a2114] p-1.5 flex items-end border-b border-white/15">
              <span className="text-[7px] font-semibold text-white/90">UK Sports Preview</span>
            </div>
            <ul className="flex-1 space-y-0.5 p-1.5 text-[8px] text-white/85">
              {SIDEBAR_ITEMS.map((item, idx) => (
                <li
                  key={item}
                  className={`rounded px-1.5 py-0.5 ${
                    idx === 3 ? "bg-[#2a73d9] font-bold text-white" : ""
                  }`}
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-9 flex flex-col bg-[#164b99]">
            <div className="bg-gradient-to-r from-[#0e3269] via-[#144785] to-[#0a2346] px-3 py-2 border-b border-white/15">
              <p className="text-[10px] font-bold text-white">On-Demand Cinema &amp; Catch-Up TV</p>
              <p className="text-[7.5px] text-[#a4ffb1]">HEVC 4K &amp; Full HD · Updated Weekly</p>
              <p className="mt-1 line-clamp-2 text-[7.5px] leading-snug text-white/80">
                Quick remote navigation across Firestick, Samsung, LG and Apple TV with fast search and custom UK favourites.
              </p>
            </div>
            <div className="grid flex-1 grid-cols-3 gap-1.5 p-2">
              {VOD_TILES_2.map((tile) => (
                <div
                  key={tile.title}
                  className={`flex flex-col justify-between rounded bg-gradient-to-br ${tile.tone} p-1.5 border border-white/15`}
                >
                  <span className="text-[6.5px] uppercase tracking-wider text-[#a4ffb1]">
                    {tile.genre}
                  </span>
                  <span className="text-[8px] font-bold leading-tight text-white">
                    {tile.title}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

import React from "react";

const APP_LOGOS = Array.from({ length: 13 }, (_, idx) => {
  const num = String(idx + 1).padStart(2, "0");
  return {
    src: `/images/apps/app-${num}.webp`,
    alt: `Compatible UK IPTV player and server app ${idx + 1}`,
  };
});

export function AppLogosMarquee() {
  const repeated = [...APP_LOGOS, ...APP_LOGOS];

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
              key={`${tile.src}-${idx}`}
              className="h-[104px] w-[104px] shrink-0 overflow-hidden rounded-2xl border border-[#25c96f]/55 bg-black shadow-[0_6px_24px_rgba(0,0,0,0.55)] transition-transform duration-200 hover:scale-105"
            >
              <img
                src={tile.src}
                alt={tile.alt}
                width={104}
                height={104}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

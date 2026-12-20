import React from "react";

const DEVICE_LOGOS = [
  {
    name: "Roku",
    svg: (
      <svg viewBox="0 0 110 34" className="h-7 w-auto fill-white" aria-label="Roku">
        <text x="5" y="26" fontFamily="Arial Black, sans-serif" fontWeight="900" fontSize="24" letterSpacing="-1">
          Roku
        </text>
      </svg>
    ),
  },
  {
    name: "Samsung",
    svg: (
      <svg viewBox="0 0 130 34" className="h-6 w-auto fill-white" aria-label="Samsung">
        <text x="6" y="24" fontFamily="Arial, sans-serif" fontWeight="800" fontSize="18" letterSpacing="2.5">
          SAMSUNG
        </text>
      </svg>
    ),
  },
  {
    name: "Xbox",
    svg: (
      <svg viewBox="0 0 36 36" className="h-9 w-9 fill-white" aria-label="Xbox">
        <path d="M18 3C9.716 3 3 9.716 3 18c0 8.284 6.716 15 15 15 8.284 0 15-6.716 15-15 0-8.284-6.716-15-15-15zm0 2.6c2.6 0 4.95.85 6.85 2.28-2.02.42-4.65 1.88-6.85 3.68-2.2-1.8-4.83-3.26-6.85-3.68A12.33 12.33 0 0 1 18 5.6zm-9.15 4.2c1.82.78 4.42 2.9 6.65 5.42-2.62 3.1-5.15 6.95-5.7 9.95A12.35 12.35 0 0 1 5.6 18c0-3.2 1.21-6.11 3.25-8.2zm18.3 0A12.35 12.35 0 0 1 30.4 18c0 2.75-.9 5.3-2.42 7.35-.6-2.98-3.18-6.88-5.8-10 2.22-2.55 4.82-4.68 4.97-5.55zM18 17.6c2.75 2.72 5.95 6.55 6.55 9.8A12.34 12.34 0 0 1 18 30.4a12.34 12.34 0 0 1-6.55-3c.6-3.25 3.8-7.08 6.55-9.8z" />
      </svg>
    ),
  },
  {
    name: "Android",
    svg: (
      <svg viewBox="0 0 36 36" className="h-9 w-9 fill-white" aria-label="Android">
        <path d="M12.5 9.3l-1.4-2.4a.6.6 0 0 1 .2-.8.6.6 0 0 1 .8.2l1.4 2.5A9.4 9.4 0 0 1 18 7.7c1.6 0 3.1.4 4.5 1.1l1.4-2.5a.6.6 0 0 1 .8-.2.6.6 0 0 1 .2.8l-1.4 2.4c2.1 1.3 3.5 3.4 3.7 5.9H8.8c.2-2.5 1.6-4.6 3.7-5.9zM14.2 12a1 1 0 1 0 0 2 1 1 0 0 0 0-2zm7.6 0a1 1 0 1 0 0 2 1 1 0 0 0 0-2zM9 16.5h18v9.8a2.2 2.2 0 0 1-2.2 2.2H23v3.8a1.7 1.7 0 0 1-3.4 0v-3.8h-3.2v3.8a1.7 1.7 0 0 1-3.4 0v-3.8h-1.8A2.2 2.2 0 0 1 9 26.3v-9.8zm-3.2.5A1.7 1.7 0 0 1 7.5 18.7v6.6a1.7 1.7 0 0 1-3.4 0v-6.6A1.7 1.7 0 0 1 5.8 17zm24.4 0a1.7 1.7 0 0 1 1.7 1.7v6.6a1.7 1.7 0 0 1-3.4 0v-6.6a1.7 1.7 0 0 1 1.7-1.7z" />
      </svg>
    ),
  },
  {
    name: "Apple",
    svg: (
      <svg viewBox="0 0 36 36" className="h-9 w-9 fill-white" aria-label="Apple">
        <path d="M23.7 18.8c0-3.1 2.5-4.6 2.6-4.7-1.4-2.1-3.6-2.4-4.4-2.4-1.9-.2-3.7 1.1-4.6 1.1-1 0-2.4-1.1-4-1.1-2.1 0-4 1.2-5 3.1-2.2 3.7-.6 9.3 1.5 12.3 1 1.5 2.3 3.1 3.9 3 1.6-.1 2.2-1 4.1-1 1.9 0 2.4 1 4.1 1 1.7 0 2.8-1.5 3.8-3 1.2-1.7 1.7-3.4 1.7-3.5 0-.1-3.7-1.4-3.7-4.8zM20.6 9.5c.9-1.1 1.5-2.6 1.3-4.1-1.3.1-2.8.8-3.7 1.9-.8.9-1.5 2.4-1.3 3.9 1.4.1 2.9-.7 3.7-1.7z" />
      </svg>
    ),
  },
  {
    name: "Smart TV & Remote",
    svg: (
      <svg viewBox="0 0 46 38" className="h-9 w-auto stroke-white fill-none" strokeWidth="2" aria-label="Smart TV and Remote">
        <rect x="3" y="10" width="26" height="22" rx="4" />
        <text x="9" y="25" className="fill-white stroke-none" fontFamily="Arial, sans-serif" fontWeight="700" fontSize="11">
          TV
        </text>
        <rect x="32" y="3" width="10" height="24" rx="4" />
        <circle cx="37" cy="9" r="1.5" className="fill-white stroke-none" />
        <circle cx="37" cy="14" r="1" className="fill-white stroke-none" />
        <circle cx="37" cy="18" r="1" className="fill-white stroke-none" />
        <circle cx="37" cy="22" r="1" className="fill-white stroke-none" />
      </svg>
    ),
  },
  {
    name: "Chrome",
    svg: (
      <svg viewBox="0 0 36 36" className="h-9 w-9 fill-white" aria-label="Chrome">
        <circle cx="18" cy="18" r="5" />
        <path d="M18 3a15 15 0 0 1 13.4 8.3H18a6.7 6.7 0 0 0-6.2 4.2L7.3 7.7A14.9 14.9 0 0 1 18 3zm-12 6.8l5.5 9.5a6.7 6.7 0 0 0 6.5 5.4l-4.5 7.8A15 15 0 0 1 6 9.8zm10.2 23.1l5.5-9.5a6.7 6.7 0 0 0 .9-8.1h9.1a15 15 0 0 1-15.5 17.6z" />
      </svg>
    ),
  },
  {
    name: "LG",
    svg: (
      <svg viewBox="0 0 70 34" className="h-8 w-auto fill-white" aria-label="LG Smart TV">
        <circle cx="17" cy="17" r="12" fill="none" stroke="white" strokeWidth="2.4" />
        <path d="M17 10v9h6" fill="none" stroke="white" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="13" cy="13" r="1.6" />
        <text x="35" y="24" fontFamily="Arial, sans-serif" fontWeight="800" fontSize="20">
          LG
        </text>
      </svg>
    ),
  },
  {
    name: "Fire TV",
    svg: (
      <svg viewBox="0 0 98 34" className="h-7 w-auto fill-white" aria-label="Fire TV">
        <text x="4" y="23" fontFamily="Arial, sans-serif" fontWeight="700" fontSize="20">
          fire tv
        </text>
        <path d="M10 27c18 6 44 6 62 0" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
];

export function DeviceMarquee() {
  const repeated = [...DEVICE_LOGOS, ...DEVICE_LOGOS];

  return (
    <section
      aria-label="Compatible UK streaming devices"
      className="bg-[#0c0c0c] py-8 overflow-hidden"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden pb-6">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#0c0c0c] to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#0c0c0c] to-transparent" />
          <div className="animate-marquee items-center gap-16 sm:gap-20">
            {repeated.map((device, index) => (
              <div
                key={`${device.name}-${index}`}
                title={device.name}
                className="flex shrink-0 items-center justify-center opacity-90 transition-opacity hover:opacity-100"
              >
                {device.svg}
              </div>
            ))}
          </div>
        </div>
        {/* Signature thin emerald underline matching reference */}
        <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#25c96f]/75 to-transparent" />
      </div>
    </section>
  );
}

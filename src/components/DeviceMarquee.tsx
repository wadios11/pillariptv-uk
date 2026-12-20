import React from "react";

const DEVICE_LOGOS = [
  { name: "Roku", src: "/images/devices/roku.svg", w: 60, h: 18 },
  { name: "Samsung Smart TV", src: "/images/devices/samsung.svg", w: 60, h: 10 },
  { name: "Xbox", src: "/images/devices/xbox.svg", w: 40, h: 40 },
  { name: "Android TV", src: "/images/devices/android.svg", w: 34, h: 40 },
  { name: "Apple TV & iOS", src: "/images/devices/apple.svg", w: 31, h: 40 },
  { name: "IPTV Box & Remote", src: "/images/devices/boitier-iptv.svg", w: 49, h: 60 },
  { name: "Google Chromecast", src: "/images/devices/chromecast.svg", w: 40, h: 40 },
  { name: "IPTV Decoder", src: "/images/devices/decoder-iptv.svg", w: 50, h: 50 },
  { name: "LG Smart TV", src: "/images/devices/lg.svg", w: 60, h: 29 },
  { name: "Mac & PC", src: "/images/devices/mac-pc.svg", w: 50, h: 33 },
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
                className="flex h-12 shrink-0 items-center justify-center opacity-90 transition-opacity hover:opacity-100"
              >
                <img
                  src={device.src}
                  alt={device.name}
                  width={device.w}
                  height={device.h}
                  loading="lazy"
                  decoding="async"
                  className="max-h-10 w-auto object-contain"
                />
              </div>
            ))}
          </div>
        </div>
        {/* Signature thin emerald underline */}
        <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#25c96f]/75 to-transparent" />
      </div>
    </section>
  );
}
